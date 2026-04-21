"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import KyrgyzMap from "@/components/ui/KyrgyzMap";
import TaskCard from "@/components/ui/TaskCard";
import {
  CATEGORIES,
  TASKS,
  TaskCategory,
  getCategory,
} from "@/lib/data";

type Urgency = "all" | "critical" | "hot" | "normal";

export default function MapPage() {
  const [activeCat, setActiveCat] = useState<TaskCategory | "all">("all");
  const [urgency, setUrgency] = useState<Urgency>("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | undefined>(TASKS[0]?.id);

  const filtered = useMemo(() => {
    return TASKS.filter((t) => {
      if (activeCat !== "all" && t.category !== activeCat) return false;
      if (urgency !== "all" && t.urgency !== urgency) return false;
      if (
        search.trim() &&
        !`${t.title} ${t.location} ${t.region}`
          .toLowerCase()
          .includes(search.toLowerCase().trim())
      )
        return false;
      return true;
    });
  }, [activeCat, urgency, search]);

  const selected = TASKS.find((t) => t.id === selectedId);

  return (
    <div className="container-app py-6 sm:py-10">
      <header className="mb-6">
        <span className="eyebrow">Карта · Кыргызстан</span>
        <h1 className="font-epic text-3xl sm:text-4xl gold-text mt-3">
          40 лучей тундука
        </h1>
        <p className="text-[color:var(--text-secondary)] mt-2 max-w-2xl">
          Каждая точка — задача, которая ждёт своего батыра. Фильтруй, ищи,
          вступай.
        </p>
      </header>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5">
        <div className="space-y-4">
          <KyrgyzMap
            tasks={filtered}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />

          <div className="tm-card p-4">
            <div className="grid sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] block mb-2">
                  Поиск
                </label>
                <input
                  type="search"
                  className="tm-input"
                  placeholder="Город, задача, организация…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] block mb-2">
                  Приоритет
                </label>
                <div className="flex gap-2">
                  {(
                    [
                      { id: "all", label: "Все" },
                      { id: "critical", label: "Крит." },
                      { id: "hot", label: "Горячо" },
                      { id: "normal", label: "Обычно" },
                    ] as { id: Urgency; label: string }[]
                  ).map((u) => (
                    <button
                      key={u.id}
                      className="chip flex-1 justify-center"
                      data-active={urgency === u.id}
                      onClick={() => setUrgency(u.id)}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] block mb-2">
                Категория
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  className="chip"
                  data-active={activeCat === "all"}
                  onClick={() => setActiveCat("all")}
                >
                  ✦ Все
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    className="chip"
                    data-active={activeCat === c.id}
                    onClick={() => setActiveCat(c.id)}
                    style={
                      activeCat === c.id
                        ? {
                            borderColor: `${c.color}88`,
                            color: c.color,
                            background: `${c.color}15`,
                          }
                        : undefined
                    }
                  >
                    {c.icon} {c.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <aside className="space-y-4">
          {selected ? (
            <div
              className="tm-card tm-card-gold p-6 fade-up"
              style={{ borderColor: "var(--border-gold)" }}
            >
              <div className="flex items-center justify-between mb-3 gap-2">
                <span className="badge badge-gold">
                  {getCategory(selected.category).name}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--text-muted)]">
                  {selected.region} · {selected.distanceKm} км
                </span>
              </div>
              <h2 className="font-display text-xl font-semibold mb-2">
                {selected.title}
              </h2>
              <p className="text-sm text-[color:var(--text-secondary)] mb-4">
                {selected.description}
              </p>
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Длительность
                  </div>
                  <div className="font-display font-semibold text-[color:var(--cream)]">
                    {selected.duration}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Награда
                  </div>
                  <div className="font-epic text-lg gold-text">
                    +{selected.reward} ◈
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Дедлайн
                  </div>
                  <div className="font-display font-semibold text-[color:var(--cream)]">
                    {selected.deadline}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Волонтёров
                  </div>
                  <div className="font-display font-semibold text-[color:var(--cream)]">
                    {selected.participants}/{selected.maxParticipants}
                  </div>
                </div>
              </div>
              <Link
                href={`/app/tasks/${selected.id}`}
                className="btn btn-primary w-full"
              >
                Открыть задачу →
              </Link>
            </div>
          ) : (
            <div className="tm-card p-6 text-center text-[color:var(--text-secondary)]">
              Выбери точку на карте, чтобы увидеть детали.
            </div>
          )}

          <div className="tm-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold">
                {filtered.length} задач в фокусе
              </h3>
              <Link
                href="/app/tasks"
                className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--gold-bright)]"
              >
                Все →
              </Link>
            </div>
            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {filtered.slice(0, 6).map((t) => (
                <TaskCard key={t.id} task={t} compact />
              ))}
              {filtered.length === 0 && (
                <div className="p-6 text-center text-[color:var(--text-muted)] text-sm">
                  По этому фильтру задач нет.
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
