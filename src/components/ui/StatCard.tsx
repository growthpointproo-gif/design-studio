import React from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  accent?: "gold" | "turquoise" | "ruby" | "cream";
  icon?: React.ReactNode;
}

const accentMap = {
  gold: { text: "text-[color:var(--gold-bright)]", glow: "rgba(212,165,116,0.3)" },
  turquoise: {
    text: "text-[color:var(--turquoise-bright)]",
    glow: "rgba(91,208,240,0.3)",
  },
  ruby: { text: "text-[color:var(--ruby-bright)]", glow: "rgba(224,104,104,0.3)" },
  cream: { text: "text-[color:var(--cream)]", glow: "rgba(245,230,211,0.2)" },
};

export default function StatCard({
  label,
  value,
  hint,
  accent = "gold",
  icon,
}: StatCardProps) {
  const a = accentMap[accent];
  return (
    <div
      className="tm-card p-4 sm:p-5"
      style={{ boxShadow: `inset 0 0 0 1px ${a.glow}00` }}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--text-muted)]">
          {label}
        </span>
        {icon}
      </div>
      <div className={`font-epic text-2xl sm:text-3xl ${a.text}`}>{value}</div>
      {hint && (
        <div className="mt-2 text-[11px] font-mono uppercase tracking-[0.15em] text-[color:var(--text-muted)]">
          {hint}
        </div>
      )}
    </div>
  );
}
