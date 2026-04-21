"use client";

import React, { useMemo, useState } from "react";
import Kyial from "@/components/ornaments/Kyial";
import { GUILDS, CURRENT_USER, CATEGORIES, getCategory } from "@/lib/data";

export default function GuildsPage() {
  const myGuild = GUILDS.find((g) => g.name === CURRENT_USER.guild);
  const others = GUILDS.filter((g) => g.id !== myGuild?.id);
  const [search, setSearch] = useState("");
  const [creating, setCreating] = useState(false);

  const filtered = useMemo(() => {
    if (!search.trim()) return others;
    const q = search.toLowerCase();
    return others.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.region.toLowerCase().includes(q) ||
        g.motto.toLowerCase().includes(q)
    );
  }, [others, search]);

  return (
    <div className="container-app py-6 sm:py-10">
      <header className="mb-6">
        <span className="eyebrow">Гильдии · Кырк Чоро</span>
        <h1 className="font-epic text-3xl sm:text-4xl gold-text mt-3">
          40 сердец, одна цель
        </h1>
        <p className="text-[color:var(--text-secondary)] mt-2 max-w-2xl">
          Объединяйся с батырами своего края. Делитесь задачами, помогайте
          друг другу и ставьте общие цели.
        </p>
      </header>

      {myGuild && (
        <section
          className="tm-card tm-card-gold p-6 sm:p-8 mb-8 fade-up relative overflow-hidden"
          style={{ borderColor: "var(--border-gold)" }}
        >
          <div className="absolute -right-16 -top-10 opacity-60">
            <Kyial className="w-60 opacity-30" />
          </div>
          <div className="relative z-10 grid md:grid-cols-[1fr_auto] gap-6 items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="badge badge-gold">Моя гильдия</span>
                <span className="badge badge-neutral">
                  Ранг #{myGuild.rank} · уровень {myGuild.level}
                </span>
              </div>
              <h2 className="font-epic text-2xl sm:text-3xl gold-text mb-1">
                {myGuild.name}
              </h2>
              <p className="font-display text-[color:var(--text-secondary)] italic mb-5">
                «{myGuild.motto}»
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Батыров
                  </div>
                  <div className="font-epic text-xl gold-text">
                    {myGuild.members}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Токтогул общий
                  </div>
                  <div className="font-epic text-xl gold-text">
                    {(myGuild.totalToktogul / 1000).toFixed(0)}k
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Регион
                  </div>
                  <div className="font-display font-semibold text-[color:var(--cream)]">
                    {myGuild.region}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Твоя роль
                  </div>
                  <div className="font-display font-semibold text-[color:var(--gold-bright)]">
                    {CURRENT_USER.guildRank}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-5">
                {myGuild.focus.map((f) => {
                  const c = getCategory(f);
                  return (
                    <span
                      key={f}
                      className="badge"
                      style={{
                        borderColor: `${c.color}55`,
                        color: c.color,
                        background: `${c.color}12`,
                      }}
                    >
                      {c.icon} {c.name}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="flex md:flex-col gap-2">
              <button className="btn btn-primary">Дашборд →</button>
              <button className="btn btn-ghost">Пригласить друга</button>
            </div>
          </div>
        </section>
      )}

      {/* Search / Create */}
      <section className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="search"
          className="tm-input flex-1"
          placeholder="Название гильдии, регион, девиз…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="btn btn-turquoise"
          onClick={() => setCreating((v) => !v)}
        >
          {creating ? "Скрыть" : "+ Создать гильдию"}
        </button>
      </section>

      {creating && (
        <section className="tm-card p-6 mb-8 fade-up">
          <h3 className="font-display text-lg font-semibold mb-4">
            Основание новой гильдии
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] block mb-2">
                Название
              </label>
              <input className="tm-input" placeholder="Манас Nova" />
            </div>
            <div>
              <label className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] block mb-2">
                Регион
              </label>
              <input className="tm-input" placeholder="Бишкек" />
            </div>
            <div className="sm:col-span-2">
              <label className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] block mb-2">
                Девиз
              </label>
              <input
                className="tm-input"
                placeholder="Одно сердце, одна земля"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] block mb-2">
                Фокус гильдии
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <label
                    key={c.id}
                    className="chip cursor-pointer"
                    style={{ paddingLeft: 12 }}
                  >
                    <input type="checkbox" className="mr-1 accent-[#D4A574]" />
                    {c.icon} {c.name}
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button
              className="btn btn-primary"
              onClick={() => setCreating(false)}
            >
              Основать →
            </button>
            <button className="btn btn-ghost" onClick={() => setCreating(false)}>
              Отмена
            </button>
          </div>
        </section>
      )}

      <h2 className="font-display text-xl font-semibold mb-4">
        Рекомендуемые гильдии
      </h2>
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((g) => (
          <article key={g.id} className="tm-card p-6 fade-up">
            <div className="flex items-center justify-between mb-3">
              <span className="badge badge-gold">
                Ранг #{g.rank}
              </span>
              {g.open ? (
                <span className="badge badge-turquoise">Открытая</span>
              ) : (
                <span className="badge badge-ruby">По приглашению</span>
              )}
            </div>
            <h3 className="font-epic text-xl gold-text mb-1">{g.name}</h3>
            <p className="font-display text-sm text-[color:var(--text-secondary)] italic mb-4">
              «{g.motto}»
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {g.focus.map((f) => {
                const c = getCategory(f);
                return (
                  <span
                    key={f}
                    className="badge"
                    style={{
                      borderColor: `${c.color}55`,
                      color: c.color,
                      background: `${c.color}12`,
                    }}
                  >
                    {c.icon} {c.name}
                  </span>
                );
              })}
            </div>
            <div className="grid grid-cols-3 gap-2 text-center mb-5">
              <div>
                <div className="font-epic text-lg gold-text">{g.members}</div>
                <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                  Батыров
                </div>
              </div>
              <div>
                <div className="font-epic text-lg gold-text">
                  {(g.totalToktogul / 1000).toFixed(0)}k
                </div>
                <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                  Токтогул
                </div>
              </div>
              <div>
                <div className="font-epic text-lg gold-text">{g.region}</div>
                <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                  Регион
                </div>
              </div>
            </div>
            <button className="btn btn-ghost w-full">
              {g.open ? "Присоединиться" : "Запросить приглашение"}
            </button>
          </article>
        ))}
        {filtered.length === 0 && (
          <div className="tm-card p-10 text-center md:col-span-2 text-[color:var(--text-muted)]">
            По запросу «{search}» ничего не найдено.
          </div>
        )}
      </div>
    </div>
  );
}
