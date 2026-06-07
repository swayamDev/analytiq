"use client";

import { useState } from "react";
import type { ResumeAnalysis } from "@/lib/types";
import { UploadForm } from "@/components/UploadForm";
import { Results } from "@/components/Results";
import {
  FaChartBar,
  FaCircle,
  FaCircleCheck,
  FaShield,
  FaMagnifyingGlass,
  FaBrain,
  FaArrowTrendUp,
  FaCloudArrowUp,
  FaRobot,
} from "react-icons/fa6";

const FEATURES = [
  { icon: <FaShield />, label: "ATS Score" },
  { icon: <FaMagnifyingGlass />, label: "Job Match" },
  { icon: <FaBrain />, label: "Skill Gaps" },
  { icon: <FaArrowTrendUp />, label: "Action Plan" },
  { icon: <FaChartBar />, label: "Benchmarking" },
] as const;

const HOW_IT_WORKS = [
  {
    n: "01",
    icon: <FaCloudArrowUp />,
    title: "Upload PDF",
    desc: "Drop your resume PDF. We extract and parse the content securely in memory.",
  },
  {
    n: "02",
    icon: <FaRobot />,
    title: "AI Analysis",
    desc: "Gemini 2.5 Flash evaluates your resume against ATS criteria and industry benchmarks.",
  },
  {
    n: "03",
    icon: <FaChartBar />,
    title: "Get Scored",
    desc: "Receive an overall score, ATS grade, keyword match, and experience level detection.",
  },
  {
    n: "04",
    icon: <FaArrowTrendUp />,
    title: "Take Action",
    desc: "Follow a prioritised action plan to strengthen your resume for your target role.",
  },
] as const;

const TRUST_POINTS = [
  "No sign-up required",
  "Resume never stored",
  "Free to use",
] as const;

export default function Home() {
  const [result, setResult] = useState<ResumeAnalysis | null>(null);

  return (
    <>
      {/* ── Skip to content ── */}
      <a
        href="#main-content"
        style={{
          position: "absolute",
          top: -999,
          left: -999,
          padding: "8px 16px",
          background: "var(--black)",
          color: "var(--white)",
          borderRadius: "var(--radius-sm)",
          fontSize: "0.875rem",
          fontWeight: 600,
          zIndex: 9999,
        }}
        onFocus={(e) => {
          e.currentTarget.style.top = "12px";
          e.currentTarget.style.left = "12px";
        }}
        onBlur={(e) => {
          e.currentTarget.style.top = "-999px";
          e.currentTarget.style.left = "-999px";
        }}
      >
        Skip to main content
      </a>

      {/* ── Header ── */}
      <header
        role="banner"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(12px) saturate(1.5)",
          borderBottom: "1.5px solid var(--smoke)",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 60,
          }}
        >
          <a
            href="/"
            aria-label="Analytiq home"
            style={{ display: "flex", alignItems: "center", gap: 8 }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                background: "var(--red)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--white)",
                fontSize: "0.85rem",
              }}
            >
              <FaMagnifyingGlass aria-hidden="true" />
            </div>
            <span
              className="font-display"
              style={{
                fontWeight: 800,
                fontSize: "1.1rem",
                color: "var(--ink)",
                letterSpacing: "-0.02em",
              }}
            >
              Analytiq
            </span>
          </a>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              className="chip chip-green"
              style={{
                fontSize: "0.72rem",
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <FaCircle style={{ fontSize: "0.4rem" }} aria-hidden="true" />
              Gemini 2.5 Flash
            </span>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main id="main-content" role="main" style={{ flex: 1 }}>
        {!result ? (
          <>
            {/* Hero */}
            <section
              aria-labelledby="hero-heading"
              style={{
                padding: "80px 0 64px",
                borderBottom: "1.5px solid var(--smoke)",
              }}
            >
              <div
                className="container"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 28,
                  maxWidth: 760,
                  margin: "0 auto",
                }}
              >
                {/* Feature chips */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 6,
                    justifyContent: "center",
                  }}
                >
                  {FEATURES.map((f) => (
                    <span
                      key={f.label}
                      className="chip chip-smoke"
                      style={{ display: "flex", alignItems: "center", gap: 5 }}
                    >
                      <span
                        style={{ color: "var(--red)", fontSize: "0.7rem" }}
                        aria-hidden="true"
                      >
                        {f.icon}
                      </span>
                      {f.label}
                    </span>
                  ))}
                </div>

                {/* Heading */}
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  <div className="accent-bar" style={{ margin: "0 auto" }} />
                  <h1
                    id="hero-heading"
                    className="font-display"
                    style={{
                      fontSize: "clamp(2.4rem, 6vw, 4rem)",
                      fontWeight: 900,
                      lineHeight: 1.1,
                      letterSpacing: "-0.03em",
                      color: "var(--black)",
                    }}
                  >
                    Your resume,{" "}
                    <em style={{ color: "var(--red)", fontStyle: "italic" }}>
                      honestly
                    </em>
                    <br />
                    scored by AI.
                  </h1>
                </div>

                {/* Sub-heading */}
                <p
                  style={{
                    fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
                    color: "var(--dim)",
                    lineHeight: 1.75,
                    maxWidth: 540,
                  }}
                >
                  Upload your PDF. Get an ATS readiness score, job description
                  match, skill gap breakdown, and a concrete action plan. In
                  under 30 seconds.
                </p>

                {/* Trust row */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {TRUST_POINTS.map((t) => (
                    <span
                      key={t}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        fontSize: "0.82rem",
                        color: "var(--dim)",
                      }}
                    >
                      <FaCircleCheck
                        style={{ color: "#00a05a", fontSize: "0.75rem" }}
                        aria-hidden="true"
                      />{" "}
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Upload */}
            <section aria-label="Resume upload" style={{ padding: "64px 0" }}>
              <div
                className="container"
                style={{ maxWidth: 600, margin: "0 auto" }}
              >
                <UploadForm onResult={setResult} />
              </div>
            </section>

            {/* How it works */}
            <section
              aria-labelledby="how-heading"
              style={{
                padding: "64px 0",
                borderTop: "1.5px solid var(--smoke)",
                background: "var(--off-white)",
              }}
            >
              <div className="container">
                <div style={{ marginBottom: 40, textAlign: "center" }}>
                  <div
                    className="accent-bar"
                    style={{ margin: "0 auto 12px" }}
                  />
                  <h2
                    id="how-heading"
                    className="font-display"
                    style={{
                      fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                      fontWeight: 800,
                      color: "var(--ink)",
                    }}
                  >
                    How it works
                  </h2>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: 20,
                  }}
                >
                  {HOW_IT_WORKS.map((step) => (
                    <div
                      key={step.n}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                        padding: "24px 20px",
                        borderRadius: "var(--radius-lg)",
                        background: "var(--white)",
                        border: "1.5px solid var(--smoke)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <span
                          className="font-display"
                          style={{
                            fontWeight: 900,
                            fontSize: "1.6rem",
                            color: "var(--smoke)",
                            lineHeight: 1,
                          }}
                          aria-hidden="true"
                        >
                          {step.n}
                        </span>
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 8,
                            background: "var(--red-soft)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "var(--red)",
                            fontSize: "0.9rem",
                          }}
                        >
                          <span aria-hidden="true">{step.icon}</span>
                        </div>
                      </div>
                      <div>
                        <p
                          className="font-display"
                          style={{
                            fontWeight: 700,
                            fontSize: "0.95rem",
                            color: "var(--ink)",
                            marginBottom: 6,
                          }}
                        >
                          {step.title}
                        </p>
                        <p
                          style={{
                            fontSize: "0.85rem",
                            color: "var(--dim)",
                            lineHeight: 1.6,
                          }}
                        >
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          <section
            aria-label="Resume analysis results"
            style={{ padding: "48px 0 80px" }}
          >
            <div className="container">
              <Results data={result} onReset={() => setResult(null)} />
            </div>
          </section>
        )}
      </main>

      {/* ── Footer ── */}
      <footer
        role="contentinfo"
        style={{ borderTop: "1.5px solid var(--smoke)", padding: "24px 0" }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 6,
                background: "var(--red)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--white)",
                fontSize: "0.6rem",
              }}
            >
              <FaMagnifyingGlass aria-hidden="true" />
            </div>
            <span
              className="font-display"
              style={{
                fontWeight: 700,
                fontSize: "0.9rem",
                color: "var(--ink)",
              }}
            >
              Analytiq
            </span>
          </div>

          <p
            style={{
              fontSize: "0.82rem",
              color: "var(--mid)",
              textAlign: "center",
            }}
          >
            Created by{" "}
            <a
              href="https://swayam.io"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--ink)",
                fontWeight: 700,
                textDecoration: "underline",
                textUnderlineOffset: 3,
                textDecorationColor: "var(--red)",
              }}
            >
              Swayam
            </a>
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <FaRobot
              style={{ fontSize: "0.8rem", color: "var(--mid)" }}
              aria-hidden="true"
            />
            <span style={{ fontSize: "0.78rem", color: "var(--mid)" }}>
              Gemini 2.5 Flash · LangChain · Next.js 16
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
