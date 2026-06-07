"use client";

import type { ResumeAnalysis, ExperienceLevel, SkillGap } from "@/lib/types";
import { ScoreRing } from "@/components/ScoreRing";
import { Card, Chip, ImportanceChip, ProgressBar, scoreLabel } from "@/components/ui";
import {
  FaArrowLeft,
  FaShield,
  FaCode,
  FaFire,
  FaTriangleExclamation,
  FaMagnifyingGlass,
  FaBriefcase,
  FaListCheck,
  FaLightbulb,
  FaGraduationCap,
  FaCircleCheck,
  FaCircleXmark,
  FaArrowTrendUp,
  FaRobot,
} from "react-icons/fa6";

// Stable key: content + index (avoids pure-index keys)
function listKey(text: string, i: number) {
  return `${i}-${text.slice(0, 20)}`;
}

const EXP_CHIP: Record<ExperienceLevel, string> = {
  Junior:          "chip-smoke",
  "Mid-Level":     "chip-yellow",
  Senior:          "chip-black",
  "Lead/Principal":"chip-red",
};

interface ResultsProps {
  data: ResumeAnalysis;
  onReset: () => void;
}

export function Results({ data, onReset }: ResultsProps) {
  const scoreCards = [
    { score: data.overall_score,          label: "Overall" },
    { score: data.ats.overall_ats_score,  label: "ATS Score" },
    ...(data.job_match ? [{ score: data.job_match.match_score, label: "Job Match" }] : []),
    { score: data.ats.keyword_match_score, label: "Keywords" },
  ];

  return (
    <div
      aria-live="polite"
      style={{ display: "flex", flexDirection: "column", gap: 32, width: "100%", maxWidth: 1060, margin: "0 auto" }}
    >
      {/* Header */}
      <div
        className="anim-fade-up d-0"
        style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}
      >
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <div className="accent-bar" />
            <span className="section-label">Analysis complete</span>
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)", fontWeight: 800, lineHeight: 1.2, color: "var(--ink)", marginBottom: 10 }}
          >
            Your Resume Report
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--dim)", lineHeight: 1.65, maxWidth: 560 }}>
            {data.professional_summary}
          </p>
        </div>
        <button className="btn-ghost" type="button" onClick={onReset} aria-label="Start over with a new resume">
          <FaArrowLeft style={{ fontSize: "0.8rem" }} aria-hidden="true" /> New Resume
        </button>
      </div>

      {/* Score row */}
      <div
        className="anim-fade-up d-1"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16 }}
      >
        {scoreCards.map(({ score, label }) => (
          <div
            key={label}
            className="card"
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "24px 16px", textAlign: "center" }}
          >
            <ScoreRing score={score} size={88} />
            <span className="section-label">{label}</span>
            <Chip text={scoreLabel(score).text} cls={scoreLabel(score).cls} />
          </div>
        ))}

        {/* Experience level */}
        <div
          className="card"
          style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, padding: "24px 16px", textAlign: "center" }}
        >
          <div style={{
            width: 56, height: 56, borderRadius: 14, background: "var(--off-white)",
            border: "1.5px solid var(--smoke)", display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: "1.4rem", color: "var(--ink)",
          }}>
            <FaGraduationCap aria-hidden="true" />
          </div>
          <span className="section-label">Experience</span>
          <Chip text={data.experience_level} cls={EXP_CHIP[data.experience_level] ?? "chip-smoke"} />
        </div>
      </div>

      {/* Card grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, alignItems: "start" }}>

        {/* ATS Breakdown */}
        <Card title="ATS Breakdown" icon={<FaShield aria-hidden="true" />} delay={160} accent="red">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <ProgressBar label="Keyword Match" value={data.ats.keyword_match_score} delay={200} />
            <ProgressBar label="Formatting"    value={data.ats.formatting_score}    delay={250} />
            <ProgressBar label="Length and Density" value={data.ats.length_score}  delay={300} />
          </div>
          <hr className="divider" />
          <ul style={{ display: "flex", flexDirection: "column", gap: 10, listStyle: "none" }}>
            {data.ats.ats_tips.map((tip, i) => (
              <li key={listKey(tip, i)} style={{ display: "flex", gap: 10, fontSize: "0.875rem", alignItems: "flex-start" }}>
                <FaArrowTrendUp style={{ color: "var(--red)", flexShrink: 0, marginTop: 3, fontSize: "0.75rem" }} aria-hidden="true" />
                <span style={{ color: "var(--dim)", lineHeight: 1.55 }}>{tip}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Skills */}
        <Card title="Skills Detected" icon={<FaCode aria-hidden="true" />} delay={200} accent="black">
          {data.technical_skills.length > 0 && (
            <div>
              <p className="section-label" style={{ marginBottom: 8 }}>Technical</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {data.technical_skills.map(s => <Chip key={s} text={s} cls="chip-black" />)}
              </div>
            </div>
          )}
          {data.soft_skills.length > 0 && (
            <div>
              <p className="section-label" style={{ marginBottom: 8 }}>Soft skills</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {data.soft_skills.map(s => <Chip key={s} text={s} cls="chip-smoke" />)}
              </div>
            </div>
          )}
        </Card>

        {/* Strengths */}
        <Card title="Strengths" icon={<FaFire aria-hidden="true" />} delay={240} accent="green">
          <ul style={{ display: "flex", flexDirection: "column", gap: 12, listStyle: "none" }}>
            {data.strengths.map((s, i) => (
              <li key={listKey(s, i)} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <FaCircleCheck style={{ color: "#00a05a", flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                <span style={{ fontSize: "0.9rem", color: "var(--ink)", lineHeight: 1.55 }}>{s}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Weaknesses */}
        <Card title="Areas to Improve" icon={<FaTriangleExclamation aria-hidden="true" />} delay={280} accent="yellow">
          <ul style={{ display: "flex", flexDirection: "column", gap: 12, listStyle: "none" }}>
            {data.weaknesses.map((w, i) => (
              <li key={listKey(w, i)} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <FaCircleXmark style={{ color: "var(--red)", flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                <span style={{ fontSize: "0.9rem", color: "var(--ink)", lineHeight: 1.55 }}>{w}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Job Match */}
        {data.job_match && (
          <Card title="Job Description Match" icon={<FaMagnifyingGlass aria-hidden="true" />} delay={320} accent="red">
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <ScoreRing score={data.job_match.match_score} size={80} />
              <p style={{ fontSize: "0.88rem", color: "var(--dim)", lineHeight: 1.6, flex: 1 }}>
                {data.job_match.recommendation}
              </p>
            </div>

            {data.job_match.matching_skills.length > 0 && (
              <div>
                <p className="section-label" style={{ marginBottom: 8 }}>Matched skills</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {data.job_match.matching_skills.map(s => <Chip key={s} text={s} cls="chip-green" />)}
                </div>
              </div>
            )}

            {data.job_match.missing_skills.length > 0 && (
              <div>
                <p className="section-label" style={{ marginBottom: 8 }}>Skill gaps</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {data.job_match.missing_skills.map((sg: SkillGap) => (
                    <div key={sg.skill} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "0.875rem", color: "var(--ink)" }}>{sg.skill}</span>
                      <ImportanceChip level={sg.importance} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Recommended roles */}
        <Card title="Recommended Roles" icon={<FaBriefcase aria-hidden="true" />} delay={360} accent="black">
          <ol style={{ display: "flex", flexDirection: "column", gap: 8, listStyle: "none" }}>
            {data.recommended_roles.map((role, i) => (
              <li key={role} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{
                  fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.8rem",
                  color: "var(--mid)", width: 20, textAlign: "right", flexShrink: 0,
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{
                  flex: 1, fontSize: "0.9rem", color: "var(--ink)", fontWeight: 500,
                  padding: "8px 12px", borderRadius: 8, background: "var(--off-white)",
                }}>
                  {role}
                </span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {/* Action Plan */}
      <Card title="Action Plan" icon={<FaListCheck aria-hidden="true" />} delay={400} accent="red">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
          {data.improvement_suggestions.map((s, i) => (
            <div
              key={listKey(s, i)}
              style={{
                display: "flex", gap: 12, padding: "14px 16px",
                borderRadius: 10, background: "var(--off-white)",
                border: "1.5px solid var(--smoke)", alignItems: "flex-start",
              }}
            >
              <span style={{
                fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1rem",
                color: "var(--red)", flexShrink: 0, lineHeight: 1, paddingTop: 2,
              }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span style={{ fontSize: "0.875rem", color: "var(--ink)", lineHeight: 1.6 }}>{s}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Pro tip */}
      {!data.job_match && (
        <div
          className="anim-fade-up"
          style={{
            display: "flex", alignItems: "flex-start", gap: 12, padding: "16px 20px",
            background: "var(--yellow-soft)", border: "1.5px solid var(--yellow-border)",
            borderRadius: "var(--radius)", animationDelay: "450ms",
          }}
        >
          <FaLightbulb style={{ color: "#c49000", flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <p style={{ fontSize: "0.875rem", color: "var(--ink)", lineHeight: 1.65 }}>
            <strong>Pro tip:</strong> Paste a job description to unlock a tailored match score and pinpoint exactly which skills to add for that role.
          </p>
        </div>
      )}

      {/* Re-analyse CTA */}
      <div style={{ display: "flex", justifyContent: "center", paddingTop: 8 }}>
        <button className="btn-ghost" type="button" onClick={onReset} style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <FaRobot style={{ fontSize: "0.8rem" }} aria-hidden="true" /> Analyse another resume
        </button>
      </div>
    </div>
  );
}
