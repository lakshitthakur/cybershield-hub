import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

export function CyberFooter() {
  return (
    <footer className="border-t border-border/70 bg-surface/40">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
            <ShieldCheck className="size-4" />
          </span>
          <span className="font-display text-sm font-semibold">
            Cyber<span className="text-primary">Shield</span>
          </span>
        </div>
        <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
          Demonstration interface. All scores, alerts and statistics shown are mock data for
          UI purposes and do not reflect a real assessment of any system.
        </p>
        <nav className="flex items-center gap-4 text-xs text-muted-foreground">
          <Link to="/learn" className="transition-colors hover:text-foreground">
            Learn
          </Link>
          <Link to="/cyber-lab" className="transition-colors hover:text-foreground">
            Cyber Lab
          </Link>
          <Link to="/dashboard" className="transition-colors hover:text-foreground">
            Dashboard
          </Link>
        </nav>
      </div>
    </footer>
  );
}
