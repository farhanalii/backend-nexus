import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import { STATS } from "@/constants/data";

export default function Metrics() {
  return (
    <section className="relative py-20">
      <div className="glow-line absolute inset-x-0 top-0 mx-auto h-px max-w-4xl" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="text-center">
              <p className="text-gradient font-(family-name:--font-display) text-4xl font-bold sm:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm tracking-wide text-(--color-muted) sm:text-base">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="glow-line absolute inset-x-0 bottom-0 mx-auto h-px max-w-4xl" />
    </section>
  );
}
