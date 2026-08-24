import { Link } from "@tanstack/react-router";
import { Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/scanner", label: "Security Scanner" },
  { to: "/threat-monitor", label: "Threat Monitor" },
  { to: "/phishing-check", label: "Phishing Check" },
  { to: "/cyber-lab", label: "Cyber Lab" },
  { to: "/learn", label: "Learn" },
  { to: "/cyberai", label: "CyberAI" },
  { to: "/dashboard", label: "Dashboard" },
] as const;

export function StatusPill() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-xs font-medium text-muted-foreground">
      <span className="relative inline-flex size-2 rounded-full bg-safe animate-pulse-ring" />
      <span className="text-foreground">Systems nominal</span>
      <span className="hidden font-mono text-[10px] uppercase tracking-widest sm:inline">
        demo
      </span>
    </span>
  );
}

export function CyberNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="grid size-9 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
            <ShieldCheck className="size-5" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Cyber<span className="text-primary">Shield</span>
          </span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 xl:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-md px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 xl:ml-0">
          <div className="hidden lg:block">
            <StatusPill />
          </div>
          <Button variant="cyber" size="sm" className="hidden sm:inline-flex" asChild>
            <Link to="/dashboard">Get Started</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border/70 bg-surface/95 px-4 py-3 xl:hidden">
          <nav className="grid gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                activeProps={{ className: "bg-secondary text-foreground" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex items-center justify-between gap-3">
            <StatusPill />
            <Button variant="cyber" size="sm" asChild>
              <Link to="/dashboard" onClick={() => setOpen(false)}>
                Get Started
              </Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
