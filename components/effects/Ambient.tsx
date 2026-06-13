/** Static ambient gradient orbs — the "smoke" layer behind a section. */
export default function Ambient({
  variant = "default",
}: {
  variant?: "default" | "hero" | "contact";
}) {
  if (variant === "hero") {
    return (
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <div className="orb orb-drift left-[8%] top-[12%] h-[420px] w-[420px] bg-indigo-700/25" />
        <div
          className="orb orb-drift right-[5%] top-[30%] h-[380px] w-[380px] bg-cyan-500/15"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="orb orb-drift bottom-[5%] left-[35%] h-[360px] w-[360px] bg-purple-700/20"
          style={{ animationDelay: "-12s" }}
        />
      </div>
    );
  }

  if (variant === "contact") {
    return (
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <div className="orb orb-drift left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 bg-indigo-700/20" />
        <div
          className="orb orb-drift bottom-0 right-[10%] h-[300px] w-[300px] bg-cyan-500/10"
          style={{ animationDelay: "-9s" }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="orb orb-drift left-[5%] top-[20%] h-[320px] w-[320px] bg-indigo-800/15" />
      <div
        className="orb orb-drift bottom-[10%] right-[8%] h-[300px] w-[300px] bg-purple-800/15"
        style={{ animationDelay: "-8s" }}
      />
    </div>
  );
}
