import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  STATS,
  TECH_NODES,
  TIMELINE,
} from "@/constants/data";

export interface CommandResult {
  lines: string[];
}

const HELP = [
  "Available commands:",
  "",
  "  help        show this menu",
  "  skills      tech stack with experience",
  "  projects    featured production work",
  "  experience  career timeline",
  "  certs       certifications & education",
  "  stats       the numbers",
  "  contact     how to reach me",
  "  resume      download CV",
  "  clear       clear the terminal",
];

export function runCommand(raw: string): CommandResult | "clear" {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case "":
      return { lines: [] };
    case "help":
      return { lines: HELP };
    case "skills":
      return {
        lines: [
          "Core: Python (7+ yrs)",
          "",
          ...TECH_NODES.map(
            (t) => `  ${t.name.padEnd(16)} ${t.years.padEnd(7)} ${t.useCase}`
          ),
        ],
      };
    case "projects":
      return {
        lines: PROJECTS.flatMap((p, i) => [
          `${i + 1}. ${p.title}`,
          `   ${p.tagline}`,
          `   stack: ${p.stack.join(", ")}`,
          "",
        ]),
      };
    case "experience":
      return {
        lines: TIMELINE.flatMap((t) => [
          `${t.period} — ${t.role}`,
          `   ${t.company}`,
          `   ${t.summary}`,
          "",
        ]),
      };
    case "certs":
    case "certifications":
      return {
        lines: [
          "Certifications:",
          "",
          ...CERTIFICATIONS.map(
            (c) => `  ${String(c.year).padEnd(6)} ${c.name} — ${c.issuer}`
          ),
          "",
          `Education: ${EDUCATION.degree} · ${EDUCATION.institution} (${EDUCATION.year})`,
        ],
      };
    case "stats":
      return {
        lines: STATS.map((s) => `  ${`${s.value}${s.suffix}`.padEnd(8)} ${s.label}`),
      };
    case "contact":
      return {
        lines: [
          `  email     ${PROFILE.email}`,
          `  linkedin  ${PROFILE.linkedin}`,
          `  github    ${PROFILE.github}`,
          `  calendly  ${PROFILE.calendly}`,
          `  location  ${PROFILE.location}`,
        ],
      };
    case "resume":
    case "cv":
      if (typeof window !== "undefined") window.open(PROFILE.cvPath, "_blank");
      return { lines: ["Opening CV… (also available via the Download CV button)"] };
    case "clear":
      return "clear";
    case "sudo":
    case "sudo hire":
      return { lines: ["Permission granted. Let's talk → " + PROFILE.email] };
    case "whoami":
      return { lines: [PROFILE.name + " — " + PROFILE.title + ", " + PROFILE.location] };
    default:
      return {
        lines: [`command not found: ${cmd}`, 'Type "help" for available commands.'],
      };
  }
}
