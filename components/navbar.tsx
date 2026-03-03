"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/data/site-content";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-porcelain/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link className="group inline-flex items-center gap-3" href="/">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-coal text-[10px] font-semibold tracking-[0.12em] text-porcelain">
            EM
          </span>
          <span className="font-serif text-sm tracking-[0.08em] text-coal sm:text-base">
            EMILY MUROTAKE
          </span>
        </Link>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-coal/20 text-coal md:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          type="button"
        >
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 bg-current transition ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span className={`block h-0.5 w-5 bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
            <span
              className={`block h-0.5 w-5 bg-current transition ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm tracking-[0.05em] transition ${
                  isActive
                    ? "bg-white text-coal"
                    : "text-coal/80 hover:bg-black/5 hover:text-coal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="ml-2 rounded-full bg-ember px-4 py-2 text-xs font-semibold text-white transition hover:bg-copper"
          >
            Book a Call
          </Link>
        </nav>
      </div>

      <nav
        id="mobile-nav"
        className={`overflow-hidden border-t border-black/10 bg-porcelain transition-[max-height] duration-300 md:hidden ${
          menuOpen ? "max-h-96" : "max-h-0"
        }`}
        aria-label="Mobile"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-base transition ${
                  isActive
                    ? "bg-white text-coal"
                    : "text-coal/80 hover:bg-black/5 hover:text-coal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="mt-2 rounded-md bg-ember px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-copper"
          >
            Book a Call
          </Link>
        </div>
      </nav>
    </header>
  );
}
