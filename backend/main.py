import asyncio
import io
import json
import os
import re
from functools import lru_cache
from typing import Annotated, Literal, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from langchain_core.prompts import PromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI
from pydantic import BaseModel, Field
from pypdf import PdfReader

load_dotenv()

# ─── App ─────────────────────────────────────────────────────────────────────

app = FastAPI(title="Analytiq API", version="1.0.0")

ALLOWED_ORIGINS = [
    o.strip()
    for o in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:3000,http://localhost:3001",
    ).split(",")
    if o.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)

# ─── Simple in-memory rate limiter ───────────────────────────────────────────

import time
from collections import defaultdict

_request_log: dict[str, list[float]] = defaultdict(list)
RATE_LIMIT_REQUESTS = int(os.getenv("RATE_LIMIT_REQUESTS", "5"))
RATE_LIMIT_WINDOW   = int(os.getenv("RATE_LIMIT_WINDOW",   "60"))


def _check_rate_limit(ip: str) -> None:
    now = time.monotonic()
    window_start = now - RATE_LIMIT_WINDOW
    log = _request_log[ip]
    # prune old entries
    _request_log[ip] = [t for t in log if t > window_start]
    if len(_request_log[ip]) >= RATE_LIMIT_REQUESTS:
        raise HTTPException(
            status_code=429,
            detail=f"Too many requests. Max {RATE_LIMIT_REQUESTS} per {RATE_LIMIT_WINDOW}s.",
        )
    _request_log[ip].append(now)


# ─── Pydantic Schemas ─────────────────────────────────────────────────────────

class SkillGap(BaseModel):
    skill: str
    importance: Literal["high", "medium", "low"]


class ATSCheck(BaseModel):
    keyword_match_score: int = Field(ge=0, le=100)
    formatting_score:    int = Field(ge=0, le=100)
    length_score:        int = Field(ge=0, le=100)
    overall_ats_score:   int = Field(ge=0, le=100)
    ats_tips: list[str]


class JobMatch(BaseModel):
    match_score:      int = Field(ge=0, le=100)
    matching_skills:  list[str]
    missing_skills:   list[SkillGap]
    recommendation:   str


class ResumeAnalysis(BaseModel):
    overall_score:          int = Field(ge=0, le=100)
    professional_summary:   str
    technical_skills:       list[str]
    soft_skills:            list[str]
    strengths:              list[str]
    weaknesses:             list[str]
    improvement_suggestions: list[str]
    recommended_roles:      list[str]
    experience_level: Literal["Junior", "Mid-Level", "Senior", "Lead/Principal"]
    ats:       ATSCheck
    job_match: Optional[JobMatch] = None


# ─── LLM singleton ───────────────────────────────────────────────────────────

@lru_cache(maxsize=1)
def _get_llm() -> ChatGoogleGenerativeAI:
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise RuntimeError("GOOGLE_API_KEY is not set.")
    return ChatGoogleGenerativeAI(
        model="gemini-2.5-flash",
        google_api_key=api_key,
        temperature=0.2,
    )


# ─── PDF helper ──────────────────────────────────────────────────────────────

_PDF_MAGIC = b"%PDF"


def _extract_text(file_bytes: bytes) -> str:
    # Magic-bytes check: rejects non-PDF even if extension says .pdf
    if not file_bytes.startswith(_PDF_MAGIC):
        raise HTTPException(
            status_code=422,
            detail="File does not appear to be a valid PDF (magic bytes mismatch).",
        )
    try:
        reader = PdfReader(io.BytesIO(file_bytes))
        pages = [p.extract_text() or "" for p in reader.pages]
        text  = "\n".join(pages).strip()
    except Exception as exc:
        raise HTTPException(status_code=422, detail=f"PDF parsing error: {exc}") from exc

    if not text:
        raise HTTPException(
            status_code=422,
            detail="No extractable text found. The PDF may be a scanned image. Please use a text-based PDF.",
        )
    if len(text) < 100:
        raise HTTPException(
            status_code=422,
            detail="Resume text is too short to analyse. Check the PDF has readable content.",
        )
    return text


# ─── Prompt ──────────────────────────────────────────────────────────────────

ANALYSIS_PROMPT = PromptTemplate(
    input_variables=["resume", "job_description"],
    template="""
You are an expert ATS Resume Analyser and Career Coach with 15+ years of experience.

Analyse the resume and return ONLY a single valid JSON object. No markdown, no backticks, no commentary.

Resume:
{resume}

Job Description (may be empty):
{job_description}

JSON structure (follow exactly):
{{
  "overall_score": <0-100>,
  "professional_summary": "<2-3 sentence candidate summary>",
  "technical_skills": ["<skill>", ...],
  "soft_skills": ["<skill>", ...],
  "strengths": ["<strength>", "<strength>", "<strength>"],
  "weaknesses": ["<weakness>", "<weakness>", "<weakness>"],
  "improvement_suggestions": ["<suggestion>", "<suggestion>", "<suggestion>", "<suggestion>"],
  "recommended_roles": ["<role>", "<role>", "<role>", "<role>", "<role>"],
  "experience_level": "<Junior|Mid-Level|Senior|Lead/Principal>",
  "ats": {{
    "keyword_match_score": <0-100>,
    "formatting_score": <0-100>,
    "length_score": <0-100>,
    "overall_ats_score": <0-100>,
    "ats_tips": ["<tip>", "<tip>", "<tip>"]
  }},
  "job_match": {{
    "match_score": <0-100>,
    "matching_skills": ["<skill>", ...],
    "missing_skills": [
      {{"skill": "<skill>", "importance": "<high|medium|low>"}},
      ...
    ],
    "recommendation": "<1-2 sentence recommendation>"
  }}
}}

If no job description was provided, set job_match to null.
Score honestly: strong senior resumes score 80-90, most score 50-70.
""",
)

LLM_TIMEOUT_SECONDS = 50


# ─── Routes ──────────────────────────────────────────────────────────────────

@app.get("/health")
def health() -> dict:
    return {"status": "ok", "version": "1.0.0"}


@app.post("/analyze", response_model=ResumeAnalysis)
async def analyze_resume(
    request: Request,
    resume: Annotated[UploadFile, File(description="PDF resume, max 5 MB")],
    job_description: Annotated[Optional[str], Form()] = "",
) -> ResumeAnalysis:
    # Rate-limit by client IP
    client_ip = request.headers.get("x-forwarded-for", request.client.host if request.client else "unknown")
    _check_rate_limit(client_ip.split(",")[0].strip())

    # File-type validation (extension + magic bytes)
    filename = (resume.filename or "").lower()
    if not filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are accepted.")

    content = await resume.read()

    # Size check
    max_bytes = 5 * 1024 * 1024
    if len(content) > max_bytes:
        raise HTTPException(status_code=413, detail="File too large. Maximum size is 5 MB.")

    # Extract text (includes magic-bytes check)
    resume_text = _extract_text(content)

    # Build and invoke chain with timeout
    try:
        llm   = _get_llm()
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    chain = ANALYSIS_PROMPT | llm

    try:
        response = await asyncio.wait_for(
            asyncio.get_event_loop().run_in_executor(
                None,
                lambda: chain.invoke({
                    "resume": resume_text[:8000],
                    "job_description": job_description or "None provided.",
                }),
            ),
            timeout=LLM_TIMEOUT_SECONDS,
        )
    except asyncio.TimeoutError:
        raise HTTPException(status_code=504, detail="Analysis timed out. Please try again.")
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"LLM error: {exc}") from exc

    # Strip accidental markdown fences
    raw = response.content.strip()
    raw = re.sub(r"^```(?:json)?\s*", "", raw)
    raw = re.sub(r"\s*```$", "", raw)

    try:
        data = json.loads(raw)
    except json.JSONDecodeError as exc:
        raise HTTPException(status_code=502, detail=f"LLM returned invalid JSON: {exc}") from exc

    # Validate with Pydantic
    try:
        result = ResumeAnalysis(**data)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"Schema validation failed: {exc}") from exc

    return result
