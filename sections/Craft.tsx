import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import Ambient from "@/components/effects/Ambient";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";

const PILLARS = [
  {
    title: "Architecture first",
    body: "Boundaries, contracts and failure modes mapped before the first line of code. Good systems are designed, not accreted.",
    icon: "◇",
    color: "text-indigo-300 light:text-indigo-700",
  },
  {
    title: "APIs as contracts",
    body: "Versioned, documented, validated at the edge. An endpoint is a promise to every client that depends on it — I design them to be kept.",
    icon: "{ }",
    color: "text-cyan-300 light:text-cyan-700",
  },
  {
    title: "Data with integrity",
    body: "Schemas that model the domain, migrations that never lose a row, queries tuned until the explain plan reads like poetry.",
    icon: "db",
    color: "text-violet-300 light:text-violet-700",
  },
  {
    title: "Containerised everything",
    body: "Docker images identical from laptop to production, Kubernetes keeping them alive, Ansible and Terraform remembering how it's all wired.",
    icon: "▣",
    color: "text-sky-300 light:text-sky-700",
  },
  {
    title: "Observe everything",
    body: "Prometheus scraping every service, Grafana turning metrics into decisions. If it isn't measured, it isn't finished.",
    icon: "◉",
    color: "text-orange-300 light:text-orange-700",
  },
  {
    title: "Ship without fear",
    body: "Jenkins and GitHub Actions pipelines: build, test, scan, deploy, roll back. Releases boring enough to run on a Friday.",
    icon: ">_",
    color: "text-amber-300 light:text-amber-700",
  },
];

export default function Craft() {
  return (
    <section id="craft" className="relative py-28">
      <Ambient />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Engineering Craft"
          title="Backend is a craft, not a commodity"
          description="Eight years of treating invisible systems with visible care — request path, observability and delivery pipeline, animated as they actually run in production."
        />

        <Reveal>
          <div className="glass always-dark rounded-3xl p-4 sm:p-8">
            <ArchitectureDiagram />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.12}>
              <TiltCard className="h-full p-6">
                <span
                  className={`font-mono text-xl font-bold ${pillar.color}`}
                  aria-hidden
                >
                  {pillar.icon}
                </span>
                <h3 className="mt-4 font-(family-name:--font-display) text-xl font-semibold">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-(--color-muted)">
                  {pillar.body}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
