"use client";

import React from "react";
import Link from "next/link";
import { Task, getCategory } from "@/lib/data";

interface TaskCardProps {
  task: Task;
  compact?: boolean;
}

export default function TaskCard({ task, compact = false }: TaskCardProps) {
  const cat = getCategory(task.category);
  const urgencyBadge =
    task.urgency === "critical"
      ? "badge-ruby"
      : task.urgency === "hot"
      ? "badge-gold"
      : "badge-neutral";
  const urgencyLabel =
    task.urgency === "critical"
      ? "Критично"
      : task.urgency === "hot"
      ? "Горячо"
      : "Обычно";

  const fillPct = Math.min(
    100,
    Math.round((task.participants / task.maxParticipants) * 100)
  );

  return (
    <Link
      href={`/app/tasks/${task.id}`}
      className="tm-card group block p-5 sm:p-6 fade-up"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg grid place-items-center text-xl"
            style={{
              background: `${cat.color}22`,
              border: `1px solid ${cat.color}44`,
              boxShadow: `0 0 14px ${cat.color}22`,
            }}
          >
            {cat.icon}
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--text-muted)]">
              {cat.name}
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--text-secondary)]">
              {task.region} · {task.distanceKm === 0 ? "онлайн" : `${task.distanceKm} км`}
            </div>
          </div>
        </div>
        <span className={`badge ${urgencyBadge}`}>{urgencyLabel}</span>
      </div>

      <h3 className="font-display text-lg sm:text-xl font-semibold text-[color:var(--text-primary)] leading-snug mb-2 group-hover:text-[color:var(--gold-bright)] transition-colors">
        {task.title}
      </h3>

      {!compact && (
        <p className="text-sm text-[color:var(--text-secondary)] line-clamp-2 mb-4">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between gap-3 mb-4 text-[11px] font-mono uppercase tracking-[0.15em] text-[color:var(--text-muted)]">
        <span className="flex items-center gap-1.5">⧗ {task.duration}</span>
        <span className="flex items-center gap-1.5">⎔ {task.deadline}</span>
      </div>

      <div className="progress mb-3">
        <span style={{ width: `${fillPct}%` }} />
      </div>

      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--text-secondary)]">
          {task.participants}/{task.maxParticipants} волонтёров
        </span>
        <span className="font-epic text-base gold-text">
          +{task.reward} ◈
        </span>
      </div>
    </Link>
  );
}
