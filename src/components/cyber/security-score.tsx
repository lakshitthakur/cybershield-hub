import { ArrowUpRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DemoNote,
  Meter,
  Panel,
  RiskBadge,
  ScoreRing,
} from "@/components/cyber/primitives";
import { recommendations, scoreCategories, securityScore } from "@/lib/mock-data";

export function SecurityScoreSection() {
  return (
    <Panel className="overflow-hidden">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-border/70 bg-surface/50 p-6 text-center">
          <ScoreRing score={securityScore} />
          <div>
            <h2 className="text-lg font-semibold">Security Score</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Aggregated from six posture categories
            </p>
          </div>
          <RiskBadge risk="warn">Room to improve</RiskBadge>
        </div>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {scoreCategories.map((c) => (
              <div
                key={c.name}
                className="rounded-xl border border-border/70 bg-surface/40 p-4 transition-colors hover:border-primary/30"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{c.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {c.value}
                  </span>
                </div>
                <div className="mt-3">
                  <Meter value={c.value} risk={c.risk} />
                </div>
                <div className="mt-3">
                  <RiskBadge risk={c.risk}>{c.label}</RiskBadge>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" />
                <h3 className="text-sm font-semibold">Improve your score</h3>
              </div>
              <Button variant="outlineCyber" size="sm">
                View all actions
                <ArrowUpRight />
              </Button>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {recommendations.map((r) => (
                <li
                  key={r.title}
                  className="rounded-xl border border-border/70 bg-surface/60 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium">{r.title}</p>
                    <span className="shrink-0 rounded-full border border-safe/30 bg-safe/10 px-2 py-0.5 font-mono text-[10px] text-safe">
                      {r.impact}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {r.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <DemoNote />
        </div>
      </div>
    </Panel>
  );
}
