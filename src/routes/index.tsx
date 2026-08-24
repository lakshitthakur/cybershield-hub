import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Bot,
  FlaskConical,
  GraduationCap,
  MailWarning,
  ScanLine,
  ShieldCheck,
  Radar,
  Globe,
  CheckCircle2,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DemoNote,
  Eyebrow,
  Panel,
  PanelHeader,
  RiskBadge,
  ScoreRing,
  StatCard,
  Meter,
} from "@/components/cyber/primitives";
import { SecurityScoreSection } from "@/components/cyber/security-score";
import { DashboardGrid } from "@/components/cyber/dashboard-preview";
import { alerts, intelligenceStats, threatLevels } from "@/lib/mock-data";

const title = "CyberShield — Your Personal Cybersecurity Command Centre";
const description =
  "Detect threats, understand risks and strengthen your digital security with a SOC-style personal security command centre.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: ScanLine,
    to: "/scanner",
    title: "Security Scanner",
    body: "Inspect domains, URLs and transport security headers, then read a plain-English posture summary.",
  },
  {
    icon: Radar,
    to: "/threat-monitor",
    title: "Threat Monitor",
    body: "A live-style feed of detections across identity, email, browsing and device surfaces.",
  },
  {
    icon: MailWarning,
    to: "/phishing-check",
    title: "Phishing Detection",
    body: "Paste a suspicious link or message and walk through the signals that make it risky.",
  },
  {
    icon: GraduationCap,
    to: "/learn",
    title: "Cybersecurity Learning",
    body: "Short, structured modules from phishing basics to incident response fundamentals.",
  },
  {
    icon: Bot,
    to: "/cyberai",
    title: "CyberAI Assistant",
    body: "Ask security questions in natural language and get guided, jargon-free explanations.",
  },
  {
    icon: FlaskConical,
    to: "/cyber-lab",
    title: "Cyber Lab",
    body: "Hands-on simulations and drills that build real instincts in a safe sandbox.",
  },
];

const statIcons = [Radar, Globe, CheckCircle2, Users];

function Index() {
  return (
    <main>
      <section className="hero-glow relative overflow-hidden border-b border-border/70">
        <div className="grid-backdrop pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="animate-rise">
            <Eyebrow>Personal SOC · demo build</Eyebrow>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
              <span className="text-gradient">
                Your Personal Cybersecurity Command Centre
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Detect threats. Understand risks. Strengthen your digital security.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="cyber" size="lg" asChild>
                <Link to="/scanner">
                  Check My Security
                  <ArrowRight />
                </Link>
              </Button>
              <Button variant="subtle" size="lg" asChild>
                <Link to="/cyber-lab">Explore Cyber Lab</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <RiskBadge risk="safe">No agent install</RiskBadge>
              <RiskBadge risk="safe">Privacy-first design</RiskBadge>
              <RiskBadge risk="warn">Mock data in this build</RiskBadge>
            </div>
          </div>

          <HeroPreview />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <Eyebrow>Capabilities</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            One console for your whole security posture
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Six focused modules, one consistent design language — built so security work
            feels legible rather than intimidating.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Link
              key={f.to}
              to={f.to}
              className="glass-panel group flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35"
            >
              <span className="grid size-10 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                <f.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {f.body}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                Open module
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <Eyebrow>Security Intelligence</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                Signals from across the platform
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              Example figures shown for layout purposes. These are mock values and do not
              represent real platform telemetry.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {intelligenceStats.map((s, i) => (
              <StatCard
                key={s.label}
                label={s.label}
                value={s.value}
                hint="Illustrative demo figure"
                icon={statIcons[i]}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <Eyebrow>Security score</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Know exactly where you stand
          </h2>
        </div>
        <div className="mt-8">
          <SecurityScoreSection />
        </div>
      </section>

      <section className="border-t border-border/70 bg-surface/20">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <Eyebrow>Dashboard preview</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                A SOC-style view of your day
              </h2>
            </div>
            <Button variant="outlineCyber" asChild>
              <Link to="/dashboard">
                Open full dashboard
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-8">
            <DashboardGrid />
          </div>
        </div>
      </section>
    </main>
  );
}

function HeroPreview() {
  return (
    <div className="animate-rise relative">
      <div className="glass-panel glow-ring rounded-3xl p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-primary" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              live console · demo
            </span>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-safe">
            <span className="size-1.5 rounded-full bg-safe" /> monitoring
          </span>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-[auto_1fr]">
          <div className="grid place-items-center rounded-2xl border border-border/70 bg-surface/50 p-4">
            <ScoreRing score={86} size={140} />
          </div>
          <div className="space-y-3">
            {threatLevels.slice(0, 4).map((t) => (
              <div key={t.region}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{t.region}</span>
                  <span className="font-mono">{t.level}</span>
                </div>
                <div className="mt-1.5">
                  <Meter
                    value={t.level}
                    risk={t.level > 65 ? "critical" : t.level > 45 ? "warn" : "safe"}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <Panel className="mt-4 !rounded-2xl !p-4">
          <PanelHeader title="Latest detections" hint="Mock feed" icon={Activity} />
          <ul className="space-y-2.5">
            {alerts.slice(0, 3).map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3">
                <span className="truncate text-xs">{a.title}</span>
                <RiskBadge risk={a.severity}>{a.time}</RiskBadge>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="mt-4">
          <DemoNote>Preview built with demo data.</DemoNote>
        </div>
      </div>
    </div>
  );
}
