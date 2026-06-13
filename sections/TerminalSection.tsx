"use client";

import { useEffect, useRef, useState } from "react";
import Ambient from "@/components/effects/Ambient";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { TERMINAL_WELCOME } from "@/constants/data";
import { runCommand } from "@/utils/terminalCommands";
import type { TerminalLine } from "@/types";

const SUGGESTED = ["help", "skills", "projects", "experience", "certs", "contact", "resume"];

export default function TerminalSection() {
  const [lines, setLines] = useState<TerminalLine[]>(
    TERMINAL_WELCOME.map((text) => ({ type: "system", text }))
  );
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const execute = (raw: string) => {
    const result = runCommand(raw);
    if (result === "clear") {
      setLines([]);
      return;
    }
    setLines((prev) => [
      ...prev,
      { type: "input", text: raw },
      ...result.lines.map((text) => ({ type: "output" as const, text })),
    ]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      setHistory((prev) => [input, ...prev]);
    }
    setHistoryIdx(-1);
    execute(input);
    setInput("");
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIdx + 1, history.length - 1);
      if (history[next]) {
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = historyIdx - 1;
      setHistoryIdx(next);
      setInput(next >= 0 ? history[next] : "");
    }
  };

  return (
    <section id="terminal" className="relative py-28">
      <Ambient />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Interactive Terminal"
          title="Talk to my portfolio"
          description="A backend engineer's natural habitat. Type a command — it actually works."
        />

        <Reveal>
          <div
            className="glass-strong always-dark overflow-hidden rounded-2xl shadow-[0_24px_80px_rgba(2,6,23,0.7)] light:shadow-[0_24px_70px_rgba(30,27,75,0.35)]"
            onClick={() => inputRef.current?.focus()}
          >
            <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-rose-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-3 font-mono text-sm text-(--color-muted)">
                farhan@backend-nexus: ~
              </span>
            </div>

            <div
              ref={bodyRef}
              className="h-[32rem] overflow-y-auto p-6 font-mono text-base leading-relaxed"
              aria-live="polite"
            >
              {lines.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap">
                  {line.type === "input" ? (
                    <p>
                      <span className="text-emerald-300">❯</span>{" "}
                      <span className="text-cyan-200">{line.text}</span>
                    </p>
                  ) : line.type === "system" ? (
                    <p className="text-indigo-300">{line.text}</p>
                  ) : (
                    <p className="text-(--color-muted)">{line.text}</p>
                  )}
                </div>
              ))}

              <form onSubmit={onSubmit} className="flex items-center gap-2">
                <span className="text-emerald-300">❯</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  aria-label="Terminal command input"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="flex-1 bg-transparent text-cyan-200 caret-cyan-300 outline-none"
                />
              </form>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/8 px-4 py-3">
              {SUGGESTED.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => execute(cmd)}
                  className="cursor-pointer rounded-md bg-white/5 px-3 py-1.5 font-mono text-[13px] text-(--color-muted) transition-colors hover:bg-indigo-400/15 hover:text-white"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
