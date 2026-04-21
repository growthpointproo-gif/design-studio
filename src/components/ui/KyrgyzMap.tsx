"use client";

import React from "react";
import { Task, getCategory } from "@/lib/data";

interface KyrgyzMapProps {
  tasks: Task[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}

const REGIONS = [
  { id: "bishkek", name: "Бишкек", x: 46, y: 58, sub: "столица" },
  { id: "chuy", name: "Чуй", x: 40, y: 56, sub: "" },
  { id: "issyk", name: "Иссык-Куль", x: 75, y: 44, sub: "жемчужина" },
  { id: "naryn", name: "Нарын", x: 64, y: 70, sub: "" },
  { id: "talas", name: "Талас", x: 22, y: 52, sub: "" },
  { id: "osh", name: "Ош", x: 18, y: 82, sub: "юг" },
  { id: "jalal", name: "Джалал-Абад", x: 24, y: 74, sub: "" },
  { id: "batken", name: "Баткен", x: 8, y: 88, sub: "" },
];

export default function KyrgyzMap({
  tasks,
  selectedId,
  onSelect,
}: KyrgyzMapProps) {
  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden border border-[color:var(--border-gold)]"
      style={{
        background:
          "radial-gradient(ellipse at 60% 40%, rgba(58,164,201,0.15), transparent 60%), radial-gradient(ellipse at 30% 70%, rgba(212,165,116,0.1), transparent 60%), var(--bg-deep)",
        aspectRatio: "16 / 9",
      }}
    >
      {/* Kyrgyzstan silhouette */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E2642" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#141A2E" stopOpacity="0.85" />
          </linearGradient>
          <pattern
            id="grid"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 4 0 L 0 0 0 4"
              fill="none"
              stroke="rgba(212,165,116,0.08)"
              strokeWidth="0.2"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />
        {/* Generalised KG silhouette */}
        <path
          d="M 5 55 Q 12 45 22 48 Q 32 42 40 46 Q 48 40 56 45 Q 66 38 74 42 Q 82 38 92 42 Q 95 48 94 56 Q 90 64 88 72 Q 82 80 72 82 Q 62 86 52 84 Q 42 88 30 85 Q 18 86 10 80 Q 4 72 5 55 Z"
          fill="url(#land)"
          stroke="rgba(212,165,116,0.4)"
          strokeWidth="0.4"
        />
        {/* Rivers / mountain suggestion */}
        <path
          d="M 10 62 Q 28 58 48 64 Q 68 62 90 66"
          fill="none"
          stroke="rgba(58,164,201,0.3)"
          strokeWidth="0.3"
        />
        <path
          d="M 14 74 Q 36 72 52 76 Q 70 78 86 74"
          fill="none"
          stroke="rgba(58,164,201,0.2)"
          strokeWidth="0.3"
        />
        {/* Issyk-Kul lake */}
        <ellipse
          cx="76"
          cy="49"
          rx="9"
          ry="3"
          fill="rgba(58,164,201,0.3)"
          stroke="rgba(91,208,240,0.5)"
          strokeWidth="0.3"
        />

        {/* Region labels */}
        {REGIONS.map((r) => (
          <g key={r.id}>
            <circle
              cx={r.x}
              cy={r.y}
              r="0.5"
              fill="rgba(240,199,135,0.6)"
            />
          </g>
        ))}
      </svg>

      {/* Region labels (HTML overlay for better type) */}
      {REGIONS.map((r) => (
        <div
          key={r.id}
          className="absolute -translate-x-1/2 pointer-events-none"
          style={{ left: `${r.x}%`, top: `${r.y - 3}%` }}
        >
          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[color:var(--text-muted)] text-center whitespace-nowrap">
            {r.name}
          </div>
        </div>
      ))}

      {/* Task markers */}
      {tasks.map((t) => {
        const cat = getCategory(t.category);
        const isSelected = selectedId === t.id;
        const size =
          t.urgency === "critical" ? 28 : t.urgency === "hot" ? 22 : 18;
        return (
          <button
            key={t.id}
            onClick={() => onSelect?.(t.id)}
            className="absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full transition-transform duration-200 hover:scale-125"
            style={{
              left: `${t.x}%`,
              top: `${t.y}%`,
              width: size,
              height: size,
              background: `radial-gradient(circle at 30% 30%, ${cat.color}, ${cat.color}44 60%, transparent)`,
              border: `1.5px solid ${isSelected ? "#F0C787" : cat.color}`,
              boxShadow: isSelected
                ? `0 0 20px ${cat.color}, 0 0 30px rgba(240,199,135,0.6)`
                : `0 0 12px ${cat.color}`,
              transform: isSelected
                ? "translate(-50%, -50%) scale(1.4)"
                : "translate(-50%, -50%)",
              zIndex: isSelected ? 20 : 10,
            }}
            aria-label={t.title}
          >
            <span className="text-[11px] leading-none">{cat.icon}</span>
            {t.urgency !== "normal" && (
              <span
                className="absolute inset-0 rounded-full"
                style={{
                  boxShadow: `0 0 0 2px ${cat.color}`,
                  animation: "tm-pulse 2s ease-in-out infinite",
                }}
              />
            )}
          </button>
        );
      })}

      {/* Compass */}
      <div className="absolute top-3 right-3 w-12 h-12 rounded-full border border-[color:var(--border-gold)] grid place-items-center backdrop-blur-sm"
        style={{ background: "rgba(7,9,17,0.6)" }}
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
          N
        </div>
      </div>

      {/* Legend */}
      <div
        className="absolute left-3 bottom-3 right-3 sm:right-auto sm:max-w-xs rounded-xl border border-[color:var(--border-subtle)] p-3 backdrop-blur-md"
        style={{ background: "rgba(7,9,17,0.7)" }}
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] mb-2">
          Легенда
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-1.5">
          <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.15em] text-[color:var(--text-secondary)]">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: "#FF5252", boxShadow: "0 0 8px #FF5252" }}
            />
            Критично
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.15em] text-[color:var(--text-secondary)]">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: "#F0C787", boxShadow: "0 0 8px #F0C787" }}
            />
            Горячо
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.15em] text-[color:var(--text-secondary)]">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: "#5BD0F0" }}
            />
            Обычно
          </span>
        </div>
      </div>
    </div>
  );
}
