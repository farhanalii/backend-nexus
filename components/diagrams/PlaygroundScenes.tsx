import { Flow, Label, Node } from "@/components/diagrams/primitives";

/** One animated SVG scene per playground topic, all on a 640×300 canvas. */

function RequestFlowScene() {
  return (
    <>
      <Flow d="M 95 150 L 165 150" color="#22d3ee" />
      <Flow d="M 285 150 L 345 150" color="#60a5fa" delay={0.5} />
      <Flow d="M 465 150 L 525 150" color="#a78bfa" delay={1} />
      <Flow d="M 405 120 C 405 70 330 60 280 60" color="#34d399" delay={1.5} />
      <Node x={15} y={123} w={80} h={54} label="Client" color="#22d3ee" />
      <Node x={165} y={123} w={120} h={54} label="Gateway" sub="TLS · auth · limits" color="#60a5fa" />
      <Node x={345} y={123} w={120} h={54} label="Service" sub="validate · execute" color="#818cf8" />
      <Node x={525} y={123} w={100} h={54} label="Data" sub="commit" color="#a78bfa" />
      <Node x={160} y={33} w={120} h={48} label="202 / 200" sub="response path" color="#34d399" />
      <Label x={15} y={230} text="EDGE CHECKS FIRST · BUSINESS LOGIC LAST · EVERY HOP OBSERVABLE" />
    </>
  );
}

function LoadBalancingScene() {
  return (
    <>
      <Flow d="M 110 150 L 200 150" color="#22d3ee" />
      <Flow d="M 320 150 C 380 150 380 60 430 60" color="#60a5fa" delay={0.3} />
      <Flow d="M 320 150 L 430 150" color="#60a5fa" delay={0.9} />
      <Flow d="M 320 150 C 380 150 380 240 430 240" color="#f87171" delay={1.5} duration={5} />
      <Node x={20} y={123} w={90} h={54} label="Traffic" color="#22d3ee" />
      <Node x={200} y={123} w={120} h={54} label="Nginx LB" sub="least-conn" color="#60a5fa" />
      <Node x={430} y={33} w={130} h={48} label="api-1" sub="healthy" color="#34d399" />
      <Node x={430} y={126} w={130} h={48} label="api-2" sub="healthy" color="#34d399" />
      <Node x={430} y={216} w={130} h={48} label="api-3" sub="failing → evicted" color="#f87171" dim />
      <Label x={15} y={290} text="HEALTH CHECKS EVICT BAD REPLICAS BEFORE USERS NOTICE" />
    </>
  );
}

function DatabaseScene() {
  return (
    <>
      <Flow d="M 140 110 L 240 80" color="#a78bfa" />
      <Flow d="M 140 170 L 240 200" color="#22d3ee" delay={0.6} />
      <Flow d="M 380 80 C 440 80 440 60 480 60" color="#fbbf24" delay={1} />
      <Flow d="M 380 200 L 480 200" color="#22d3ee" delay={1.4} />
      <Flow d="M 540 90 L 540 170" color="#fbbf24" delay={1.8} />
      <Node x={20} y={113} w={120} h={54} label="App tier" sub="pooled conns" color="#818cf8" />
      <Node x={240} y={53} w={140} h={54} label="Writes" sub="transactions" color="#a78bfa" />
      <Node x={240} y={173} w={140} h={54} label="Reads" sub="queries · reports" color="#22d3ee" />
      <Node x={480} y={36} w={140} h={54} label="Primary" sub="WAL shipping ↓" color="#fbbf24" />
      <Node x={480} y={173} w={140} h={54} label="Replicas" sub="read scale-out" color="#22d3ee" />
      <Label x={15} y={285} text="WRITES STAY SAFE · READS SCALE OUT · FAILOVER PROMOTES A REPLICA" />
    </>
  );
}

function EventsScene() {
  return (
    <>
      <Flow d="M 125 90 C 165 90 175 120 205 138" color="#22d3ee" />
      <Flow d="M 125 210 C 165 210 175 180 205 162" color="#22d3ee" delay={0.6} />
      <Flow d="M 320 150 L 385 150" color="#34d399" delay={1} />
      <Flow d="M 500 130 C 515 115 515 92 528 78" color="#34d399" delay={1.5} />
      <Flow d="M 442 177 L 442 215" color="#f87171" delay={2} duration={4.5} />
      <Flow d="M 385 243 C 300 243 285 180 318 162" color="#fbbf24" delay={2.6} duration={4.5} />
      <Node x={20} y={63} w={105} h={54} label="API ×n" sub="producers" color="#22d3ee" />
      <Node x={20} y={183} w={105} h={54} label="Webhooks" sub="producers" color="#22d3ee" />
      <Node x={205} y={123} w={115} h={54} label="Queue" sub="buffered events" color="#34d399" />
      <Node x={385} y={123} w={115} h={54} label="Consumers" sub="idempotent" color="#34d399" />
      <Node x={528} y={43} w={102} h={54} label="Persisted" sub="exactly-once" color="#a78bfa" />
      <Node x={385} y={215} w={115} h={48} label="DLQ" sub="poison → replay" color="#f87171" />
      <Label x={15} y={295} text="PRODUCERS NEVER WAIT · CONSUMERS NEVER DROP · FAILURES REPLAY" />
    </>
  );
}

function AuthScene() {
  return (
    <>
      <Flow d="M 120 90 L 200 90" color="#22d3ee" />
      <Flow d="M 320 90 C 360 90 360 130 320 150 C 280 168 240 160 215 175" color="#fbbf24" delay={0.6} />
      <Flow d="M 215 205 L 320 205" color="#34d399" delay={1.3} />
      <Flow d="M 440 205 L 510 205" color="#34d399" delay={1.9} />
      <Flow d="M 510 110 C 470 95 440 80 410 65" color="#f87171" delay={1} duration={4.5} />
      <Node x={20} y={63} w={100} h={54} label="Login" sub="credentials" color="#22d3ee" />
      <Node x={200} y={63} w={120} h={54} label="Auth service" sub="issue JWT · 15min" color="#fbbf24" />
      <Node x={95} y={178} w={120} h={54} label="Client + JWT" sub="bearer token" color="#34d399" />
      <Node x={320} y={178} w={120} h={54} label="Gateway" sub="verify · rate limit" color="#818cf8" />
      <Node x={510} y={178} w={120} h={54} label="API" sub="OWASP-validated" color="#34d399" />
      <Node x={505} y={83} w={128} h={54} label="401 rejected" sub="expired / forged" color="#f87171" />
      <Node x={310} y={38} w={100} h={44} label="audit log" sub="every denial" color="#fb923c" />
      <Label x={15} y={290} text="SHORT-LIVED TOKENS · EVERY REQUEST VERIFIED · DENIALS AUDITED" />
    </>
  );
}

function ObservabilityScene() {
  return (
    <>
      <Flow d="M 140 80 C 185 80 195 110 230 128" color="#818cf8" />
      <Flow d="M 140 220 C 185 220 195 190 230 172" color="#818cf8" delay={0.5} />
      <Flow d="M 350 150 L 385 150" color="#fb923c" delay={1} />
      <Flow d="M 490 140 C 508 130 505 100 520 85" color="#fde047" delay={1.5} />
      <Flow d="M 490 160 C 508 170 505 200 520 215" color="#f87171" delay={2} duration={4.5} />
      <Node x={20} y={53} w={120} h={54} label="FastAPI ×3" sub="/metrics" color="#818cf8" />
      <Node x={20} y={193} w={120} h={54} label="Workers" sub="/metrics" color="#818cf8" />
      <Node x={230} y={123} w={120} h={54} label="Prometheus" sub="15s scrape" color="#fb923c" />
      <Node x={385} y={123} w={105} h={54} label="Rules" sub="golden signals" color="#fbbf24" />
      <Node x={520} y={43} w={110} h={54} label="Grafana" sub="dashboards" color="#fde047" />
      <Node x={520} y={203} w={110} h={54} label="Alert" sub="pages on-call" color="#f87171" />
      <Label x={15} y={295} text="GOLDEN SIGNALS ON EVERY SERVICE · ALERTS PAGE HUMANS, DASHBOARDS ANSWER WHY" />
    </>
  );
}

function KubernetesScene() {
  return (
    <>
      <rect x={210} y={20} width={420} height={250} rx={14} fill="none" stroke="#6366f1" strokeOpacity={0.3} strokeDasharray="5 5" />
      <Label x={225} y={42} text="CLUSTER · DECLARED IN YAML" />
      <Flow d="M 110 150 L 240 150" color="#22d3ee" />
      <Flow d="M 360 150 C 400 150 400 90 440 80" color="#60a5fa" delay={0.4} />
      <Flow d="M 360 150 L 440 150" color="#60a5fa" delay={0.9} />
      <Flow d="M 360 150 C 400 150 400 210 440 220" color="#60a5fa" delay={1.4} />
      <Flow d="M 360 229 C 400 229 410 225 440 222" color="#a78bfa" delay={2} duration={4} />
      <Node x={20} y={123} w={90} h={54} label="Ingress" color="#22d3ee" />
      <Node x={240} y={123} w={120} h={54} label="Service" sub="load balances" color="#60a5fa" />
      <Node x={440} y={53} w={120} h={48} label="pod api-1" sub="ready" color="#34d399" />
      <Node x={440} y={126} w={120} h={48} label="pod api-2" sub="ready" color="#34d399" />
      <Node x={440} y={196} w={120} h={48} label="pod api-3" sub="crashed → restarting" color="#f87171" dim />
      <Node x={240} y={205} w={120} h={48} label="HPA" sub="scale 3→6" color="#a78bfa" />
      <Label x={15} y={295} text="SELF-HEALING · AUTOSCALING · THE CLUSTER CONVERGES ON DESIRED STATE" />
    </>
  );
}

function CachingScene() {
  return (
    <>
      <Flow d="M 110 150 L 200 150" color="#22d3ee" duration={2} />
      <Flow d="M 320 120 C 360 90 380 80 420 70" color="#34d399" duration={1.6} />
      <Flow d="M 320 180 C 360 210 380 220 420 230" color="#f87171" delay={0.8} duration={4.5} />
      <Flow d="M 560 215 C 620 190 620 110 565 80" color="#fbbf24" delay={2} duration={4.5} />
      <Node x={20} y={123} w={90} h={54} label="Request" color="#22d3ee" />
      <Node x={200} y={123} w={120} h={54} label="Redis" sub="lookup" color="#f87171" />
      <Node x={420} y={43} w={145} h={54} label="HIT · ~0.2ms" sub="92% of reads" color="#34d399" />
      <Node x={420} y={203} w={145} h={54} label="MISS → Postgres" sub="then backfill" color="#fbbf24" />
      <Label x={15} y={290} text="TTL + EVENT-DRIVEN INVALIDATION · STALE DATA IS A BUG" />
    </>
  );
}

function ContainersScene() {
  return (
    <>
      <Flow d="M 140 150 L 215 150" color="#fbbf24" />
      <Flow d="M 335 150 L 410 150" color="#38bdf8" delay={0.7} />
      <Flow d="M 530 120 C 560 100 560 80 540 65" color="#34d399" delay={1.4} />
      <Flow d="M 530 180 C 560 200 560 220 540 235" color="#34d399" delay={1.8} />
      <Node x={20} y={123} w={120} h={54} label="Dockerfile" sub="multi-stage" color="#fbbf24" />
      <Node x={215} y={123} w={120} h={54} label="Image" sub="82MB · scanned" color="#38bdf8" />
      <Node x={410} y={123} w={120} h={54} label="Orchestrator" sub="desired state" color="#818cf8" />
      <Node x={460} y={26} w={150} h={44} label="scale out" sub="replicas: 3 → 6" color="#34d399" />
      <Node x={460} y={230} w={150} h={44} label="self-heal" sub="restart on crash" color="#34d399" />
      <Label x={15} y={290} text="IMMUTABLE ARTIFACTS · IDENTICAL IN DEV, STAGING AND PROD" />
    </>
  );
}

function CloudScene() {
  return (
    <>
      <rect x={170} y={28} width={450} height={244} rx={14} fill="none" stroke="#6366f1" strokeOpacity={0.3} strokeDasharray="5 5" />
      <Label x={185} y={50} text="VPC · TERRAFORM-MANAGED" />
      <Flow d="M 110 150 L 200 150" color="#22d3ee" />
      <Flow d="M 310 150 L 370 110" color="#60a5fa" delay={0.5} />
      <Flow d="M 310 150 L 370 190" color="#60a5fa" delay={0.9} />
      <Flow d="M 490 110 L 530 110" color="#a78bfa" delay={1.3} />
      <Flow d="M 490 190 L 530 190" color="#34d399" delay={1.7} />
      <Node x={20} y={123} w={90} h={54} label="Internet" color="#22d3ee" />
      <Node x={200} y={123} w={110} h={54} label="Public" sub="ALB · bastion" color="#60a5fa" />
      <Node x={370} y={83} w={120} h={48} label="Private" sub="app subnet" color="#818cf8" />
      <Node x={370} y={166} w={120} h={48} label="Private" sub="data subnet" color="#818cf8" />
      <Node x={530} y={86} w={80} h={42} label="EC2" color="#a78bfa" />
      <Node x={530} y={169} w={80} h={42} label="RDS" color="#34d399" />
      <Label x={15} y={295} text="EVERY RESOURCE DECLARED IN CODE · REPRODUCIBLE IN ANY REGION" />
    </>
  );
}

export const SCENE_COMPONENTS: Record<string, () => React.ReactNode> = {
  request: RequestFlowScene,
  loadbalancing: LoadBalancingScene,
  database: DatabaseScene,
  events: EventsScene,
  auth: AuthScene,
  observability: ObservabilityScene,
  kubernetes: KubernetesScene,
  caching: CachingScene,
  containers: ContainersScene,
  cloud: CloudScene,
};
