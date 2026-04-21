"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Tundik from "@/components/ornaments/Tundik";
import Kyial from "@/components/ornaments/Kyial";
import { TASKS, getCategory } from "@/lib/data";

export default function TaskDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const task = TASKS.find((t) => t.id === id);
  const [accepted, setAccepted] = useState(false);

  if (!task) return notFound();

  const cat = getCategory(task.category);
  const fillPct = Math.round(
    (task.participants / task.maxParticipants) * 100
  );
  const urgencyLabel =
    task.urgency === "critical"
      ? "Критично"
      : task.urgency === "hot"
      ? "Горячо"
      : "Обычно";

  return (
    <div className="container-app py-6 sm:py-10">
      <Link
        href="/app/tasks"
        className="font-mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--text-secondary)] hover:text-[color:var(--gold-bright)] inline-flex items-center gap-2 mb-5"
      >
        ← Все задачи
      </Link>

      <div className="grid lg:grid-cols-[1fr_380px] gap-6">
        <article>
          <header
            className="tm-card p-6 sm:p-8 mb-6 relative overflow-hidden fade-up"
            style={{ borderColor: `${cat.color}44` }}
          >
            <div className="absolute -right-16 -top-16 opacity-70">
              <Tundik
                size={320}
                opacity={0.12}
                className="rotate-slow"
                stroke={cat.color}
              />
            </div>
            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span
                  className="badge"
                  style={{
                    borderColor: `${cat.color}66`,
                    color: cat.color,
                    background: `${cat.color}14`,
                  }}
                >
                  {cat.icon} {cat.name}
                </span>
                <span
                  className={
                    task.urgency === "critical"
                      ? "badge badge-ruby"
                      : task.urgency === "hot"
                      ? "badge badge-gold"
                      : "badge badge-neutral"
                  }
                >
                  {urgencyLabel}
                </span>
                <span className="badge badge-neutral">
                  Сложность: {"⬥".repeat(task.difficulty)}
                </span>
              </div>

              <h1 className="font-epic text-3xl sm:text-4xl gold-text mb-3">
                {task.title}
              </h1>
              <p className="text-lg text-[color:var(--text-secondary)]">
                {task.description}
              </p>
            </div>
          </header>

          <section className="grid sm:grid-cols-2 gap-3 mb-6">
            {[
              { l: "Место", v: task.location },
              { l: "Регион", v: task.region },
              { l: "Длительность", v: task.duration },
              { l: "Дедлайн", v: task.deadline },
              { l: "Организатор", v: task.organizer },
              {
                l: "Дистанция",
                v: task.distanceKm === 0 ? "Онлайн" : `${task.distanceKm} км`,
              },
            ].map((f) => (
              <div key={f.l} className="tm-card p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] mb-1">
                  {f.l}
                </div>
                <div className="font-display font-semibold text-[color:var(--cream)]">
                  {f.v}
                </div>
              </div>
            ))}
          </section>

          <Kyial className="h-6 mb-6 opacity-60" />

          <section className="tm-card p-6 sm:p-8 mb-6">
            <h2 className="font-display text-xl font-semibold mb-4">
              Что делать · пошагово
            </h2>
            <ol className="space-y-4">
              {[
                {
                  t: "Подтверди участие",
                  d: "Нажми «Взять задачу» ниже — место за тобой забронируется.",
                },
                {
                  t: "Прибудь в точку",
                  d: `${task.location}. Открой GPS-маршрут из приложения.`,
                },
                {
                  t: "Сделай дело",
                  d: "Следуй инструкциям организатора. Фото/видео — обязательно.",
                },
                {
                  t: "Отчёт и оценка",
                  d: "Загрузи 2+ фото, короткое описание и получи оценку получателя.",
                },
                {
                  t: "Награда",
                  d: `+${task.reward} ◈ Токтогул, +XP к статусу, +карма в гильдии.`,
                },
              ].map((s, i) => (
                <li key={i} className="flex gap-4">
                  <div
                    className="w-8 h-8 rounded-lg flex-shrink-0 grid place-items-center font-epic gold-text text-sm"
                    style={{
                      background: "rgba(212,165,116,0.12)",
                      border: "1px solid var(--border-gold)",
                    }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-display font-semibold">{s.t}</div>
                    <div className="text-sm text-[color:var(--text-secondary)] mt-1">
                      {s.d}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="tm-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold mb-4">
              Другие волонтёры в команде
            </h2>
            <div className="flex flex-wrap gap-3">
              {[
                "Айнура",
                "Чынгыз",
                "Нурсултан",
                "Бегимай",
                "Эрнест",
                "+ещё",
              ]
                .slice(0, Math.min(6, task.participants + 1))
                .map((n, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-2 rounded-full border border-[color:var(--border-subtle)] bg-[rgba(245,230,211,0.04)]"
                  >
                    <div
                      className="w-7 h-7 rounded-full grid place-items-center font-epic text-xs gold-text"
                      style={{
                        background: "rgba(212,165,116,0.2)",
                        border: "1px solid var(--border-gold)",
                      }}
                    >
                      {n[0]}
                    </div>
                    <span className="text-sm text-[color:var(--text-secondary)]">
                      {n}
                    </span>
                  </div>
                ))}
            </div>
          </section>
        </article>

        {/* CTA side */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div
            className="tm-card tm-card-gold p-6 fade-up"
            style={{ borderColor: "var(--border-gold)" }}
          >
            <div className="text-center mb-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] mb-2">
                Награда
              </div>
              <div className="font-epic text-4xl gold-text">
                +{task.reward} ◈
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] mt-2">
                Токтогул
              </div>
            </div>
            <div className="progress mb-2">
              <span style={{ width: `${fillPct}%` }} />
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--text-secondary)] text-center mb-5">
              {task.participants}/{task.maxParticipants} волонтёров
            </div>

            {!accepted ? (
              <button
                className="btn btn-primary w-full glow-gold"
                onClick={() => setAccepted(true)}
              >
                Взять задачу →
              </button>
            ) : (
              <div className="text-center">
                <div className="font-epic text-2xl gold-text mb-1">Принято!</div>
                <p className="text-sm text-[color:var(--text-secondary)] mb-4">
                  Ждём тебя в точке в указанный срок. Успех сам не придёт —
                  иди к нему.
                </p>
                <Link
                  href="/app/tasks"
                  className="btn btn-ghost w-full"
                >
                  К моим задачам
                </Link>
              </div>
            )}
            <button className="btn btn-ghost w-full mt-2">Поделиться</button>
          </div>

          <div className="tm-card p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] mb-2">
              Теги
            </div>
            <div className="flex flex-wrap gap-2">
              {task.tags.map((t) => (
                <span key={t} className="chip">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
