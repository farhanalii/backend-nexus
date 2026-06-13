"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { NAV_LINKS, PROFILE } from "@/constants/data";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.21, 0.6, 0.35, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        aria-label="Primary"
        className={`flex w-full max-w-5xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${
          scrolled
            ? "glass-strong shadow-[0_8px_40px_rgba(2,6,23,0.6)] light:shadow-[0_8px_32px_rgba(30,27,75,0.15)]"
            : ""
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt=""
            className="h-8 w-8 rounded-lg shadow-[0_0_18px_rgba(99,102,241,0.5)]"
          />
          <span className="hidden font-(family-name:--font-display) text-base font-semibold tracking-wide xl:block">
            muhammadfarhan
            <span className="text-cyan-300 light:text-cyan-700">.work</span>
          </span>
        </a>

        <ul className="mx-3 hidden items-center gap-0.5 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2.5 text-[15px] text-(--color-muted) transition-colors hover:bg-white/5 hover:text-white light:hover:bg-indigo-600/8 light:hover:text-(--color-ink)"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={PROFILE.cvPath}
            download
            className="hidden whitespace-nowrap rounded-full border border-indigo-300/30 px-4 py-2 text-sm font-medium text-indigo-200 transition-all hover:border-indigo-300/60 hover:bg-indigo-400/10 light:border-indigo-600/40 light:text-indigo-700 light:hover:bg-indigo-600/10 sm:block"
          >
            Download CV
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg md:hidden"
          >
            <span
              className={`h-px w-5 bg-(--color-ink) transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-5 bg-(--color-ink) transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong absolute top-20 mx-4 w-[calc(100%-2rem)] max-w-5xl rounded-2xl p-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-[15px] text-(--color-muted) transition-colors hover:bg-white/5 hover:text-white light:hover:bg-indigo-600/8 light:hover:text-(--color-ink)"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
