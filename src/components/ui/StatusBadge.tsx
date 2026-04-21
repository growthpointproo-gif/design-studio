import React from "react";
import { StatusInfo } from "@/lib/data";

interface StatusBadgeProps {
  status: StatusInfo;
  size?: "sm" | "md" | "lg";
  showName?: boolean;
}

export default function StatusBadge({
  status,
  size = "md",
  showName = true,
}: StatusBadgeProps) {
  const dim = size === "sm" ? 42 : size === "md" ? 64 : 96;
  const textSize =
    size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base";
  return (
    <div className="inline-flex items-center gap-3">
      <div
        className="relative rounded-full flex items-center justify-center"
        style={{
          width: dim,
          height: dim,
          background: `radial-gradient(circle at 30% 30%, ${status.color}44, transparent 70%), ${status.color}15`,
          border: `1px solid ${status.color}66`,
          boxShadow: `0 0 20px ${status.glow}`,
        }}
        aria-label={`Статус ${status.name}`}
      >
        <svg viewBox="0 0 64 64" width={dim * 0.62} height={dim * 0.62} fill="none">
          <defs>
            <radialGradient id={`g-${status.tier}`} cx="50%" cy="40%">
              <stop offset="0%" stopColor="#F5E6D3" />
              <stop offset="55%" stopColor={status.color} />
              <stop offset="100%" stopColor={status.color} stopOpacity="0.5" />
            </radialGradient>
          </defs>
          <circle
            cx="32"
            cy="32"
            r="30"
            stroke={status.color}
            strokeWidth="1"
            opacity="0.5"
          />
          <g fill={`url(#g-${status.tier})`}>
            {status.stars === 0 && <circle cx="32" cy="32" r="10" />}
            {status.stars >= 1 && (
              <path d="M32 14 L36 28 L50 28 L38 36 L42 50 L32 42 L22 50 L26 36 L14 28 L28 28 Z" />
            )}
          </g>
          {status.stars >= 6 && (
            <g fill={status.color} opacity="0.7">
              <circle cx="14" cy="16" r="1.5" />
              <circle cx="50" cy="16" r="1.5" />
              <circle cx="10" cy="40" r="1.2" />
              <circle cx="54" cy="40" r="1.2" />
              <circle cx="32" cy="8" r="1.5" />
              <circle cx="32" cy="58" r="1.5" />
            </g>
          )}
        </svg>
      </div>
      {showName && (
        <div className="flex flex-col">
          <span
            className={`font-epic ${textSize}`}
            style={{ color: status.color }}
          >
            {status.name}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--text-muted)]">
            {status.kg}
          </span>
        </div>
      )}
    </div>
  );
}
