"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Our Approach", href: "#approach" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Haus 99", href: "#haus-99" },
  { label: "Destination", href: "#destination" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-transparent">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-8 md:px-12 lg:px-20 lg:py-[34px]">
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[52px]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[11px] uppercase tracking-[0.22em] text-white/90 transition-colors hover:text-gold-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden"
        >
          <span
            className={`block h-px w-6 bg-white transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>

        <Link
          href="#register"
          className="border border-white/80 px-5 py-3 text-[10px] uppercase tracking-[0.22em] text-white transition-colors hover:border-gold hover:bg-gold sm:px-8 sm:py-[17px] sm:text-[11px]"
        >
          Register Interest
        </Link>
      </div>

      {/* Mobile menu panel */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`lg:hidden ${open ? "block" : "hidden"} bg-forest/95 backdrop-blur-sm`}
      >
        <ul className="flex flex-col gap-6 px-6 pb-10 pt-2 md:px-12">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-xs uppercase tracking-[0.22em] text-white/90 hover:text-gold-light"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
