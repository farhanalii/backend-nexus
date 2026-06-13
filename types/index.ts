export interface TechNode {
  name: string;
  ring: 1 | 2 | 3;
  angle: number;
  years: string;
  useCase: string;
  color: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  endpoints: string[];
  metrics: ProjectMetric[];
  challenge: string;
  improvement: { before: string; after: string };
  accent: string;
  /** Optional public repository — rendered as a "View source" link when set. */
  github?: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  company: string;
  summary: string;
  achievements: string[];
  technologies: string[];
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company?: string;
  location: string;
}

export interface PlaygroundScene {
  id: string;
  label: string;
  title: string;
  description: string;
}

export interface TerminalLine {
  type: "input" | "output" | "system";
  text: string;
}
