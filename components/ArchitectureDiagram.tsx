"use client";

import { motion } from "framer-motion";
import { Flow, Label, Node } from "@/components/diagrams/primitives";

/**
 * Animated production topology: client → edge → balanced API replicas →
 * queue + workers → Postgres/Redis, with observability (Prometheus/Grafana)
 * and a CI/CD lane feeding deployments.
 */
export default function ArchitectureDiagram() {
  return (
    <motion.svg
      viewBox="0 0 860 545"
      role="img"
      aria-label="Production architecture: requests flow from clients through Nginx to FastAPI, Odoo and Flask containers, then to PostgreSQL, Redis and a worker queue; Prometheus scrapes metrics into Grafana dashboards; CI/CD deploys containers into the cluster"
      className="w-full"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9 }}
    >
      {/* clients → edge */}
      <Flow d="M 110 75 L 215 75" color="#22d3ee" />
      {/* edge → replicas */}
      <Flow d="M 345 75 C 400 75 400 45 450 45" color="#60a5fa" delay={0.4} />
      <Flow d="M 345 75 L 450 105" color="#60a5fa" delay={0.9} />
      <Flow d="M 345 75 C 400 75 400 165 450 165" color="#60a5fa" delay={1.4} />
      {/* replicas → postgres */}
      <Flow d="M 590 105 C 650 105 650 90 700 90" color="#a78bfa" delay={0.6} />
      {/* replicas → redis */}
      <Flow d="M 590 165 C 650 165 650 185 700 185" color="#f87171" delay={1.1} />
      {/* replicas → queue → workers */}
      <Flow d="M 520 195 L 520 265" color="#34d399" delay={0.2} />
      <Flow d="M 590 295 L 700 295" color="#34d399" delay={1.6} />
      {/* observability: scrape replicas → prometheus → grafana */}
      <Flow d="M 455 190 C 400 250 330 310 305 360" color="#fb923c" delay={0.8} duration={4} />
      <Flow d="M 380 390 L 450 390" color="#fde047" delay={1.9} duration={4} />
      {/* CI/CD lane */}
      <Flow d="M 190 488 L 330 488" color="#fbbf24" delay={0.3} />
      <Flow d="M 460 488 L 560 488" color="#fbbf24" delay={1.2} />
      <Flow d="M 660 478 C 700 430 660 280 600 232" color="#fbbf24" delay={2} />

      <Node x={20} y={48} w={90} h={54} label="Clients" sub="web · mobile" color="#22d3ee" />
      <Node x={215} y={48} w={130} h={54} label="Nginx" sub="TLS · rate limit · LB" color="#60a5fa" />

      <Node x={450} y={22} w={140} h={46} label="FastAPI" sub="container" color="#818cf8" />
      <Node x={450} y={82} w={140} h={46} label="Odoo" sub="container" color="#818cf8" />
      <Node x={450} y={142} w={140} h={46} label="Flask" sub="container" color="#818cf8" />

      <Node x={700} y={62} w={140} h={54} label="PostgreSQL" sub="primary + replica" color="#a78bfa" />
      <Node x={700} y={158} w={140} h={54} label="Redis" sub="cache · sessions" color="#f87171" />

      <Node x={450} y={265} w={140} h={54} label="Queue" sub="events · jobs" color="#34d399" />
      <Node x={700} y={268} w={140} h={54} label="Workers" sub="async consumers" color="#34d399" />

      <Node x={170} y={363} w={140} h={54} label="Prometheus" sub="scrape /metrics" color="#fb923c" />
      <Node x={450} y={363} w={140} h={54} label="Grafana" sub="dashboards · alerts" color="#fde047" />

      <Node x={60} y={461} w={130} h={54} label="git push" sub="trigger" color="#fbbf24" />
      <Node x={330} y={461} w={130} h={54} label="CI Pipeline" sub="test · scan · build" color="#fbbf24" />
      <Node x={560} y={461} w={130} h={54} label="Deploy" sub="rolling · zero-downtime" color="#fbbf24" />

      <Label x={20} y={28} text="REQUEST PATH" />
      <Label x={20} y={345} text="OBSERVABILITY" />
      <Label x={20} y={443} text="DELIVERY PIPELINE" />
    </motion.svg>
  );
}
