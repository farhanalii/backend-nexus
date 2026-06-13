import { PROFILE } from "@/constants/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10 light:border-indigo-950/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="font-mono text-sm text-(--color-muted)">
          © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js,
          deployed with care.
        </p>
        <p className="font-mono text-sm text-(--color-muted)">
          <span className="text-emerald-300">●</span> All systems operational
        </p>
      </div>
    </footer>
  );
}
