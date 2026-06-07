"use client";

import { useState, useRef, useCallback, DragEvent } from "react";
import type { ResumeAnalysis } from "@/lib/types";
import { ErrorBanner } from "@/components/ui";
import { LoadingView } from "@/components/LoadingView";
import {
  FaCloudArrowUp,
  FaFilePdf,
  FaTrash,
  FaBriefcase,
  FaBolt,
} from "react-icons/fa6";

interface UploadFormProps {
  onResult: (r: ResumeAnalysis) => void;
}

export function UploadForm({ onResult }: UploadFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const acceptFile = useCallback((f: File) => {
    if (f.type !== "application/pdf") {
      setError("Only PDF files are accepted. Please upload a .pdf resume.");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setError("File too large. Max 5 MB.");
      return;
    }
    setFile(f);
    setError("");
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragging(false);
      const f = e.dataTransfer.files[0];
      if (f) acceptFile(f);
    },
    [acceptFile],
  );

  const handleSubmit = async () => {
    if (!file) {
      setError("Please upload a resume PDF to continue.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("resume", file);
      fd.append("job_description", jd);

      const res = await fetch("/api/analyze", { method: "POST", body: fd });
      const data = await res.json();

      if (!res.ok) {
        // Surface the backend's detailed error message directly
        throw new Error(data.error || "Analysis failed. Please try again.");
      }
      onResult(data as ResumeAnalysis);
    } catch (e: unknown) {
      setError(
        e instanceof Error
          ? e.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingView />;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        width: "100%",
      }}
    >
      {/* Drop zone */}
      <div
        className={`drop-zone${dragging ? " dz-active" : ""}${file ? " dz-has-file" : ""}`}
        style={{
          padding: "48px 32px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => !file && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        aria-label="Upload resume PDF, click or drag and drop"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (!file) inputRef.current?.click();
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          className="sr-only"
          aria-hidden="true"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) acceptFile(f);
            e.target.value = "";
          }}
        />

        {file ? (
          <>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "var(--red-soft)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.5rem",
                color: "var(--red)",
              }}
            >
              <FaFilePdf aria-hidden="true" />
            </div>
            <div style={{ textAlign: "center" }}>
              <p
                className="font-display"
                style={{
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "var(--ink)",
                }}
              >
                {file.name}
              </p>
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "var(--mid)",
                  marginTop: 4,
                }}
              >
                {(file.size / 1024).toFixed(0)} KB · PDF
              </p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                className="btn-ghost"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
              >
                <FaCloudArrowUp
                  style={{ fontSize: "0.85rem" }}
                  aria-hidden="true"
                />{" "}
                Replace
              </button>
              <button
                className="btn-ghost"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                }}
                style={{
                  color: "var(--red)",
                  borderColor: "var(--red-border)",
                }}
                aria-label="Remove file"
              >
                <FaTrash style={{ fontSize: "0.8rem" }} aria-hidden="true" />{" "}
                Remove
              </button>
            </div>
          </>
        ) : (
          <>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "var(--off-white)",
                border: "1.5px solid var(--smoke)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.4rem",
                color: "var(--mid)",
              }}
            >
              <FaCloudArrowUp aria-hidden="true" />
            </div>
            <div style={{ textAlign: "center" }}>
              <p
                className="font-display"
                style={{
                  fontWeight: 700,
                  fontSize: "1.05rem",
                  color: "var(--ink)",
                }}
              >
                Drop your resume here
              </p>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--mid)",
                  marginTop: 4,
                }}
              >
                PDF only · max 5 MB · or{" "}
                <span
                  style={{
                    color: "var(--red)",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    inputRef.current?.click();
                  }}
                >
                  browse files
                </span>
              </p>
            </div>
          </>
        )}
      </div>

      {/* Job description */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label
          htmlFor="jd-input"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "var(--ink)",
          }}
        >
          <FaBriefcase style={{ color: "var(--mid)" }} aria-hidden="true" />
          Job Description
          <span
            style={{ fontWeight: 400, color: "var(--mid)", fontSize: "0.8rem" }}
          >
            (optional · unlocks match scoring)
          </span>
        </label>
        <textarea
          id="jd-input"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          rows={5}
          placeholder="Paste the job description here to get a match score, matched skills, and a skill gap analysis tailored to the role"
          style={{
            width: "100%",
            resize: "vertical",
            borderRadius: "var(--radius)",
            padding: "14px 16px",
            fontSize: "0.9rem",
            background: "var(--off-white)",
            border: "1.5px solid var(--smoke)",
            color: "var(--ink)",
            fontFamily: "var(--font-body)",
            lineHeight: 1.6,
            outline: "none",
            transition: "border-color 0.18s",
            minHeight: 100,
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--black)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--smoke)")}
        />
      </div>

      {error && <ErrorBanner message={error} onDismiss={() => setError("")} />}

      <button
        className="btn-primary"
        type="button"
        onClick={handleSubmit}
        disabled={!file}
        style={{ width: "100%", padding: "16px 28px", fontSize: "1rem" }}
      >
        <FaBolt style={{ fontSize: "0.9rem" }} aria-hidden="true" />
        Analyse Resume
      </button>

      <p
        style={{
          textAlign: "center",
          fontSize: "0.78rem",
          color: "var(--mid)",
        }}
      >
        Powered by Google Gemini · Your resume is never stored
      </p>
    </div>
  );
}
