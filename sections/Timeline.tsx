"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import Ambient from "@/components/effects/Ambient";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { TIMELINE } from "@/constants/data";

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section id="journey" className="relative py-28">
      <Ambient />
      <div className="relative mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="The Journey"
          title="Eight years of compounding craft"
          description="From first scripts to architecting platforms — every stage taught something the next one needed."
        />

        <div ref={ref} className="relative">
          {/* spine */}
          <div
            aria-hidden
            className="absolute left-4 top-0 h-full w-px bg-white/10 light:bg-indigo-950/15 sm:left-1/2"
          />
          <motion.div
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute left-4 top-0 h-full w-px origin-top bg-gradient-to-b from-cyan-400 via-indigo-400 to-violet-500 shadow-[0_0_12px_rgba(99,102,241,0.8)] sm:left-1/2"
          />

          <ol className="space-y-14">
            {TIMELINE.map((entry, i) => {
              const left = i % 2 === 0;
              return (
                <li key={entry.period} className="relative">
                  <span
                    aria-hidden
                    className="absolute left-4 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-cyan-300 bg-[#0a0f1f] shadow-[0_0_14px_rgba(34,211,238,0.8)] light:border-cyan-700 light:bg-white light:shadow-[0_0_10px_rgba(14,116,144,0.5)] sm:left-1/2"
                  />
                  <Reveal
                    className={`pl-12 sm:w-[calc(50%-2.5rem)] sm:pl-0 ${
                      left ? "" : "sm:ml-[calc(50%+2.5rem)]"
                    }`}
                  >
                    <div className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-indigo-300/35">
                      <p className="font-mono text-sm tracking-widest text-cyan-300 light:text-cyan-800">
                        {entry.period}
                      </p>
                      <h3 className="mt-2 font-(family-name:--font-display) text-2xl font-semibold">
                        {entry.role}
                      </h3>
                      <p className="text-base text-indigo-200 light:text-indigo-700">
                        {entry.company}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-(--color-muted)">
                        {entry.summary}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {entry.achievements.map((achievement) => (
                          <li
                            key={achievement}
                            className="flex gap-2.5 text-base text-(--color-muted)"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" aria-hidden />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {entry.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-(--color-muted) light:bg-indigo-950/6"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
