"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandMark from "@/components/ornaments/BrandMark";

const nav = [
  { href: "/app", label: "Дом", icon: "◈" },
  { href: "/app/map", label: "Карта", icon: "◉" },
  { href: "/app/tasks", label: "Задачи", icon: "⎔" },
  { href: "/app/guilds", label: "Гильдии", icon: "✦" },
  { href: "/app/profile", label: "Профиль", icon: "☉" },
];

export default function AppNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/app" ? pathname === "/app" : pathname?.startsWith(href);

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b border-[color:var(--border-subtle)]"
        style={{
          background: "rgba(7, 9, 17, 0.82)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="container-app flex items-center justify-between h-16 sm:h-[72px]">
          <Link href="/app" className="flex items-center gap-3 group">
            <div className="relative">
              <BrandMark size={34} className="float-soft" />
            </div>
            <div>
              <div className="font-epic text-[15px] tracking-[0.2em] gold-text">
                ТАЗА МУРАС
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-[color:var(--text-muted)] -mt-0.5">
                Sanjyra · EcoQuest KG
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="nav-pill"
                data-active={isActive(n.href)}
              >
                <span style={{ color: "var(--gold)" }}>{n.icon}</span>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-2">
            <div className="badge badge-gold">
              <span className="pulse-dot" style={{ marginRight: 2 }} />
              2 840 ◈
            </div>
            <Link href="/app/profile" className="nav-pill" aria-label="профиль">
              <span style={{ color: "var(--gold)" }}>☉</span>
              Баатыр
            </Link>
          </div>
        </div>
      </header>

      <nav className="bottom-nav lg:hidden">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} data-active={isActive(n.href)}>
            <span className="text-base leading-none" style={{ color: "inherit" }}>
              {n.icon}
            </span>
            {n.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
