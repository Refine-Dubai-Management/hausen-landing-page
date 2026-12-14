"use client";

import { useEffect, useState } from "react";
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

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-transparent">
      <div className="container-site flex items-center justify-between py-8 lg:py-[32px]">
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[52px]">
            {NAV_LINKS.map((link) => (
              <li key={link.href} data-intro="header">
                <Link
                  href={link.href}
                  className="text-[10.5px] uppercase tracking-[0.22em] text-white transition-colors hover:text-gold-light"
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
          data-intro="header"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] lg:hidden"
        >
          <span
            className={`block h-px w-6 bg-white transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>

        <a
          href="#register"
          data-enquiry="register"
          data-intro="header"
          className="flex items-center justify-center border border-white px-5 py-3 text-[10px] uppercase tracking-[0.22em] text-white transition-colors hover:border-gold hover:bg-gold sm:h-[52px] sm:w-[198px] sm:p-0"
        >
          Register Interest
        </a>
      </div>

      {/* Mobile menu panel */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`lg:hidden ${open ? "block" : "hidden"} bg-forest/95 backdrop-blur-sm`}
      >
        <ul className="container-site flex flex-col gap-6 pb-10 pt-2">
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
