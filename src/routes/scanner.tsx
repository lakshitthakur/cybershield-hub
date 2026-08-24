import { createFileRoute } from "@tanstack/react-router";
import { Globe, Lock, ScanLine, ServerCog, ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DemoNote,
  Meter,
  Panel,
  PanelHeader,
  RiskBadge,
  StatCard,
} from "@/components/cyber/primitives";
import { PageShell } from "@/components/cyber/primitives";
import { recentScans } from "@/lib/mock-data";
import type { Risk } from "@/lib/mock-data";

const title = "Security Scanner — CyberShield";
const description =
  "Run posture checks on domains, URLs and security headers, and review findings in a clear, prioritised report.";

export const Route = createFileRoute("/scanner")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ScannerPage,
});

const checks: { name: string; detail: string; value: number; risk: Risk }[] = [
  {
    name: "Transport security (TLS)",
    detail: "TLS 1.3, valid certificate, 74 days to expiry",
    value: 94,
    risk: "safe",
  },
  {
    name: "Security headers",
    detail: "Missing Content-Security-Policy and HSTS",
    value: 42,
    risk: "critical",
  },
  {
    name: "Email authentication",
    detail: "SPF and DKIM present, DMARC set to quarantine",
    value: 78,
    risk: "warn",
  },
  {
    name: "Exposed services",
    detail: "No unexpected administrative ports responded",
    value: 90,
    risk: "safe",
  },
  {
    name: "Dependency freshness",
    detail: "Two client libraries behind current release",
    value: 66,
    risk: "warn",
  },
  {
    name: "Cookie & privacy flags",
    detail: "Secure and SameSite set on all session cookies",
    value: 88,
    risk: "safe",
  },
];

function ScannerPage() {
  return (
    <PageShell
      eyebrow="Module 01"
      title="Security Scanner"
      description="Point the scanner at a domain or URL to review transport security, headers, email authentication and exposure findings in one prioritised report."
    >
      <Panel>
        <PanelHeader
          title="Run a scan"
          hint="Interface demonstration — no live scan is performed in this build"
          icon={ScanLine}
        />
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="sr-only" htmlFor="scan-target">
            Domain or URL
          </label>
          <Input
            id="scan-target"
            placeholder="example.com or https://example.com/login"
            className="h-11 bg-surface/60 font-mono text-sm"
          />
          <Button variant="cyber" size="lg" type="submit">
            <ScanLine />
            Start scan
          </Button>
        </form>
        <div className="mt-4">
          <DemoNote />
        </div>
      </Panel>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Checks run" value="24" hint="Across 6 categories" icon={ServerCog} />
        <StatCard label="Findings" value="7" hint="2 high priority" icon={ShieldAlert} />
        <StatCard label="Grade" value="B+" hint="Weighted posture score" icon={Lock} />
        <StatCard label="Targets" value="3" hint="Domains monitored" icon={Globe} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Panel>
          <PanelHeader title="Latest report" hint="Sample findings" icon={ShieldAlert} />
          <ul className="space-y-5">
            {checks.map((c) => (
              <li key={c.name}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-medium">{c.name}</span>
                  <RiskBadge risk={c.risk}>
                    {c.risk === "safe" ? "Pass" : c.risk === "warn" ? "Warning" : "Fail"}
                  </RiskBadge>
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">{c.detail}</p>
                <div className="mt-2.5">
                  <Meter value={c.value} risk={c.risk} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <PanelHeader title="Scan history" hint="Most recent targets" icon={Globe} />
          <ul className="divide-y divide-border/70">
            {recentScans.map((s) => (
              <li key={s.target} className="py-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="truncate font-mono text-xs text-primary">
                    {s.target}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {s.time}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground">{s.result}</span>
                  <RiskBadge risk={s.risk}>{s.type}</RiskBadge>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </PageShell>
  );
}
