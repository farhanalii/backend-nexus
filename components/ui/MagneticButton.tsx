"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { type ReactNode, useRef } from "react";

const styles = {
  primary:
    "bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 text-white shadow-[0_0_28px_rgba(99,102,241,0.45)] hover:shadow-[0_0_42px_rgba(99,102,241,0.65)]",
  ghost:
    "glass text-(--color-ink) hover:border-indigo-300/40 hover:bg-indigo-400/10",
} as const;

/** Button/link that leans toward the cursor — a small magnetic micro-interaction. */
export default function MagneticButton({
  children,
  href,
  variant = "primary",
  download,
  external,
  className = "",
}: {
  children: ReactNode;
  href: string;
  variant?: keyof typeof styles;
  download?: boolean;
  external?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 16 });

  const onPointerMove = (e: React.PointerEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.25);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-medium transition-shadow duration-300 ${styles[variant]} ${className}`}
    >
      {children}
    </motion.a>
  );
}
