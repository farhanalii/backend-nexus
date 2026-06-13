import Ambient from "@/components/effects/Ambient";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { PROJECTS } from "@/constants/data";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <Ambient />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Systems shipped, problems solved"
          description="Real production work — each with the architecture, the numbers, and the hard part nobody saw."
        />

        <div className="flex flex-col gap-10">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.title} delay={0.05}>
              <TiltCard maxTilt={2.5} className="p-7 sm:p-10">
                <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="accent-ink font-mono text-sm"
                        style={{ "--accent": project.accent } as React.CSSProperties}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-(family-name:--font-display) text-2xl font-semibold sm:text-3xl">
                        {project.title}
                      </h3>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="accent-ink glass rounded-full px-3.5 py-1.5 font-mono text-[13px] transition-all hover:scale-105"
                          style={{ "--accent": project.accent } as React.CSSProperties}
                        >
                          View source ↗
                        </a>
                      )}
                    </div>
                    <p
                      className="accent-ink mt-1.5 font-mono text-base"
                      style={{ "--accent": project.accent } as React.CSSProperties}
                    >
                      {project.tagline}
                    </p>
                    <p className="mt-4 text-lg leading-relaxed text-(--color-muted)">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="glass rounded-full px-3.5 py-1.5 font-mono text-[13px] text-indigo-200 light:text-indigo-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-rose-300/15 bg-rose-500/5 p-4">
                        <p className="font-mono text-xs uppercase tracking-widest text-rose-300 light:text-rose-700">
                          Before
                        </p>
                        <p className="mt-1.5 text-base text-(--color-muted)">
                          {project.improvement.before}
                        </p>
                      </div>
                      <div className="rounded-xl border border-emerald-300/15 bg-emerald-500/5 p-4">
                        <p className="font-mono text-xs uppercase tracking-widest text-emerald-300 light:text-emerald-700">
                          After
                        </p>
                        <p className="mt-1.5 text-base text-(--color-muted)">
                          {project.improvement.after}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-base leading-relaxed">
                      <span className="font-mono text-xs uppercase tracking-widest text-amber-300 light:text-amber-700">
                        The hard part ·{" "}
                      </span>
                      <span className="text-(--color-muted)">
                        {project.challenge}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col gap-5">
                    <div className="glass always-dark rounded-xl p-5 font-mono text-sm">
                      <p className="mb-3 text-xs uppercase tracking-widest text-(--color-muted)">
                        Interface
                      </p>
                      <ul className="space-y-2">
                        {project.endpoints.map((ep) => (
                          <li key={ep} className="flex items-center gap-2">
                            <span
                              className="h-1 w-1 rounded-full"
                              style={{ background: project.accent }}
                              aria-hidden
                            />
                            <code className="text-indigo-200">{ep}</code>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="glass rounded-xl p-3.5 text-center"
                        >
                          <p
                            className="accent-ink font-(family-name:--font-display) text-xl font-bold"
                            style={{ "--accent": project.accent } as React.CSSProperties}
                          >
                            {metric.value}
                          </p>
                          <p className="mt-1 text-xs leading-tight text-(--color-muted)">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
