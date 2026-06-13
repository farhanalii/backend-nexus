import Ambient from "@/components/effects/Ambient";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { PROFILE } from "@/constants/data";

const CHANNELS = [
  {
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    hint: "Fastest way to reach me",
    icon: "@",
  },
  {
    label: "LinkedIn",
    value: "in/farhanalise",
    href: PROFILE.linkedin,
    hint: "Professional profile & references",
    icon: "in",
  },
  {
    label: "GitHub",
    value: "@farhanalii",
    href: PROFILE.github,
    hint: "Code, projects & contributions",
    icon: "<>",
  },
  {
    label: "Calendly",
    value: "Book a call",
    href: PROFILE.calendly,
    hint: "30 minutes, no commitment",
    icon: "▸",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-32">
      <Ambient variant="contact" />
      <div aria-hidden className="bg-grid absolute inset-0" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="font-mono text-sm uppercase tracking-[0.35em] text-cyan-300 light:text-cyan-800">
            Contact
          </p>
          <h2 className="text-gradient mt-4 font-(family-name:--font-display) text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Let&apos;s build something
            <br />
            that doesn&apos;t break.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-(--color-muted)">
            Open to senior backend roles across the UK — on-site in Manchester,
            hybrid, or remote. If you&apos;re hiring for craftsmanship, we should
            talk.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {CHANNELS.map((channel, i) => (
            <Reveal key={channel.label} delay={i * 0.1}>
              <a
                href={channel.href}
                target={channel.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="block h-full"
              >
                <TiltCard className="flex h-full items-center gap-4 p-5 text-left transition-colors duration-300 hover:border-cyan-300/40">
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/30 to-cyan-400/20 font-mono text-sm font-bold text-cyan-200 light:text-cyan-800"
                  >
                    {channel.icon}
                  </span>
                  <span>
                    <span className="block text-base font-semibold">
                      {channel.label}
                      <span className="ml-2 font-mono text-sm font-normal text-cyan-300 light:text-cyan-800">
                        {channel.value}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-sm text-(--color-muted)">
                      {channel.hint}
                    </span>
                  </span>
                </TiltCard>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-12">
          <MagneticButton href={PROFILE.cvPath} download className="px-9 py-4">
            Download CV
            <span aria-hidden>↓</span>
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
