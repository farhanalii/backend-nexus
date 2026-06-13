import type {
  Project,
  Stat,
  TechNode,
  Testimonial,
  TimelineEntry,
  PlaygroundScene,
} from "@/types";

export const PROFILE = {
  name: "Muhammad Farhan",
  title: "Senior Backend Engineer",
  location: "Manchester, United Kingdom",
  availability: "Available for UK Opportunities",
  email: "farhan.ali.se@gmail.com",
  linkedin: "https://linkedin.com/in/farhanalise",
  github: "https://github.com/farhanalii",
  calendly: "https://calendly.com/farhan-ali-se",
  cvPath: "/Muhammad-Farhan-CV.pdf",
  summary:
    "7+ years building high-performance Python systems, RESTful APIs and microservices across fintech, healthcare and enterprise SaaS. AWS Certified Solutions Architect & Odoo 19 Certified — currently modernising legacy .NET infrastructure at Tier1, Manchester, with a focus on observability, TDD and Agentic AI.",
};

export const NAV_LINKS = [
  { label: "Craft", href: "#craft" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Playground", href: "#playground" },
  { label: "Terminal", href: "#terminal" },
  { label: "Contact", href: "#contact" },
];

export const HERO_SNIPPETS = [
  `async def health() -> dict:\n    return {"status": "ok"}`,
  `@app.post("/v1/ingest")\nasync def ingest(e: Event):\n    await queue.publish(e)`,
  `CREATE INDEX CONCURRENTLY\n  idx_events_tenant\n  ON events (tenant_id);`,
  `services:\n  api:\n    image: api:1.4.2\n    replicas: 3`,
];

export const TECH_NODES: TechNode[] = [
  { name: "FastAPI", ring: 1, angle: 0, years: "5 yrs", useCase: "High-throughput async APIs, data pipelines and microservices.", color: "#22d3ee" },
  { name: "PostgreSQL", ring: 1, angle: 90, years: "7+ yrs", useCase: "Schema design, query tuning, partitioning and zero-downtime migrations.", color: "#60a5fa" },
  { name: "Docker", ring: 1, angle: 180, years: "6 yrs", useCase: "Reproducible environments, multi-stage builds, lean production images.", color: "#38bdf8" },
  { name: "AWS", ring: 1, angle: 270, years: "5 yrs", useCase: "EC2, RDS, S3 and VPC architecture for resilient cloud deployments.", color: "#fbbf24" },
  { name: "Flask", ring: 2, angle: 0, years: "7 yrs", useCase: "Secure REST APIs with JWT auth powering mobile and web clients.", color: "#a78bfa" },
  { name: "Kubernetes", ring: 2, angle: 60, years: "3 yrs", useCase: "Container orchestration: rolling deploys, autoscaling, self-healing services.", color: "#818cf8" },
  { name: "Redis", ring: 2, angle: 120, years: "5 yrs", useCase: "Caching, rate limiting, session stores and pub/sub messaging.", color: "#f87171" },
  { name: "Nginx", ring: 2, angle: 180, years: "6 yrs", useCase: "Reverse proxying, TLS termination, load balancing and zero-downtime reloads.", color: "#4ade80" },
  { name: "GitHub Actions", ring: 2, angle: 240, years: "5 yrs", useCase: "Multi-cloud CI/CD orchestration with automated tests and rollbacks.", color: "#34d399" },
  { name: "Linux", ring: 2, angle: 300, years: "7+ yrs", useCase: "Server hardening, systemd services, networking and performance tuning.", color: "#facc15" },
  { name: "Odoo", ring: 3, angle: 0, years: "6 yrs", useCase: "Custom ERP modules for logistics, manufacturing and HR across 10+ industries.", color: "#c084fc" },
  { name: "Terraform", ring: 3, angle: 45, years: "3 yrs", useCase: "Infrastructure as code across AWS, DigitalOcean and Alibaba Cloud.", color: "#a5b4fc" },
  { name: "Ansible", ring: 3, angle: 90, years: "3 yrs", useCase: "Configuration management and automated server provisioning at fleet scale.", color: "#fb7185" },
  { name: "Jenkins", ring: 3, angle: 135, years: "4 yrs", useCase: "Enterprise CI pipelines: build, test, scan and promote across environments.", color: "#f9a8d4" },
  { name: "Prometheus", ring: 3, angle: 180, years: "3 yrs", useCase: "Metrics scraping, SLO alerting and capacity planning for production services.", color: "#fb923c" },
  { name: "Grafana", ring: 3, angle: 225, years: "3 yrs", useCase: "Dashboards that turn raw metrics into decisions — latency, errors, saturation.", color: "#fde047" },
  { name: "Git", ring: 3, angle: 270, years: "7+ yrs", useCase: "Disciplined history, code review culture and release management.", color: "#5eead4" },
  { name: "Django REST", ring: 3, angle: 315, years: "4 yrs", useCase: "Batteries-included APIs with serializers, permissions and admin tooling.", color: "#86efac" },
];

export const SKILL_MATRIX: { category: string; skills: string[] }[] = [
  { category: "Languages & Frameworks", skills: ["Python", "FastAPI", "Flask", "Django REST", "Odoo"] },
  { category: "Databases & Caching", skills: ["PostgreSQL", "SQLite", "Redis"] },
  { category: "DevOps & Cloud", skills: ["Docker", "Kubernetes", "AWS", "DigitalOcean", "Alibaba Cloud", "Nginx", "Linux"] },
  { category: "Infrastructure as Code", skills: ["Terraform", "Ansible"] },
  { category: "CI/CD & Automation", skills: ["GitHub Actions", "Jenkins"] },
  { category: "Observability", skills: ["Prometheus", "Grafana"] },
  { category: "Data & Analytics", skills: ["Pandas", "NumPy", "Jupyter", "Chart.js"] },
  { category: "AI & LLM Tooling", skills: ["Claude Code", "Gemini AI", "Agentic AI", "Prompt Engineering"] },
  { category: "Security & Practice", skills: ["OWASP", "JWT Auth", "Agile / Scrum", "Technical Leadership"] },
  { category: "Tools", skills: ["Git", "GitHub", "Jira", "Confluence", "VS Code", "PyCharm", "Cursor"] },
];

export const PROJECTS: Project[] = [
  {
    title: "Secure Clinical Data Microservice",
    tagline: "Healthcare-grade API with zero-trust access control",
    description:
      "A FastAPI microservice handling sensitive clinical records with field-level encryption, audit trails and OWASP-aligned hardening, deployed behind Nginx on AWS.",
    stack: ["FastAPI", "PostgreSQL", "Redis", "Docker", "AWS"],
    endpoints: ["POST /v1/records", "GET /v1/records/{id}", "POST /v1/consent", "GET /v1/audit-log"],
    metrics: [
      { label: "p95 latency", value: "38ms" },
      { label: "uptime", value: "99.97%" },
      { label: "audit coverage", value: "100%" },
    ],
    challenge:
      "Guaranteeing auditability and consent enforcement on every read path without degrading latency.",
    improvement: {
      before: "Manual access reviews, 400ms median reads",
      after: "Policy-enforced access, 38ms p95 with Redis-backed authorization cache",
    },
    accent: "#22d3ee",
  },
  {
    title: "Multi-tenant Odoo ERP Platform",
    tagline: "One platform, ten industries, isolated tenants",
    description:
      "Custom Odoo modules and a multi-tenant deployment serving logistics, manufacturing and HR clients — isolated databases, shared upgrade pipeline, automated provisioning.",
    stack: ["Odoo", "Python", "PostgreSQL", "Nginx", "Ansible"],
    endpoints: ["POST /api/tenants", "POST /api/inventory/sync", "GET /api/hr/onboarding", "POST /api/reports/run"],
    metrics: [
      { label: "tenants", value: "25+" },
      { label: "provision time", value: "6 min" },
      { label: "upgrade window", value: "0 downtime" },
    ],
    challenge:
      "Upgrading 25+ tenant databases on different module sets without breaking customizations.",
    improvement: {
      before: "2-day manual upgrades per tenant",
      after: "Scripted fleet upgrades in under an hour with automated rollback",
    },
    accent: "#a78bfa",
  },
  {
    title: "Real-time Data Pipeline System",
    tagline: "Event-driven ingestion at six figures per hour",
    description:
      "A FastAPI ingestion layer feeding an event-driven pipeline on AWS — validated, queued, transformed and persisted with idempotent consumers and dead-letter recovery.",
    stack: ["FastAPI", "Redis", "Docker", "AWS", "Pandas"],
    endpoints: ["POST /v1/events", "GET /v1/streams/{id}", "POST /v1/replay", "GET /v1/health"],
    metrics: [
      { label: "events/hour", value: "100K+" },
      { label: "data loss", value: "0" },
      { label: "replay time", value: "<2 min" },
    ],
    challenge:
      "Absorbing bursty producer traffic without dropping events or blocking the API tier.",
    improvement: {
      before: "Synchronous writes, frequent timeouts under burst load",
      after: "Queue-buffered async pipeline, flat p99 under 10x traffic spikes",
    },
    accent: "#60a5fa",
  },
  {
    title: "Multi-Cloud CI/CD Framework",
    tagline: "One pipeline definition, three clouds",
    description:
      "A reusable GitHub Actions framework orchestrating builds, tests, security scans and deployments across AWS, DigitalOcean and Alibaba Cloud with environment promotion gates.",
    stack: ["GitHub Actions", "Docker", "Kubernetes", "Terraform", "Jenkins"],
    endpoints: ["workflow: build-test-scan", "workflow: deploy-staging", "workflow: promote-prod", "workflow: rollback"],
    metrics: [
      { label: "deploy time", value: "4 min" },
      { label: "rollback", value: "1 click" },
      { label: "pipelines", value: "20+" },
    ],
    challenge:
      "Unifying deployment behaviour across clouds with different registries, networks and auth models.",
    improvement: {
      before: "Hand-rolled per-project scripts, hour-long deploys",
      after: "Shared workflow library, 4-minute deploys with automatic rollback",
    },
    accent: "#34d399",
  },
  {
    title: "Customer Analytics API",
    tagline: "Live business insight from raw operational data",
    description:
      "A Flask analytics service aggregating operational data into real-time dashboards — windowed aggregations in PostgreSQL, cached materializations, Chart.js front end.",
    stack: ["Flask", "PostgreSQL", "Redis", "Chart.js", "Docker"],
    endpoints: ["GET /v1/metrics/revenue", "GET /v1/metrics/cohorts", "GET /v1/funnels/{id}", "POST /v1/segments"],
    metrics: [
      { label: "dashboard load", value: "<300ms" },
      { label: "query speedup", value: "12x" },
      { label: "daily users", value: "500+" },
    ],
    challenge:
      "Serving aggregation-heavy dashboards over millions of rows without warehouse infrastructure.",
    improvement: {
      before: "30s ad-hoc queries against production tables",
      after: "Incrementally refreshed materialized views served in under 300ms",
    },
    accent: "#fbbf24",
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: "Sep 2025 — Present",
    role: "Software Developer",
    company: "Tier1 · Manchester, UK (Hybrid)",
    summary:
      "Architecting Python microservices that replace legacy .NET/CRM systems — inventory, accounting, CRM and HR delivered as one unified enterprise platform.",
    achievements: [
      "Engineered RESTful APIs with token-based auth, RBAC and OWASP-compliant security",
      "Designed PostgreSQL schemas and ETL pipelines — zero data loss migration",
      "Deployed on AWS with Kubernetes orchestration, Terraform + Ansible IaC",
      "Built Prometheus + Grafana observability for real-time monitoring and alerting",
      "TDD with Pytest, structured code reviews and Agentic AI workflow automation",
    ],
    technologies: ["Python", "FastAPI", "Odoo", "PostgreSQL", "Kubernetes", "Terraform", "AWS"],
  },
  {
    period: "Oct 2020 — Sep 2025",
    role: "Senior Software Engineer",
    company: "Dalba Group of Companies · Riyadh, KSA (Remote)",
    summary:
      "Architected Python microservices (Flask/FastAPI) for distributed deployment and led backend delivery across the group's businesses for five years.",
    achievements: [
      "Designed OWASP-guided APIs: token auth, rate limiting and audit logging",
      "Built Odoo ERP modules in Python → +20% operational efficiency",
      "Optimised PostgreSQL schemas → 40% faster query response times",
      "Led CI/CD with Git + Docker → 30% fewer deployment failures",
      "Mentored junior engineers via structured code reviews; set team standards",
    ],
    technologies: ["Python", "Flask", "FastAPI", "Odoo", "PostgreSQL", "Docker", "Jenkins"],
  },
  {
    period: "Nov 2019 — Sep 2020",
    role: "Python Developer",
    company: "Napollo Software Design · Lahore → Remote for New York HQ",
    summary:
      "Delivered Python backends for financial systems, HRMS and EHR products for the New York headquarters.",
    achievements: [
      "Deployed backends for financial, HR and health-record systems → +25% performance",
      "Built CI/CD infrastructure → 30% fewer deployment failures",
      "Developed Odoo modules automating cross-department business logic",
      "Managed AWS, Alibaba Cloud and DigitalOcean deployments — 4.5/5 stakeholder satisfaction",
    ],
    technologies: ["Python", "Flask", "Odoo", "PostgreSQL", "AWS", "Alibaba Cloud"],
  },
  {
    period: "Mar 2018 — Oct 2019",
    role: "Software Developer",
    company: "Axiom World · Lahore, Pakistan",
    summary:
      "Built Python backends for HR, Sales, Inventory and Education systems — where reliable software became a craft of details.",
    achievements: [
      "Designed scalable, reusable architectures that reduced technical debt",
      "Shipped AWS + DigitalOcean deployments with better performance and cost-efficiency",
      "Earned trust to own production systems end to end",
    ],
    technologies: ["Python", "PostgreSQL", "AWS", "DigitalOcean", "Git"],
  },
];

export const STATS: Stat[] = [
  { value: 7, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "APIs Delivered" },
  { value: 20, suffix: "+", label: "Production Deployments" },
  { value: 100, suffix: "K+", label: "Requests Processed Hourly" },
  { value: 10, suffix: "+", label: "Enterprise Projects" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Farhan worked with us for five years, fully remote, and never once felt far away. He took ownership of our ERP and APIs end to end — query times dropped, deployments stopped failing, and the systems he built still run the business today.",
    name: "Fakhraddin Ali Saad",
    role: "Information Technology Manager",
    company: "Dalba Group of Companies",
    location: "Riyadh, KSA",
  },
  {
    quote:
      "We handed Farhan financial systems, HR and health-record backends — the kind of work where mistakes are expensive. He delivered every milestone on time and our stakeholders rated the engagement among the best we've had.",
    name: "AJ",
    role: "CEO",
    company: "Napollo Software Design",
    location: "New York, United States",
  },
  {
    quote:
      "I watched Farhan grow from a developer into an engineer other people learn from. He designs for the long term — the architectures he left behind reduced our technical debt instead of adding to it.",
    name: "Sufiyan Elahi",
    role: "CTO",
    company: "Axiom World",
    location: "Lahore, Pakistan",
  },
  {
    quote:
      "Working with Farhan raises the bar for everyone around him. His code reviews are masterclasses, his APIs are clean and predictable, and he communicates like someone who has shipped real systems under pressure.",
    name: "Muhammad Farooq Rajput",
    role: "Team Lead",
    company: "Gravitai",
    location: "London, UK",
  },
];

export const CERTIFICATIONS: { name: string; issuer: string; year: number }[] = [
  { name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", year: 2026 },
  { name: "Odoo 19 Functional Certification", issuer: "Odoo S.A.", year: 2026 },
  { name: "Career Essentials in GitHub Professional Certificate", issuer: "GitHub", year: 2024 },
  { name: "Docker Foundations Professional Certificate", issuer: "Docker", year: 2024 },
  { name: "Data Analysis with Python", issuer: "IBM", year: 2023 },
  { name: "Working with Version Control", issuer: "University of Leeds", year: 2023 },
  { name: "Agile Project Management", issuer: "Google", year: 2022 },
];

export const EDUCATION = {
  degree: "BSc (Hons) Software Engineering",
  institution: "Virtual University of Pakistan",
  year: 2019,
};

export const PLAYGROUND_SCENES: PlaygroundScene[] = [
  {
    id: "request",
    label: "Request Flow",
    title: "Anatomy of a request",
    description:
      "Every request passes TLS termination, rate limiting and auth before touching business logic — fast paths cached, slow paths queued.",
  },
  {
    id: "loadbalancing",
    label: "Load Balancing",
    title: "Traffic, distributed",
    description:
      "Nginx spreads traffic across healthy replicas with health-check eviction, so a failing instance never sees user traffic.",
  },
  {
    id: "database",
    label: "Database Layer",
    title: "Reads scale out, writes stay safe",
    description:
      "A primary handles writes with synchronous WAL shipping; replicas absorb read traffic behind a pooled connection layer.",
  },
  {
    id: "events",
    label: "Event-Driven",
    title: "Bursts absorbed, nothing lost",
    description:
      "Producers publish and move on; idempotent consumers process at their own pace. Poison messages land in a dead-letter queue and replay after a fix — failures recover instead of cascade.",
  },
  {
    id: "auth",
    label: "Auth & Security",
    title: "Zero trust at the edge",
    description:
      "Credentials exchange for short-lived JWTs; every request is verified, rate-limited and validated against OWASP rules before business logic runs. Bad tokens bounce at the gate.",
  },
  {
    id: "observability",
    label: "Observability",
    title: "If it isn't measured, it isn't finished",
    description:
      "Prometheus scrapes every service; Grafana turns latency, errors and saturation into dashboards; alert rules page on-call before users notice.",
  },
  {
    id: "kubernetes",
    label: "Kubernetes",
    title: "Desired state, enforced",
    description:
      "A Service load-balances across pod replicas; the HPA scales on load, and crashed pods are replaced automatically. The cluster converges on what was declared.",
  },
  {
    id: "caching",
    label: "Caching",
    title: "The fastest query is no query",
    description:
      "Redis absorbs hot reads with TTL + event-driven invalidation — cache hits return in microseconds, misses fall through gracefully.",
  },
  {
    id: "containers",
    label: "Containers",
    title: "Immutable, reproducible, disposable",
    description:
      "Multi-stage Docker builds produce lean images; orchestration restarts, scales and rolls back without human intervention.",
  },
  {
    id: "cloud",
    label: "Cloud Infra",
    title: "Infrastructure as code",
    description:
      "VPCs, subnets, security groups and managed services declared in Terraform — reviewed, versioned and reproducible in any region.",
  },
];

export const TERMINAL_WELCOME = [
  "  __            _                 ",
  " / _| __ _ _ __| |__   __ _ _ __  ",
  "| |_ / _` | '__| '_ \\ / _` | '_ \\ ",
  "|  _| (_| | |  | | | | (_| | | | |",
  "|_|  \\__,_|_|  |_| |_|\\__,_|_| |_|",
  "",
  "farhan@backend-nexus ~ portfolio v2.1.0 · Manchester, UK",
  'Type "help" to see available commands.',
];
