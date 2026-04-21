"use client";

import React, { useState } from "react";
import Link from "next/link";
import TaskCard from "@/components/ui/TaskCard";
import { TASKS, CURRENT_USER } from "@/lib/data";

type Tab = "active" | "done" | "cancelled" | "saved";

const ACTIVE = TASKS.slice(0, 3);
const DONE = TASKS.slice(3, 8);
const SAVED = TASKS.slice(8, 11);

export default function TasksPage() {
  const [tab, setTab] = useState<Tab>("active");

  const items =
    tab === "active" ? ACTIVE : tab === "done" ? DONE : tab === "saved" ? SAVED : [];

  return (
    <div className="container-app py-6 sm:py-10">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Мои задачи</span>
          <h1 className="font-epic text-3xl sm:text-4xl gold-text mt-3">
            Твоя Санжыра дел
          </h1>
          <p className="text-[color:var(--text-secondary)] mt-2">
            Активные, выполненные, сохранённые и отменённые — всё в одном древе.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="font-epic text-2xl gold-text">{ACTIVE.length}</div>
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] mt-1">
              Активные
            </div>
          </div>
          <div>
            <div className="font-epic text-2xl gold-text">
              {CURRENT_USER.tasksDone}
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] mt-1">
              Всего закрыто
            </div>
          </div>
          <div>
            <div className="font-epic text-2xl gold-text">
              {CURRENT_USER.hoursTotal}ч
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] mt-1">
              Добра
            </div>
          </div>
        </div>
      </header>

      <div className="hr-gold mb-6" />

      <div className="flex flex-wrap gap-2 mb-6">
        {(
          [
            { id: "active", label: "Активные", count: ACTIVE.length },
            { id: "done", label: "Выполненные", count: CURRENT_USER.tasksDone },
            { id: "saved", label: "Сохранённые", count: SAVED.length },
            { id: "cancelled", label: "Отменённые", count: 0 },
          ] as { id: Tab; label: string; count: number }[]
        ).map((t) => (
          <button
            key={t.id}
            className="chip"
            data-active={tab === t.id}
            onClick={() => setTab(t.id)}
          >
            {t.label} <span className="opacity-50">· {t.count}</span>
          </button>
        ))}
      </div>

      {tab === "active" && (
        <div className="mb-6 tm-card p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--gold-bright)] mb-1">
              Следующая задача
            </div>
            <div className="font-display text-lg font-semibold">
              Субботник в парке Ататюрка · Сегодня · 15:00
            </div>
          </div>
          <Link href="/app/tasks/t_001" className="btn btn-primary">
            Открыть →
          </Link>
        </div>
      )}

      {items.length === 0 ? (
        <div className="tm-card p-10 text-center">
          <div className="font-epic text-2xl gold-text mb-2">Пусто</div>
          <p className="text-[color:var(--text-secondary)]">
            {tab === "cancelled"
              ? "Отменённых задач нет — это хорошо."
              : "Здесь появятся задачи, которые ты возьмёшь."}
          </p>
          <Link href="/app/map" className="btn btn-ghost mt-5 inline-flex">
            Посмотреть карту
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((t) => (
            <TaskCard key={t.id} task={t} />
          ))}
        </div>
      )}
    </div>
  );
}
