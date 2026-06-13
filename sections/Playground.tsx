"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Ambient from "@/components/effects/Ambient";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { SCENE_COMPONENTS } from "@/components/diagrams/PlaygroundScenes";
import { PLAYGROUND_SCENES } from "@/constants/data";

export default function Playground() {
  const [activeId, setActiveId] = useState(PLAYGROUND_SCENES[0].id);
  const active = PLAYGROUND_SCENES.find((s) => s.id === activeId)!;
  const Scene = SCENE_COMPONENTS[activeId];

  return (
    <section id="playground" className="relative py-28">
      <Ambient />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Architecture Playground"
          title="Explore how I build systems"
          description="Pick a layer of the stack and watch how it actually behaves in production — live, animated, no slides."
        />

        <Reveal>
          <div
            className="mb-8 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Architecture topics"
          >
            {PLAYGROUND_SCENES.map((scene) => (
              <button
                key={scene.id}
                role="tab"
                aria-selected={scene.id === activeId}
                onClick={() => setActiveId(scene.id)}
                className={`cursor-pointer rounded-full px-5 py-2.5 font-mono text-xs transition-all duration-300 ${
                  scene.id === activeId
                    ? "bg-gradient-to-r from-indigo-500/30 to-cyan-400/20 text-(--color-ink) shadow-[0_0_20px_rgba(99,102,241,0.3)] ring-1 ring-indigo-300/50 light:ring-indigo-600/50"
                    : "glass text-(--color-muted) hover:text-(--color-ink)"
                }`}
              >
                {scene.label}
              </button>
            ))}
          </div>

          <div className="glass always-dark overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 16, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.35 }}
                className="p-6 sm:p-10"
              >
                <div className="mb-6 max-w-2xl">
                  <h3 className="font-(family-name:--font-display) text-2xl font-semibold text-gradient">
                    {active.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-(--color-muted)">
                    {active.description}
                  </p>
                </div>
                <svg
                  viewBox="0 0 640 300"
                  role="img"
                  aria-label={`${active.label} diagram: ${active.description}`}
                  className="w-full overflow-visible"
                >
                  <Scene />
                </svg>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
