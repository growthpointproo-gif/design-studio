"use client";

import React, { useState } from "react";
import Link from "next/link";
import StatusBadge from "@/components/ui/StatusBadge";
import StatCard from "@/components/ui/StatCard";
import Tundik from "@/components/ornaments/Tundik";
import Kyial from "@/components/ornaments/Kyial";
import {
  ACHIEVEMENTS,
  CURRENT_USER,
  LEADERBOARD,
  STATUS_LADDER,
  getStatus,
  nextStatus,
  Rarity,
} from "@/lib/data";

const rarityColor: Record<Rarity, string> = {
  common: "#B8BCCC",
  uncommon: "#5BD0F0",
  rare: "#C084FC",
  epic: "#F0C787",
  legendary: "#E06868",
};

type Tab = "overview" | "achievements" | "journey" | "leaderboard" | "settings";

export default function ProfilePage() {
  const [tab, setTab] = useState<Tab>("overview");
  const status = getStatus(CURRENT_USER.status);
  const next = nextStatus(CURRENT_USER.status);
  const progress = Math.min(
    100,
    Math.round((CURRENT_USER.levelProgress / CURRENT_USER.levelNext) * 100)
  );

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Обзор" },
    { id: "achievements", label: "Достижения" },
    { id: "journey", label: "Санжыра" },
    { id: "leaderboard", label: "Рейтинг" },
    { id: "settings", label: "Настройки" },
  ];

  return (
    <div className="container-app py-6 sm:py-10">
      {/* Hero */}
      <section
        className="tm-card tm-card-gold relative overflow-hidden p-6 sm:p-8 md:p-10 mb-6 fade-up"
        style={{ borderColor: "var(--border-gold)" }}
      >
        <div className="absolute -right-20 -top-20 opacity-60">
          <Tundik size={520} opacity={0.12} className="rotate-slow" />
        </div>
        <div className="relative z-10 grid md:grid-cols-[auto_1fr_auto] gap-8 items-center">
          <div className="relative">
            <StatusBadge status={status} size="lg" showName={false} />
            <div
              className="absolute -inset-2 rounded-full"
              style={{
                background: `radial-gradient(circle, ${status.glow}, transparent 70%)`,
                filter: "blur(20px)",
                zIndex: -1,
              }}
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="badge badge-gold">{status.name}</span>
              <span className="badge badge-turquoise">
                {CURRENT_USER.handle}
              </span>
              <span className="badge badge-neutral">
                🔥 {CURRENT_USER.streakDays} дней подряд
              </span>
            </div>
            <h1 className="font-epic text-3xl sm:text-4xl gold-text mb-2">
              {CURRENT_USER.name}
            </h1>
            <p className="text-[color:var(--text-secondary)] mb-4">
              {CURRENT_USER.city} · {CURRENT_USER.guild} · {CURRENT_USER.guildRank}
            </p>

            {next && (
              <div className="max-w-md">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-[color:var(--text-secondary)] mb-2">
                  <span>
                    до {next.name} · {next.required - CURRENT_USER.levelProgress >
                    0
                      ? `${(
                          next.required - CURRENT_USER.levelProgress
                        ).toLocaleString("ru")} ◈`
                      : "готово!"}
                  </span>
                  <span>{progress}%</span>
                </div>
                <div className="progress">
                  <span style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}
          </div>

          <div className="flex md:flex-col gap-2">
            <Link href="/app/profile/status-unlock" className="btn btn-primary">
              Мой комикс →
            </Link>
            <button className="btn btn-ghost">Поделиться</button>
          </div>
        </div>
      </section>

      {/* Tab bar */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 -mx-4 px-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            className="chip flex-shrink-0"
            data-active={tab === t.id}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {tab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard
              label="Токтогул"
              value={CURRENT_USER.toktogul.toLocaleString("ru")}
              hint={`#${CURRENT_USER.rankNational} по КР`}
              accent="gold"
            />
            <StatCard
              label="Часов"
              value={CURRENT_USER.hoursTotal}
              hint="добра"
              accent="turquoise"
            />
            <StatCard
              label="Людей"
              value={CURRENT_USER.peopleHelped}
              hint="ты помог"
              accent="ruby"
            />
            <StatCard
              label="Задач"
              value={CURRENT_USER.tasksDone}
              hint="закрыто"
              accent="cream"
            />
          </div>

          <Kyial className="h-6 opacity-60" />

          {/* Recent achievements */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-semibold">
                Последние достижения
              </h2>
              <button
                className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--gold-bright)]"
                onClick={() => setTab("achievements")}
              >
                Все →
              </button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ACHIEVEMENTS.filter((a) => a.unlocked)
                .slice(0, 3)
                .map((a) => (
                  <div key={a.id} className="tm-card p-5 flex gap-4 items-start">
                    <div
                      className="w-12 h-12 rounded-xl grid place-items-center text-2xl flex-shrink-0"
                      style={{
                        background: `${rarityColor[a.rarity]}22`,
                        border: `1px solid ${rarityColor[a.rarity]}66`,
                        boxShadow: `0 0 16px ${rarityColor[a.rarity]}33`,
                      }}
                    >
                      {a.icon}
                    </div>
                    <div>
                      <div
                        className="font-mono text-[9px] uppercase tracking-[0.22em] mb-1"
                        style={{ color: rarityColor[a.rarity] }}
                      >
                        {a.rarity}
                      </div>
                      <h3 className="font-display font-semibold">{a.name}</h3>
                      <p className="text-sm text-[color:var(--text-secondary)] mt-1">
                        {a.description}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </section>

          {/* Archetype / identity */}
          <section className="tm-card p-6 sm:p-8">
            <span className="eyebrow">Архетип</span>
            <h2 className="font-epic text-2xl gold-text mt-3 mb-2">
              Путь воина
            </h2>
            <p className="text-[color:var(--text-secondary)] mb-5">
              Ты выбрал стезю Батыра — действие, защита, скорость. Твои
              задачи: срочные, физические, спасательные. Бонус к наградам за
              критические задачи: <strong className="text-[color:var(--gold-bright)]">+15%</strong>.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Сила", "Честь", "Скорость", "Присяга", "Защита"].map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ACHIEVEMENTS */}
      {tab === "achievements" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((a) => (
            <div
              key={a.id}
              className="tm-card p-5 flex gap-4 items-start"
              style={{ opacity: a.unlocked ? 1 : 0.55 }}
            >
              <div
                className="w-14 h-14 rounded-xl grid place-items-center text-2xl flex-shrink-0"
                style={{
                  background: a.unlocked
                    ? `${rarityColor[a.rarity]}22`
                    : "rgba(245,230,211,0.04)",
                  border: `1px solid ${a.unlocked ? rarityColor[a.rarity] : "var(--border-subtle)"}66`,
                  boxShadow: a.unlocked
                    ? `0 0 16px ${rarityColor[a.rarity]}33`
                    : "none",
                }}
              >
                {a.unlocked ? a.icon : "◯"}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className="font-mono text-[9px] uppercase tracking-[0.22em]"
                    style={{ color: rarityColor[a.rarity] }}
                  >
                    {a.rarity}
                  </span>
                  {a.unlocked && (
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[color:var(--turquoise-bright)]">
                      ✓ Открыто
                    </span>
                  )}
                </div>
                <h3 className="font-display font-semibold mb-1">{a.name}</h3>
                <p className="text-sm text-[color:var(--text-secondary)]">
                  {a.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* JOURNEY / STATUS LADDER */}
      {tab === "journey" && (
        <div className="space-y-3">
          {STATUS_LADDER.map((s, i) => {
            const unlocked = CURRENT_USER.unlockedStatuses.includes(s.tier);
            const current = s.tier === CURRENT_USER.status;
            return (
              <div
                key={s.tier}
                className="tm-card p-5 sm:p-6 flex items-center gap-5"
                style={{
                  opacity: unlocked ? 1 : 0.6,
                  borderColor: current ? s.color : "var(--border-subtle)",
                  boxShadow: current ? `0 0 24px ${s.glow}` : undefined,
                }}
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] w-6">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <StatusBadge status={s} size="md" showName={false} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span
                        className="font-epic text-lg"
                        style={{ color: s.color }}
                      >
                        {s.name}
                      </span>
                      {current && <span className="badge badge-gold">ты здесь</span>}
                      {unlocked && !current && (
                        <span className="badge badge-turquoise">открыто</span>
                      )}
                    </div>
                    <p className="text-[13px] text-[color:var(--text-secondary)] italic mb-1">
                      «{s.quote}»
                    </p>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                      {s.required.toLocaleString("ru")} ◈
                    </div>
                  </div>
                </div>
                {unlocked && (
                  <Link
                    href="/app/profile/status-unlock"
                    className="btn btn-ghost text-[10px] hidden md:inline-flex"
                  >
                    Комикс
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* LEADERBOARD */}
      {tab === "leaderboard" && (
        <div className="tm-card overflow-hidden">
          <div className="grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_1fr_auto_auto] gap-4 px-5 py-4 border-b border-[color:var(--border-subtle)] font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
            <span>#</span>
            <span>Волонтёр</span>
            <span className="hidden sm:inline">Город</span>
            <span>Токтогул</span>
          </div>
          {LEADERBOARD.map((u) => (
            <div
              key={u.rank}
              className="grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_1fr_auto_auto] gap-4 px-5 py-4 items-center border-b border-[color:var(--border-subtle)] last:border-0 hover:bg-[rgba(212,165,116,0.04)]"
            >
              <span
                className={`font-epic text-lg ${
                  u.rank <= 3 ? "gold-text" : "text-[color:var(--text-muted)]"
                } w-8`}
              >
                {u.rank}
              </span>
              <div>
                <div className="font-display font-semibold">{u.name}</div>
                <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                  {getStatus(u.status).name}
                </div>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[color:var(--text-secondary)] hidden sm:inline">
                {u.city}
              </span>
              <span className="font-epic gold-text">
                {u.toktogul.toLocaleString("ru")} ◈
              </span>
            </div>
          ))}
          <div className="px-5 py-4 flex items-center gap-4 bg-[rgba(212,165,116,0.08)]">
            <span className="font-epic text-lg gold-text w-8">
              {CURRENT_USER.rankNational}
            </span>
            <div>
              <div className="font-display font-semibold">
                {CURRENT_USER.name} · это ты
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                {status.name}
              </div>
            </div>
            <span className="ml-auto font-epic gold-text">
              {CURRENT_USER.toktogul.toLocaleString("ru")} ◈
            </span>
          </div>
        </div>
      )}

      {/* SETTINGS */}
      {tab === "settings" && (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="tm-card p-6">
            <h3 className="font-display text-lg font-semibold mb-4">
              Личные данные
            </h3>
            <div className="space-y-3">
              {[
                { l: "Имя", v: CURRENT_USER.name },
                { l: "Ник", v: CURRENT_USER.handle },
                { l: "Город", v: CURRENT_USER.city },
                { l: "Архетип", v: "Воин" },
              ].map((f) => (
                <div key={f.l}>
                  <label className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] block mb-1">
                    {f.l}
                  </label>
                  <input className="tm-input" defaultValue={f.v} />
                </div>
              ))}
            </div>
          </div>

          <div className="tm-card p-6">
            <h3 className="font-display text-lg font-semibold mb-4">
              Уведомления
            </h3>
            <div className="space-y-3">
              {[
                { l: "Горячие задачи рядом", v: true },
                { l: "Новости гильдии", v: true },
                { l: "Повышение статуса", v: true },
                { l: "Еженедельный отчёт", v: false },
                { l: "Дайджест Арбака", v: true },
              ].map((f) => (
                <label
                  key={f.l}
                  className="flex items-center justify-between py-2 border-b border-[color:var(--border-subtle)] last:border-0"
                >
                  <span>{f.l}</span>
                  <input
                    type="checkbox"
                    defaultChecked={f.v}
                    className="w-5 h-5 accent-[#D4A574]"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="tm-card p-6 md:col-span-2">
            <h3 className="font-display text-lg font-semibold mb-2">
              Аккаунт
            </h3>
            <p className="text-sm text-[color:var(--text-secondary)] mb-4">
              Эти действия серьёзные. Дважды подумай перед тем, как нажать.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="btn btn-ghost">Скачать мои данные</button>
              <button className="btn btn-ghost">Сменить пароль</button>
              <button
                className="btn btn-ruby"
                style={{ filter: "opacity(0.9)" }}
              >
                Выйти из аккаунта
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
