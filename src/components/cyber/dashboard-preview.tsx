import { Activity, AlertTriangle, PieChart as PieIcon, Radar, ScanLine } from "lucide-react";
import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  DemoNote,
  Meter,
  Panel,
  PanelHeader,
  RiskBadge,
  ScoreRing,
} from "@/components/cyber/primitives";
import {
  activityTrend,
  alerts,
  recentScans,
  riskDistribution,
  securityScore,
  threatLevels,
} from "@/lib/mock-data";

const riskColors = [
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-2)",
  "var(--chart-5)",
];

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  fontSize: "12px",
  color: "var(--popover-foreground)",
} as const;

export function DashboardGrid() {
  return (
    <div className="space-y-6">
      <DemoNote>
        Demo dashboard — every value below is mock data for interface demonstration.
      </DemoNote>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel>
          <PanelHeader title="Security score" hint="Rolling 7-day posture" icon={Radar} />
          <div className="flex items-center gap-5">
            <ScoreRing score={securityScore} size={132} />
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground text-xs">Change this week</p>
                <p className="font-mono text-safe">+4 pts</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs">Open findings</p>
                <p className="font-mono">7</p>
              </div>
              <RiskBadge risk="warn">2 need action</RiskBadge>
            </div>
          </div>
        </Panel>

        <Panel className="lg:col-span-2">
          <PanelHeader
            title="Security activity"
            hint="Scans run vs. items flagged"
            icon={Activity}
          />
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityTrend} margin={{ left: -22, right: 6, top: 6 }}>
                <defs>
                  <linearGradient id="scanFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="blockFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-5)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="var(--chart-5)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="scanned"
                  stroke="var(--chart-1)"
                  fill="url(#scanFill)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="blocked"
                  stroke="var(--chart-5)"
                  fill="url(#blockFill)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <PanelHeader
            title="Recent alerts"
            hint="Simulated detection feed"
            icon={AlertTriangle}
          />
          <ul className="divide-y divide-border/70">
            {alerts.map((a) => (
              <li
                key={a.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{a.title}</p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {a.id} · {a.source}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <RiskBadge risk={a.severity}>
                    {a.severity === "safe"
                      ? "Info"
                      : a.severity === "warn"
                        ? "Medium"
                        : "Critical"}
                  </RiskBadge>
                  <span className="w-16 shrink-0 text-right font-mono text-[11px] text-muted-foreground">
                    {a.time}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <PanelHeader
            title="Risk distribution"
            hint="Findings by severity"
            icon={PieIcon}
          />
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={72}
                  paddingAngle={3}
                  stroke="none"
                >
                  {riskDistribution.map((entry, i) => (
                    <Cell key={entry.name} fill={riskColors[i % riskColors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 grid grid-cols-2 gap-2 text-xs">
            {riskDistribution.map((r, i) => (
              <li key={r.name} className="flex items-center gap-2 text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{ background: riskColors[i % riskColors.length] }}
                />
                {r.name} · {r.value}%
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <PanelHeader title="Threat levels" hint="By attack surface" icon={Radar} />
          <ul className="space-y-4">
            {threatLevels.map((t) => (
              <li key={t.region}>
                <div className="flex items-center justify-between text-sm">
                  <span>{t.region}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {t.level} · {t.trend}
                  </span>
                </div>
                <div className="mt-2">
                  <Meter
                    value={t.level}
                    risk={t.level > 65 ? "critical" : t.level > 45 ? "warn" : "safe"}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <PanelHeader title="Recent scans" hint="Last 24 hours" icon={ScanLine} />
          <ul className="divide-y divide-border/70">
            {recentScans.map((s) => (
              <li key={s.target} className="py-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate font-mono text-xs text-primary">{s.target}</p>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {s.time}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-muted-foreground">
                    {s.type} — {s.result}
                  </p>
                  <RiskBadge risk={s.risk}>
                    {s.risk === "safe" ? "Clean" : s.risk === "warn" ? "Review" : "Risk"}
                  </RiskBadge>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
