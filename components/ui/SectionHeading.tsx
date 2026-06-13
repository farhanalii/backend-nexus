import Reveal from "@/components/ui/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mx-auto mb-16 max-w-3xl text-center">
      <p className="font-mono text-sm uppercase tracking-[0.35em] text-cyan-300 light:text-cyan-800">
        {eyebrow}
      </p>
      <h2 className="text-gradient mt-4 font-(family-name:--font-display) text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-lg leading-relaxed text-(--color-muted)">
          {description}
        </p>
      )}
      <div className="glow-line mx-auto mt-8 h-px w-40" />
    </Reveal>
  );
}
