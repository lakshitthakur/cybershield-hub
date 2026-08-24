import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/cyber/primitives";
import { DashboardGrid } from "@/components/cyber/dashboard-preview";

const title = "Dashboard — CyberShield Security Operations View";
const description =
  "A SOC-style dashboard with security score, alerts, threat levels, activity trends, risk distribution and recent scans.";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <PageShell
      eyebrow="Operations"
      title="Security dashboard"
      description="Your consolidated view of posture, detections and recent activity across every CyberShield module."
      action={
        <Button variant="subtle">
          <Download />
          Export report
        </Button>
      }
    >
      <DashboardGrid />
    </PageShell>
  );
}
