"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ParticleField from "@/components/effects/ParticleField";
import Ambient from "@/components/effects/Ambient";
import MagneticButton from "@/components/ui/MagneticButton";
import { HERO_SNIPPETS, PROFILE } from "@/constants/data";

const snippetPositions = [
  "left-[4%] top-[24%] hidden xl:block",
  "right-[3%] top-[20%] hidden lg:block",
  "left-[8%] bottom-[18%] hidden lg:block",
  "right-[6%] bottom-[22%] hidden xl:block",
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <Ambient variant="hero" />
      <div aria-hidden className="bg-grid absolute inset-0" />
      <ParticleField />

      {HERO_SNIPPETS.map((snippet, i) => (
        <motion.pre
          key={i}
          aria-hidden
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 + i * 0.25, duration: 1 }}
          className={`glass always-dark absolute z-10 rounded-xl p-4 font-mono text-[13px] leading-relaxed text-indigo-200 shadow-[0_8px_40px_rgba(2,6,23,0.5)] light:shadow-[0_8px_32px_rgba(30,27,75,0.3)] ${
            i % 2 ? "float-slower" : "float-slow"
          } ${snippetPositions[i]}`}
        >
          {snippet}
        </motion.pre>
      ))}

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 mx-auto max-w-4xl px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass mx-auto mb-8 inline-flex items-center gap-2.5 rounded-full px-5 py-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-sm font-medium tracking-wide text-emerald-200 light:text-emerald-800">
            {PROFILE.availability}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-mono text-sm tracking-[0.3em] text-cyan-300 uppercase light:text-cyan-800"
        >
          {PROFILE.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.21, 0.6, 0.35, 1] }}
          className="mt-5 font-(family-name:--font-display) text-5xl font-semibold tracking-tight text-balance sm:text-7xl"
        >
          {PROFILE.name.split(" ")[0]}{" "}
          <span className="text-gradient">{PROFILE.name.split(" ")[1]}</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-4 text-xl font-light text-(--color-muted) sm:text-2xl"
        >
          {PROFILE.title} —{" "}
          <span className="text-indigo-200 light:text-indigo-700">7+ years</span>{" "}
          of building systems that don&apos;t break.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="glass always-dark mx-auto mt-8 max-w-3xl rounded-xl p-6 text-left font-mono text-base leading-relaxed sm:p-7"
        >
          <div className="mb-4 flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <p>
            <span className="text-emerald-300">$</span>{" "}
            <span className="text-indigo-200">whoami</span>
          </p>
          <p className="mt-1 text-(--color-muted)">{PROFILE.summary}</p>
          <p className="mt-3">
            <span className="text-emerald-300">$</span>{" "}
            <span className="text-indigo-200">cat role.txt</span>
          </p>
          <p className="mt-1 text-(--color-muted)">
            <span className="text-cyan-300">Software Developer</span> @ Tier1 ·
            Manchester, UK · Sep 2025 → Present
          </p>
          <p className="mt-3">
            <span className="text-emerald-300">$</span>{" "}
            <span className="caret-blink inline-block h-4 w-2 translate-y-0.5 bg-cyan-300" />
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton href="#projects">View Projects</MagneticButton>
          <MagneticButton href={PROFILE.cvPath} variant="ghost" download>
            Download CV
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost">
            Contact Me
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5 light:border-indigo-950/25">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-cyan-300 light:bg-cyan-700"
          />
        </div>
      </motion.div>
    </section>
  );
}
