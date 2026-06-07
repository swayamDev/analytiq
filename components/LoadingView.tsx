"use client";

import { useState, useEffect } from "react";
import { FaFilePdf, FaMagnifyingGlass, FaBrain, FaChartBar, FaRobot } from "react-icons/fa6";

const STEPS = [
  { icon: <FaFilePdf />,         text: "Reading PDF content" },
  { icon: <FaMagnifyingGlass />, text: "Scanning for ATS keywords" },
  { icon: <FaBrain />,           text: "Evaluating skills and experience" },
  { icon: <FaChartBar />,        text: "Generating your scorecard" },
] as const;

export function LoadingView() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setStep(s => (s < STEPS.length - 1 ? s + 1 : s)),
      2000,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div
      aria-live="polite"
      aria-label="Analysing resume"
      style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", gap: 40, padding: "80px 24px", minHeight: 400,
      }}
    >
      {/* Spinner */}
      <div style={{ position: "relative", width: 80, height: 80 }}>
        <svg width="80" height="80" viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="none" stroke="var(--smoke)" strokeWidth="5" />
          <circle
            cx="40" cy="40" r="34" fill="none"
            stroke="var(--red)" strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="213"
            strokeDashoffset="160"
            className="loading-arc"
          />
        </svg>
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          alignItems: "center", justifyContent: "center",
          fontSize: "1.5rem", color: "var(--red)",
        }}>
          <FaRobot aria-hidden="true" />
        </div>
      </div>

      {/* Text */}
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
        <p
          className="font-display"
          style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--ink)" }}
        >
          Analysing your resume
        </p>
        <p style={{ color: "var(--dim)", fontSize: "0.9rem" }}>
          {STEPS[step].text}
        </p>
      </div>

      {/* Step dots */}
      <div style={{ display: "flex", gap: 8 }} aria-hidden="true">
        {STEPS.map((_, i) => (
          <div
            key={i}
            style={{
              width: 8, height: 8, borderRadius: "50%",
              background: i <= step ? "var(--black)" : "var(--smoke)",
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>
    </div>
  );
}
