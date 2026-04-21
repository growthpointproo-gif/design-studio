import Link from "next/link";
import Tundik from "@/components/ornaments/Tundik";
import Mountains from "@/components/ornaments/Mountains";
import Kyial from "@/components/ornaments/Kyial";
import BrandMark from "@/components/ornaments/BrandMark";
import StatusBadge from "@/components/ui/StatusBadge";
import { STATUS_LADDER } from "@/lib/data";

export default function Landing() {
  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-[color:var(--border-subtle)]"
        style={{
          background: "rgba(7, 9, 17, 0.72)",
          backdropFilter: "blur(18px)",
        }}
      >
        <div className="container-app flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <BrandMark size={30} />
            <span className="font-epic text-sm tracking-[0.22em] gold-text">
              ТАЗА МУРАС
            </span>
          </Link>
          <ul className="hidden md:flex gap-8">
            {[
              { href: "#philosophy", label: "Философия" },
              { href: "#statuses", label: "Статусы" },
              { href: "#how", label: "Как играть" },
              { href: "#manifest", label: "Манифест" },
            ].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--text-secondary)] hover:text-[color:var(--gold-bright)] transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/app" className="btn btn-primary text-[11px]">
            Войти в игру
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex items-center justify-center min-h-[100svh] pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 grid place-items-center">
            <Tundik size={720} opacity={0.09} className="rotate-slow" />
          </div>
          <Mountains className="absolute bottom-0 inset-x-0 h-[55%] w-full opacity-90" />
        </div>

        <div className="container-app relative z-10 text-center">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[color:var(--border-gold)] bg-[rgba(212,165,116,0.05)] backdrop-blur-md mb-10 fade-up">
            <span className="pulse-dot" />
            <span className="font-mono text-[11px] tracking-[0.28em] uppercase text-[color:var(--gold-bright)]">
              MVP · Бишкек · 2026
            </span>
          </div>

          <h1 className="font-epic text-[clamp(3rem,11vw,8.5rem)] leading-[0.95] gold-text mb-4 fade-up">
            Таза Мурас
          </h1>
          <div className="font-display text-sm md:text-base tracking-[0.5em] text-[color:var(--turquoise-bright)] opacity-80 mb-10 fade-up">
            Sanjyra · EcoQuest KG
          </div>

          <p className="font-display text-xl md:text-2xl max-w-2xl mx-auto mb-4 leading-snug fade-up">
            Играй за <span className="text-[color:var(--gold-bright)] font-semibold">честь рода</span>.
            Меняй облик страны.
          </p>
          <p className="text-base text-[color:var(--text-secondary)] max-w-xl mx-auto mb-10 fade-up">
            Геймифицированная национальная платформа волонтёрства,
            вдохновлённая эпосом Манаса. От Жоокера к Манасу — один добрый
            поступок за раз.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 fade-up">
            <Link href="/app" className="btn btn-primary glow-gold">
              Начать путь →
            </Link>
            <a href="#statuses" className="btn btn-ghost">
              Узнать статусы
            </a>
          </div>

          <div className="mt-16 pt-10 border-t border-[color:var(--border-subtle)] flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { n: "40", l: "Кырк Чоро" },
              { n: "9", l: "Статусов" },
              { n: "∞", l: "Мурас" },
              { n: "1", l: "Манас" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-epic text-3xl md:text-4xl gold-text leading-none">
                  {s.n}
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--text-muted)]">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section id="philosophy" className="section-pad relative">
        <div className="container-app">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow mb-6 inline-flex">Философия</span>
            <h2 className="font-epic text-3xl md:text-5xl gold-text mb-4">
              Не игра для бегства. Игра для возвращения.
            </h2>
            <p className="text-[color:var(--text-secondary)] text-lg">
              Каждая задача — это узор в Санжыре. Каждый батыр — это свет в
              тундуке. Твои дела становятся наследием.
            </p>
          </div>
          <Kyial className="h-6 mb-12 opacity-60" />

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                ey: "01 · Намус",
                t: "Честь за родную землю",
                d: "Эпос Манаса — не музейный экспонат. Это ДНК приложения. Каждая задача — твой вклад в честь клана.",
                c: "var(--gold-bright)",
              },
              {
                ey: "02 · Санжыра",
                t: "Прогресс — это древо",
                d: "От Жоокера к Баатыру, от Тарлана к Легенде, и однажды — к Манасу. Ветви древа помнят каждого.",
                c: "var(--turquoise-bright)",
              },
              {
                ey: "03 · Тундук",
                t: "40 лучей, одна страна",
                d: "Гильдии объединяют батыров. Сорок чоро — сорок сердец. Вместе горы двигаются.",
                c: "var(--ruby-bright)",
              },
            ].map((c) => (
              <div key={c.t} className="tm-card p-8 fade-up">
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.28em]"
                  style={{ color: c.c }}
                >
                  {c.ey}
                </span>
                <h3 className="font-display text-2xl mt-4 mb-3 font-semibold">
                  {c.t}
                </h3>
                <p className="text-[color:var(--text-secondary)] leading-relaxed">
                  {c.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATUSES */}
      <section id="statuses" className="section-pad relative overflow-hidden">
        <div className="absolute -right-40 top-20">
          <Tundik size={600} opacity={0.06} className="rotate-slower" />
        </div>
        <div className="container-app relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow mb-6 inline-flex">Статусы · Санжыра</span>
            <h2 className="font-epic text-3xl md:text-5xl gold-text mb-4">
              Девять вершин Ала-Тоо
            </h2>
            <p className="text-[color:var(--text-secondary)] text-lg">
              Каждый статус — отдельный комикс, музыка, аура и привилегии.
              Путь вверх реален, дорога нелинейна.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {STATUS_LADDER.map((s, i) => (
              <div
                key={s.tier}
                className="tm-card p-6 flex gap-5 items-center fade-up"
                style={{
                  borderColor:
                    i < 2 ? "var(--border-gold)" : "var(--border-subtle)",
                }}
              >
                <StatusBadge status={s} size="md" showName={false} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span
                      className="font-epic text-lg"
                      style={{ color: s.color }}
                    >
                      {s.name}
                    </span>
                    {i < 2 && (
                      <span className="badge badge-gold">разблокир.</span>
                    )}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)] mb-2">
                    {s.kg} · {s.required.toLocaleString("ru")} ◈
                  </div>
                  <p className="text-[13px] text-[color:var(--text-secondary)] line-clamp-2">
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="section-pad">
        <div className="container-app">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow mb-6 inline-flex">Как играть</span>
            <h2 className="font-epic text-3xl md:text-5xl gold-text">
              Четыре шага до первого Батырства
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              {
                n: "01",
                t: "Архетип",
                d: "Выбери путь: Батыр, Мудрец, Строитель или Целитель.",
              },
              {
                n: "02",
                t: "Задача рядом",
                d: "Карта покажет, что болит в 2 км от тебя. Возьми задачу.",
              },
              {
                n: "03",
                t: "Сделай дело",
                d: "Фото, отчёт, оценка получателя. Фальшивки ловят другие волонтёры.",
              },
              {
                n: "04",
                t: "Токтогул",
                d: "Получай монеты, статусы, комиксы. Стань частью Санжыры.",
              },
            ].map((s) => (
              <div key={s.n} className="tm-card p-6 fade-up">
                <div className="font-epic text-4xl gold-text mb-4">{s.n}</div>
                <h3 className="font-display text-lg font-semibold mb-2">
                  {s.t}
                </h3>
                <p className="text-sm text-[color:var(--text-secondary)]">
                  {s.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / MANIFEST */}
      <section id="manifest" className="section-pad">
        <div className="container-app">
          <div
            className="tm-card tm-card-gold relative overflow-hidden p-10 md:p-16 text-center"
            style={{ borderColor: "var(--border-gold)" }}
          >
            <div className="absolute -top-24 left-1/2 -translate-x-1/2">
              <Tundik size={480} opacity={0.08} className="rotate-slow" />
            </div>
            <div className="relative z-10">
              <span className="eyebrow inline-flex mb-6">Манифест</span>
              <h2 className="font-epic text-3xl md:text-5xl gold-text mb-6">
                Не играй в игры, которые уводят от мира.
              </h2>
              <p className="text-xl text-[color:var(--text-secondary)] max-w-2xl mx-auto mb-8">
                Играй в игру, которая меняет этот мир. ТАЗА МУРАС — волонтёрство
                как призыв, игра как миссия.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/app" className="btn btn-primary glow-gold">
                  Войти в приложение →
                </Link>
                <Link href="/app/profile" className="btn btn-ghost">
                  Посмотреть профиль-образец
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[color:var(--border-subtle)] py-10 mt-16">
        <div className="container-app flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandMark size={28} />
            <div>
              <div className="font-epic text-sm tracking-[0.22em] gold-text">
                ТАЗА МУРАС
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                © 2026 · Запуск 31 августа
              </div>
            </div>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
            Нашему Кыргызстану — с любовью
          </div>
        </div>
      </footer>
    </>
  );
}
