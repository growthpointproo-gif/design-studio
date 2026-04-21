"use client";

import React, { useState } from "react";
import Link from "next/link";
import Tundik from "@/components/ornaments/Tundik";
import StatusBadge from "@/components/ui/StatusBadge";
import { CURRENT_USER, getStatus, nextStatus } from "@/lib/data";

const PANELS = [
  {
    n: "01 · Путь начинается",
    title: "Молодой воин у подножья Ала-Тоо",
    description:
      "Жоокер смотрит на Тянь-Шань. Восход. Небо пламенеет. Первый шаг — самое трудное.",
    accent: "#D4A574",
  },
  {
    n: "02 · Первое испытание",
    title: "Помощь апе с дровами",
    description:
      "Молча. Без фото. Без толпы. Настоящий поступок виден духам, не соцсетям.",
    accent: "#5BD0F0",
  },
  {
    n: "03 · Эхо имени",
    title: "Слухи разнеслись по махалле",
    description:
      "Соседи узнают тебя. Кто-то говорит: «Это он поднял забор у Калыйпы-эне».",
    accent: "#F0C787",
  },
  {
    n: "04 · Арбак приходит",
    title: "Дух Манаса касается плеча",
    description:
      "Свет с неба. Символы древних. Ты не выбираешь быть батыром. Это выбирает тебя.",
    accent: "#C084FC",
  },
  {
    n: "05 · Трансформация",
    title: "Красный калпак с золотом",
    description:
      "Меч из стали, рубин на рукояти. Аура — в глазах людей, которых ты защитил.",
    accent: "#E06868",
  },
  {
    n: "06 · Новое начало",
    title: "Ты больше не один",
    description:
      "40 силуэтов за твоей спиной. Кырк Чоро не дают клятв — они уже рядом.",
    accent: "#D4A574",
  },
];

export default function StatusUnlockPage() {
  const [idx, setIdx] = useState(0);
  const panel = PANELS[idx];
  const isLast = idx === PANELS.length - 1;

  const status = getStatus(CURRENT_USER.status);
  const next = nextStatus(CURRENT_USER.status);

  return (
    <div className="relative min-h-[calc(100svh-72px)] overflow-hidden">
      <div className="absolute inset-0 grid place-items-center pointer-events-none">
        <Tundik
          size={900}
          opacity={0.06}
          className="rotate-slower"
          stroke={panel.accent}
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 40%, ${panel.accent}22, transparent 60%)`,
        }}
      />

      <div className="container-app relative z-10 py-10">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/app/profile"
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--text-secondary)] hover:text-[color:var(--gold-bright)]"
          >
            ← Профиль
          </Link>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
            Комикс Баатыра · {idx + 1}/{PANELS.length}
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <StatusBadge status={status} size="lg" showName={false} />
          </div>

          <div className="flex items-center justify-center gap-2 mb-6 flex-wrap">
            {PANELS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: i === idx ? 44 : 16,
                  background:
                    i === idx
                      ? panel.accent
                      : i < idx
                      ? "rgba(212,165,116,0.5)"
                      : "rgba(245,230,211,0.12)",
                }}
                aria-label={`Панель ${i + 1}`}
              />
            ))}
          </div>

          <div
            className="tm-card p-8 sm:p-12 fade-up"
            key={idx}
            style={{
              borderColor: `${panel.accent}55`,
              boxShadow: `0 0 40px ${panel.accent}22`,
            }}
          >
            <div
              className="font-mono text-[11px] uppercase tracking-[0.28em] mb-4"
              style={{ color: panel.accent }}
            >
              {panel.n}
            </div>
            <h1 className="font-epic text-3xl sm:text-5xl mb-5 gold-text">
              {panel.title}
            </h1>
            <p className="text-lg sm:text-xl text-[color:var(--text-secondary)] leading-relaxed italic">
              «{panel.description}»
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 mt-8 flex-wrap">
            <button
              className="btn btn-ghost"
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              disabled={idx === 0}
              style={{ opacity: idx === 0 ? 0.4 : 1 }}
            >
              ← Назад
            </button>

            {!isLast ? (
              <button
                className="btn btn-primary glow-gold"
                onClick={() => setIdx((i) => Math.min(PANELS.length - 1, i + 1))}
              >
                Далее →
              </button>
            ) : (
              <Link href="/app" className="btn btn-primary glow-gold">
                Я готов продолжить →
              </Link>
            )}
          </div>

          {isLast && next && (
            <div className="mt-10 tm-card tm-card-gold p-6 sm:p-8 text-left fade-up">
              <span className="eyebrow">Следующий путь</span>
              <h3 className="font-epic text-2xl gold-text mt-3 mb-2">
                Впереди — {next.name}
              </h3>
              <p className="text-[color:var(--text-secondary)] mb-4">
                {next.description}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--text-muted)]">
                  Требуется {next.required.toLocaleString("ru")} Токтогул
                </div>
                <Link href="/app/map" className="btn btn-ghost">
                  К задачам →
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
