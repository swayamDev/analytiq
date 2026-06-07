"use client";

import type { ImportanceLevel } from "@/lib/types";

// ─── Score helpers ────────────────────────────────────────────────────────────

export function scoreLabel(n: number): { text: string; cls: string } {
  if (n >= 80) return { text: "Excellent", cls: "chip-green" };
  if (n >= 65) return { text: "Good",      cls: "chip-yellow" };
  if (n >= 45) return { text: "Fair",      cls: "chip-smoke" };
  return { text: "Needs Work", cls: "chip-red" };
}

export function scoreColor(n: number): string {
  if (n >= 80) return "#00a05a";
  if (n >= 65) return "#c49000";
  if (n >= 45) return "#6b6b6b";
  return "#ff0000";
}

export function progressColor(n: number): string {
  if (n >= 75) return "var(--black)";
  if (n >= 50) return "#ffe100";
  return "var(--red)";
}

// ─── Chip ─────────────────────────────────────────────────────────────────────

export function Chip({ text, cls = "chip-smoke" }: { text: string; cls?: string }) {
  return <span className={`chip ${cls}`}>{text}</span>;
}

// ─── ImportanceChip ───────────────────────────────────────────────────────────

export function ImportanceChip({ level }: { level: ImportanceLevel }) {
  const cls =
    level === "high"   ? "chip-red"    :
    level === "medium" ? "chip-yellow" :
                         "chip-smoke";
  return <Chip text={level} cls={cls} />;
}

// ─── ProgressBar ──────────────────────────────────────────────────────────────

export function ProgressBar({
  label,
  value,
  delay = 0,
}: {
  label: string;
  value: number;
  delay?: number;
}) {
  const color = progressColor(value);
  const lbl   = scoreLabel(value);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.875rem", color: "var(--ink)", fontWeight: 500 }}>{label}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className={`chip ${lbl.cls}`} style={{ fontSize: "0.72rem", padding: "2px 8px" }}>
            {lbl.text}
          </span>
          <span style={{
            fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.95rem",
            color: scoreColor(value), minWidth: 26, textAlign: "right",
          }}>
            {value}
          </span>
        </div>
      </div>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            "--bar-w": `${value}%`,
            background: color,
            animationDelay: `${delay}ms`,
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────

const ACCENT_BG: Record<string, string> = {
  red:    "var(--red-soft)",
  yellow: "var(--yellow-soft)",
  black:  "var(--off-white)",
  green:  "rgba(0,160,90,0.08)",
};
const ACCENT_COLOR: Record<string, string> = {
  red:    "var(--red)",
  yellow: "var(--yellow)",
  black:  "var(--black)",
  green:  "#00a05a",
};

export function Card({
  title,
  icon,
  delay = 0,
  children,
  accent = "black",
}: {
  title: string;
  icon: React.ReactNode;
  delay?: number;
  children: React.ReactNode;
  accent?: "red" | "yellow" | "black" | "green";
}) {
  const iconBg    = ACCENT_BG[accent]    ?? "var(--off-white)";
  const iconColor = ACCENT_COLOR[accent] ?? "var(--black)";

  return (
    <div
      className="card anim-fade-up"
      style={{ animationDelay: `${delay}ms`, display: "flex", flexDirection: "column", gap: 20 }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: iconBg,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: iconColor, fontSize: "1rem", flexShrink: 0,
        }}>
          {icon}
        </div>
        <h3
          className="font-display"
          style={{ fontSize: "1rem", fontWeight: 700, color: "var(--ink)" }}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

// ─── ErrorBanner ──────────────────────────────────────────────────────────────

import { FaTriangleExclamation, FaXmark } from "react-icons/fa6";

export function ErrorBanner({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) {
  return (
    <div
      role="alert"
      aria-live="polite"
      style={{
        display: "flex", alignItems: "flex-start", gap: 12,
        background: "var(--red-soft)", border: "1.5px solid var(--red-border)",
        borderRadius: "var(--radius)", padding: "14px 16px",
      }}
    >
      <FaTriangleExclamation style={{ color: "var(--red)", flexShrink: 0, marginTop: 2 }} />
      <span style={{ flex: 1, color: "var(--ink)", fontSize: "0.9rem" }}>{message}</span>
      <button
        onClick={onDismiss}
        aria-label="Dismiss error"
        style={{ color: "var(--mid)", background: "none", border: "none", fontSize: "0.85rem", cursor: "pointer" }}
      >
        <FaXmark />
      </button>
    </div>
  );
}
