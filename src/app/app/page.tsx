"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import TaskCard from "@/components/ui/TaskCard";
import StatCard from "@/components/ui/StatCard";
import StatusBadge from "@/components/ui/StatusBadge";
import Tundik from "@/components/ornaments/Tundik";
import Kyial from "@/components/ornaments/Kyial";
import {
  CURRENT_USER,
  CATEGORIES,
  TASKS,
  ARBAK_QUOTES,
  getStatus,
  nextStatus,
  TaskCategory,
} from "@/lib/data";

export default function HomePage() {
  const [activeCat, setActiveCat] = useState<TaskCategory | "all">("all");
  const status = getStatus(CURRENT_USER.status);
  const next = nextStatus(CURRENT_USER.status);
  const progress = Math.min(
    100,
    Math.round((CURRENT_USER.levelProgress / CURRENT_USER.levelNext) * 100)
  );

  const quote = useMemo(
    () => ARBAK_QUOTES[Math.floor(Date.now() / 60000) % ARBAK_QUOTES.length],
    []
  );

  const filtered = useMemo(() => {
    const list =
      activeCat === "all"
        ? TASKS
        : TASKS.filter((t) => t.category === activeCat);
    return list
      .slice()
      .sort((a, b) => {
        const order = { critical: 0, hot: 1, normal: 2 } as const;
        return order[a.urgency] - order[b.urgency] || a.distanceKm - b.distanceKm;
      });
  }, [activeCat]);

  const hot = filtered.filter((t) => t.urgency !== "normal").slice(0, 3);
  const near = filtered.slice(0, 6);

  return (
    <div className="container-app py-6 sm:py-10">
      {/* HERO CARD */}
      <section
        className="tm-card tm-card-gold relative overflow-hidden p-6 sm:p-8 md:p-10 mb-8 fade-up"
        style={{ borderColor: "var(--border-gold)" }}
      >
        <div className="absolute -right-24 -top-16 hidden sm:block">
          <Tundik size={440} opacity={0.12} className="rotate-slow" />
        </div>
        <div className="relative z-10 grid md:grid-cols-[1fr_auto] gap-6 md:gap-10 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="eyebrow">Чолпон · {new Date().toLocaleDateString("ru", { weekday: "long", day: "numeric", month: "long" })}</span>
              <span className="badge badge-gold">
                <span className="pulse-dot" />
                {CURRENT_USER.streakDays} дней подряд
              </span>
            </div>
            <h1 className="font-epic text-3xl sm:text-4xl md:text-5xl gold-text mb-3 leading-tight">
              Кош келиңиз, {CURRENT_USER.name.split(" ")[0]}
            </h1>
            <p className="text-[color:var(--text-secondary)] max-w-xl leading-relaxed">
              Сегодня {TASKS.filter((t) => t.urgency === "hot").length} горячих задач в
              твоём радиусе. {CURRENT_USER.city} нуждается в тебе.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <Link href="/app/map" className="btn btn-primary glow-gold">
                Открыть карту →
              </Link>
              <Link href="/app/tasks" className="btn btn-ghost">
                Мои задачи
              </Link>
            </div>
          </div>

          <div className="md:min-w-[320px]">
            <div className="flex items-center gap-4 mb-5">
              <StatusBadge status={status} size="lg" showName={false} />
              <div>
                <div
                  className="font-epic text-2xl leading-none"
                  style={{ color: status.color }}
                >
                  {status.name}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] mt-1">
                  #{CURRENT_USER.rankNational} по КР · #{CURRENT_USER.rankCity} в{" "}
                  {CURRENT_USER.city}
                </div>
              </div>
            </div>

            {next && (
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-[color:var(--text-secondary)] mb-2">
                  <span>до {next.name}</span>
                  <span>{progress}%</span>
                </div>
                <div className="progress">
                  <span style={{ width: `${progress}%` }} />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[color:var(--text-muted)] mt-2">
                  <span>{CURRENT_USER.levelProgress.toLocaleString("ru")} ◈</span>
                  <span>{next.required.toLocaleString("ru")} ◈</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <StatCard
          label="Токтогул"
          value={CURRENT_USER.toktogul.toLocaleString("ru")}
          hint="+320 за сегодня"
          accent="gold"
        />
        <StatCard
          label="Часов добра"
          value={CURRENT_USER.hoursTotal}
          hint="≈ 6 суток"
          accent="turquoise"
        />
        <StatCard
          label="Людей помог"
          value={CURRENT_USER.peopleHelped}
          hint="+4 за неделю"
          accent="ruby"
        />
        <StatCard
          label="Задач закрыто"
          value={CURRENT_USER.tasksDone}
          hint="5 активных"
          accent="cream"
        />
      </div>

      {/* ARBAK QUOTE */}
      <section className="tm-card p-6 md:p-8 mb-10 fade-up relative overflow-hidden">
        <div className="absolute -left-20 -bottom-20 opacity-40">
          <Tundik size={260} opacity={0.15} className="rotate-slower" />
        </div>
        <div className="relative z-10 flex gap-5 items-start">
          <div
            className="w-12 h-12 rounded-full grid place-items-center flex-shrink-0"
            style={{
              background: "radial-gradient(circle, rgba(192,132,252,0.4), rgba(192,132,252,0.05))",
              border: "1px solid rgba(192,132,252,0.4)",
              boxShadow: "0 0 26px rgba(192,132,252,0.35)",
            }}
          >
            <span className="text-xl">⚡</span>
          </div>
          <div className="flex-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--text-muted)] mb-2">
              Голос Арбака · совет предков
            </div>
            <p className="font-display text-lg md:text-xl text-[color:var(--cream)] leading-snug italic">
              «{quote}»
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl md:text-2xl font-semibold">
            Путь волонтёра
          </h2>
          <Link
            href="/app/map"
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--gold-bright)] hover:opacity-80"
          >
            Все категории →
          </Link>
        </div>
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
      </section>

      {/* HOT TASKS */}
      {hot.length > 0 && (
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="eyebrow">Горячо · Прямо сейчас</span>
              <h2 className="font-display text-xl md:text-2xl font-semibold mt-2">
                Нужна рука здесь и сейчас
              </h2>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hot.map((t) => (
              <TaskCard key={t.id} task={t} />
            ))}
          </div>
        </section>
      )}

      <Kyial className="h-6 mb-10 opacity-60" />

      {/* NEAR TASKS */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="eyebrow">Рядом · {CURRENT_USER.city}</span>
            <h2 className="font-display text-xl md:text-2xl font-semibold mt-2">
              Задачи в радиусе 10 км
            </h2>
          </div>
          <Link href="/app/map" className="btn btn-ghost hidden sm:inline-flex">
            Открыть карту
          </Link>
        </div>
        {near.length === 0 ? (
          <div className="tm-card p-10 text-center">
            <p className="text-[color:var(--text-secondary)]">
              В этой категории пока нет задач. Попробуй другую или создай свою.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {near.map((t) => (
              <TaskCard key={t.id} task={t} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
