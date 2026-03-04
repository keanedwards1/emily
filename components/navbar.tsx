"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/data/site-content";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [frame, setFrame] = useState(1);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop || document.body.scrollTop;
      const max = el.scrollHeight - el.clientHeight;
      setScrollPct(max > 0 ? (scrolled / max) * 100 : 0);
      setFrame(Math.max(1, Math.round(scrolled * 0.22) + 1));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const frameStr = String(frame).padStart(6, "0");

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scroll progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-void z-10 overflow-hidden">
        <div
          className="h-full bg-film transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Main bar */}
      <div className="border-b border-film/10 bg-void/94 backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Left: REC + Logo */}
          <Link className="flex items-center gap-3 group" href="/">
            <span className="flex items-center gap-1.5 select-none">
              <span className="h-[7px] w-[7px] rounded-full bg-blood animate-recPulse" />
              <span className="font-mono text-[0.5rem] tracking-[0.2em] text-blood/75 uppercase">
                REC
              </span>
            </span>
            <span className="h-4 w-px bg-film/20" />
            <span className="font-serif text-sm tracking-[0.18em] text-chalk uppercase group-hover:text-film transition-colors duration-300">
              Emily Murotake
            </span>
          </Link>

          {/* Mobile toggle */}
          <button
            className="inline-flex h-9 w-9 items-center justify-center md:hidden text-silver/70"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            type="button"
          >
            <div className="space-y-[6px]">
              <span
                className={`block h-px w-5 bg-current transition-all duration-200 origin-center ${
                  menuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-current transition-opacity duration-200 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-current transition-all duration-200 origin-center ${
                  menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navItems
              .filter((i) => i.href !== "/")
              .map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.16em] uppercase transition-colors duration-200 ${
                      isActive ? "text-film" : "text-fog hover:text-silver"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

            <Link
              href="/contact"
              className="ml-2 border border-film/40 px-4 py-1.5 font-mono text-[0.6rem] tracking-[0.18em] uppercase text-film hover:bg-film hover:text-void transition-all duration-200"
            >
              Book
            </Link>

            {/* Frame counter */}
            <span className="ml-3 font-mono text-[0.5rem] tracking-[0.12em] text-fog/40 tabular-nums select-none hidden lg:block">
              {frameStr}
            </span>
          </nav>
        </div>
      </div>

      {/* Mobile menu */}
      <nav
        id="mobile-nav"
        className={`overflow-hidden bg-void/97 border-b border-film/10 backdrop-blur-xl transition-[max-height] duration-300 md:hidden ${
          menuOpen ? "max-h-80" : "max-h-0"
        }`}
        aria-label="Mobile navigation"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                  isActive ? "text-film" : "text-fog/80 hover:text-silver"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="mt-2 border border-film/40 px-3 py-2.5 text-center font-mono text-xs tracking-[0.16em] uppercase text-film hover:bg-film hover:text-void transition-all duration-200"
          >
            Book a Call
          </Link>
        </div>
      </nav>
    </header>
  );
}
