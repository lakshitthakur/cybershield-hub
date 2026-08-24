import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { Risk } from "@/lib/mock-data";

export function PageShell({
  eyebrow,
  title,
  description,
  children,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="animate-rise flex flex-col gap-5 border-b border-border/70 pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div className="mt-8 space-y-8">{children}</div>
    </main>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
      {children}
    </span>
  );
}

export function Panel({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("glass-panel rounded-2xl p-5 sm:p-6", className)}>
      {children}
    </section>
  );
}

export function PanelHeader({
  title,
  hint,
  icon: Icon,
  right,
}: {
  title: string;
  hint?: string;
  icon?: LucideIcon;
  right?: ReactNode;
}) {
  return (
    <div className="mb-5 flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        {Icon ? (
          <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 text-primary">
            <Icon className="size-4" />
          </span>
        ) : null}
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
        </div>
      </div>
      {right}
    </div>
  );
}

const riskStyles: Record<Risk, string> = {
  safe: "border-safe/30 bg-safe/12 text-safe",
  warn: "border-warn/30 bg-warn/12 text-warn",
  critical: "border-critical/35 bg-critical/12 text-critical",
};

export function RiskBadge({ risk, children }: { risk: Risk; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
        riskStyles[risk],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

export function Meter({ value, risk = "safe" }: { value: number; risk?: Risk }) {
  const bar =
    risk === "critical" ? "bg-critical" : risk === "warn" ? "bg-warn" : "bg-primary";
  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("h-full rounded-full transition-[width] duration-700", bar)}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export function DemoNote({ children }: { children?: ReactNode }) {
  return (
    <p className="rounded-xl border border-border/70 bg-surface/50 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
      {children ?? "Demo data — illustrative only, not a real security assessment."}
    </p>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string;
  hint?: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="glass-panel rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        {Icon ? <Icon className="size-4 text-primary" /> : null}
      </div>
      <p className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function ScoreRing({ score, size = 168 }: { score: number; size?: number }) {
  const radius = size / 2 - 12;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={10}
          className="stroke-surface-2"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="stroke-primary transition-[stroke-dashoffset] duration-1000"
        />
      </svg>
      <div className="absolute text-center">
        <p className="font-display text-4xl font-semibold">{score}</p>
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          / 100
        </p>
      </div>
    </div>
  );
}
