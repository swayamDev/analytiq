"use client";

import { useState, useEffect } from "react";

function scoreColor(n: number): string {
  if (n >= 80) return "#00a05a";
  if (n >= 65) return "#c49000";
  if (n >= 45) return "#6b6b6b";
  return "#ff0000";
}

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export function ScoreRing({ score, size = 96, strokeWidth = 7, label }: ScoreRingProps) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 80);
    return () => clearTimeout(t);
  }, []);

  const r      = (size - strokeWidth * 2) / 2;
  const circ   = 2 * Math.PI * r;
  const offset = animated ? circ - (score / 100) * circ : circ;
  const color  = scoreColor(score);
  const cx     = size / 2;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`Score: ${score} out of 100`}
      >
        <circle cx={cx} cy={cx} r={r} fill="none" stroke="var(--smoke)" strokeWidth={strokeWidth} />
        <circle
          cx={cx} cy={cx} r={r} fill="none"
          stroke={color} strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${cx} ${cx})`}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.34,1.4,0.64,1)" }}
        />
        <text
          x={cx} y={cx - 4}
          textAnchor="middle"
          fill={color}
          style={{ fontFamily: "var(--font-display)", fontSize: size * 0.22, fontWeight: 800 }}
        >
          {score}
        </text>
        <text
          x={cx} y={cx + size * 0.17}
          textAnchor="middle"
          fill="var(--mid)"
          style={{ fontFamily: "var(--font-body)", fontSize: size * 0.11 }}
        >
          /100
        </text>
      </svg>
      {label && (
        <span className="section-label" style={{ fontSize: "0.68rem" }}>{label}</span>
      )}
    </div>
  );
}
