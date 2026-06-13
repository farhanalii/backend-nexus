"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Ambient from "@/components/effects/Ambient";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { SKILL_MATRIX, TECH_NODES } from "@/constants/data";
import type { TechNode } from "@/types";

const RING_RADIUS: Record<TechNode["ring"], number> = { 1: 21, 2: 33.5, 3: 45 };
const RING_DURATION: Record<TechNode["ring"], number> = { 1: 60, 2: 90, 3: 120 };

export default function TechGalaxy() {
  const [active, setActive] = useState<TechNode>(TECH_NODES[0]);

  return (
    <section id="stack" className="relative overflow-hidden py-28">
      <Ambient />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Tech Stack Galaxy"
          title="Everything orbits Python"
          description="Hover any technology to see how long I've used it and what I've shipped with it. The rings are real orbits — give them a moment."
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="galaxy relative mx-auto aspect-square w-full max-w-[560px] [container-type:inline-size]">
              {/* ring guides */}
              {([1, 2, 3] as const).map((ring) => (
                <div
                  key={ring}
                  aria-hidden
                  className="absolute rounded-full border border-indigo-300/15 light:border-indigo-700/20"
                  style={{
                    inset: `${50 - RING_RADIUS[ring]}%`,
                    boxShadow: "0 0 40px rgba(99,102,241,0.06) inset",
                  }}
                />
              ))}

              {/* core */}
              <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 shadow-[0_0_60px_rgba(99,102,241,0.55)]">
                  <div className="always-dark flex h-[88px] w-[88px] flex-col items-center justify-center rounded-full bg-[#0a0f1f]">
                    <span className="font-(family-name:--font-display) text-lg font-bold text-gradient">
                      Python
                    </span>
                    <span className="font-mono text-[10px] text-(--color-muted)">
                      8 yrs · core
                    </span>
                  </div>
                </div>
              </div>

              {/* orbiting nodes */}
              {TECH_NODES.map((node) => {
                const isActive = active.name === node.name;
                return (
                  <div
                    key={node.name}
                    className="orbit-ring absolute inset-0"
                    style={{
                      animation: `orbit-spin ${RING_DURATION[node.ring]}s linear infinite`,
                      animationDelay: `${(-node.angle / 360) * RING_DURATION[node.ring]}s`,
                    }}
                  >
                    <div
                      className="absolute left-1/2 top-1/2"
                      style={{
                        transform: `translate(-50%, -50%) translateY(-${RING_RADIUS[node.ring]}cqw)`,
                      }}
                    >
                      <div
                        className="orbit-node"
                        style={{
                          animation: `orbit-counter ${RING_DURATION[node.ring]}s linear infinite`,
                          animationDelay: `${(-node.angle / 360) * RING_DURATION[node.ring]}s`,
                        }}
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setActive(node)}
                          onFocus={() => setActive(node)}
                          onClick={() => setActive(node)}
                          aria-label={`${node.name} — ${node.years}`}
                          className={`glass cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs whitespace-nowrap transition-all duration-300 sm:text-sm ${
                            isActive
                              ? "scale-110 text-(--color-ink)"
                              : "text-(--color-muted) hover:text-(--color-ink)"
                          }`}
                          style={{
                            borderColor: isActive ? node.color : undefined,
                            boxShadow: isActive
                              ? `0 0 24px ${node.color}66`
                              : undefined,
                          }}
                        >
                          <span
                            className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full"
                            style={{ background: node.color }}
                            aria-hidden
                          />
                          {node.name}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="glass rounded-2xl p-7"
                style={{ borderColor: `${active.color}55` }}
                aria-live="polite"
              >
                <div className="flex items-center justify-between">
                  <h3
                    className="accent-ink font-(family-name:--font-display) text-2xl font-semibold"
                    style={{ "--accent": active.color } as React.CSSProperties}
                  >
                    {active.name}
                  </h3>
                  <span className="glass rounded-full px-3.5 py-1.5 font-mono text-sm text-(--color-muted)">
                    {active.years}
                  </span>
                </div>
                <p className="mt-4 text-lg leading-relaxed text-(--color-muted)">
                  {active.useCase}
                </p>
                <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/5 light:bg-indigo-950/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min(parseInt(active.years) / 8, 1) * 100}%`,
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: active.color }}
                  />
                </div>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-(--color-muted)">
                  depth of experience
                </p>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>

        {/* complete skills inventory */}
        <Reveal delay={0.1} className="mt-20">
          <p className="mb-8 text-center font-mono text-sm uppercase tracking-[0.35em] text-(--color-muted)">
            The full toolbox
          </p>
          <div className="glass rounded-3xl p-7 sm:p-10">
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {SKILL_MATRIX.map((group) => (
                <div key={group.category}>
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300 light:text-cyan-800">
                    {group.category}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/8 bg-white/[0.04] px-3 py-1.5 text-sm text-(--color-ink) transition-colors duration-300 hover:border-indigo-300/40 hover:bg-indigo-400/10 light:border-indigo-950/12 light:bg-white/60"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
