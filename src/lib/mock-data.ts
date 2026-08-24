export type Risk = "safe" | "warn" | "critical";

export const securityScore = 86;

export const scoreCategories: {
  name: string;
  value: number;
  risk: Risk;
  label: string;
}[] = [
  { name: "Password Security", value: 92, risk: "safe", label: "Strong" },
  { name: "MFA Protection", value: 74, risk: "warn", label: "Needs attention" },
  { name: "Phishing Awareness", value: 88, risk: "safe", label: "Strong" },
  { name: "Device Security", value: 81, risk: "safe", label: "Good" },
  { name: "Privacy", value: 63, risk: "warn", label: "Moderate risk" },
  { name: "Website Security", value: 45, risk: "critical", label: "High risk" },
];

export const recommendations = [
  {
    title: "Enable MFA on two remaining accounts",
    impact: "+6 points",
    detail: "Authenticator-app based MFA is stronger than SMS codes.",
  },
  {
    title: "Rotate 3 reused passwords",
    impact: "+4 points",
    detail: "Reused credentials expand the blast radius of any single breach.",
  },
  {
    title: "Review browser extension permissions",
    impact: "+3 points",
    detail: "Two extensions can read data on all sites you visit.",
  },
  {
    title: "Add HTTPS + HSTS to your personal site",
    impact: "+5 points",
    detail: "Transport security headers are missing on one monitored domain.",
  },
];

export const intelligenceStats = [
  { label: "Threats monitored", value: "1,284,930" },
  { label: "Websites analysed", value: "76,410" },
  { label: "Security checks completed", value: "312,875" },
  { label: "Users protected", value: "48,260" },
];

export const alerts: {
  id: string;
  title: string;
  source: string;
  severity: Risk;
  time: string;
}[] = [
  {
    id: "AL-4821",
    title: "Credential reuse detected in breach corpus",
    source: "Breach intelligence",
    severity: "critical",
    time: "12m ago",
  },
  {
    id: "AL-4818",
    title: "Login from unrecognised device (Melbourne)",
    source: "Identity monitor",
    severity: "warn",
    time: "48m ago",
  },
  {
    id: "AL-4811",
    title: "Suspicious link shared in email thread",
    source: "Phishing check",
    severity: "warn",
    time: "3h ago",
  },
  {
    id: "AL-4802",
    title: "TLS certificate renewed successfully",
    source: "Website security",
    severity: "safe",
    time: "9h ago",
  },
];

export const activityTrend = [
  { day: "Mon", blocked: 18, scanned: 42 },
  { day: "Tue", blocked: 24, scanned: 51 },
  { day: "Wed", blocked: 12, scanned: 38 },
  { day: "Thu", blocked: 31, scanned: 62 },
  { day: "Fri", blocked: 27, scanned: 58 },
  { day: "Sat", blocked: 9, scanned: 21 },
  { day: "Sun", blocked: 14, scanned: 29 },
];

export const riskDistribution = [
  { name: "Low", value: 58 },
  { name: "Medium", value: 27 },
  { name: "High", value: 11 },
  { name: "Critical", value: 4 },
];

export const recentScans: {
  target: string;
  type: string;
  result: string;
  risk: Risk;
  time: string;
}[] = [
  {
    target: "mail.example.com",
    type: "Domain posture",
    result: "SPF/DKIM valid, DMARC quarantine",
    risk: "safe",
    time: "08:12",
  },
  {
    target: "secure-login-verify.co",
    type: "URL reputation",
    result: "Look-alike domain pattern",
    risk: "critical",
    time: "07:54",
  },
  {
    target: "lakshit-portfolio.dev",
    type: "Headers",
    result: "Missing CSP and HSTS",
    risk: "warn",
    time: "07:20",
  },
  {
    target: "192.168.1.0/24",
    type: "Local exposure",
    result: "No open admin ports",
    risk: "safe",
    time: "06:48",
  },
];

export const threatLevels = [
  { region: "Email & messaging", level: 72, trend: "+8%" },
  { region: "Web & browsing", level: 54, trend: "-3%" },
  { region: "Identity & accounts", level: 66, trend: "+5%" },
  { region: "Devices & endpoints", level: 38, trend: "-6%" },
];

export const learnModules = [
  {
    title: "Phishing fundamentals",
    lessons: 6,
    minutes: 25,
    level: "Beginner",
    progress: 100,
  },
  {
    title: "Password & passkey hygiene",
    lessons: 5,
    minutes: 20,
    level: "Beginner",
    progress: 60,
  },
  {
    title: "Multi-factor authentication deep dive",
    lessons: 7,
    minutes: 35,
    level: "Intermediate",
    progress: 30,
  },
  {
    title: "Home network hardening",
    lessons: 8,
    minutes: 45,
    level: "Intermediate",
    progress: 0,
  },
  {
    title: "Social engineering & pretexting",
    lessons: 6,
    minutes: 30,
    level: "Advanced",
    progress: 0,
  },
  {
    title: "Incident response basics",
    lessons: 9,
    minutes: 50,
    level: "Advanced",
    progress: 0,
  },
];

export const labExercises = [
  {
    title: "Spot the phish",
    kind: "Simulation",
    detail: "Triage 10 sample inbox messages and justify each verdict.",
    difficulty: "Easy",
  },
  {
    title: "Password strength sandbox",
    kind: "Interactive",
    detail: "Compare entropy across passphrase strategies.",
    difficulty: "Easy",
  },
  {
    title: "Header inspector walkthrough",
    kind: "Guided",
    detail: "Read raw email headers and trace the delivery path.",
    difficulty: "Medium",
  },
  {
    title: "Log triage drill",
    kind: "Simulation",
    detail: "Find the anomalous login in a sample auth log.",
    difficulty: "Medium",
  },
  {
    title: "Ransomware tabletop",
    kind: "Scenario",
    detail: "Make containment decisions under a 15-minute clock.",
    difficulty: "Hard",
  },
  {
    title: "Privacy exposure audit",
    kind: "Checklist",
    detail: "Map which services hold which parts of your identity.",
    difficulty: "Medium",
  },
];
