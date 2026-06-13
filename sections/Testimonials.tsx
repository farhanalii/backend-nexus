import Ambient from "@/components/effects/Ambient";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { TESTIMONIALS } from "@/constants/data";

export default function Testimonials() {
  return (
    <section className="relative py-28">
      <Ambient />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What People Say"
          title="Trusted by the people I build with"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {TESTIMONIALS.map((testimonial, i) => (
            <Reveal key={testimonial.name} delay={i * 0.12}>
              <TiltCard className="flex h-full flex-col p-7">
                <span
                  aria-hidden
                  className="font-(family-name:--font-display) text-5xl leading-none text-indigo-400/40"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-2 flex-1 text-base leading-relaxed text-(--color-ink)">
                  {testimonial.quote}
                </blockquote>
                <footer className="mt-6 border-t border-white/8 pt-4 light:border-indigo-950/12">
                  <p className="text-base font-semibold">{testimonial.name}</p>
                  <p className="mt-0.5 font-mono text-sm text-cyan-300 light:text-cyan-800">
                    {testimonial.role}
                    {testimonial.company && ` · ${testimonial.company}`}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-(--color-muted)">
                    {testimonial.location}
                  </p>
                </footer>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
