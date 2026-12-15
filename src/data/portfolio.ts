export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: "Live Demo" | "Ready to Deploy";
  summary: string;
  stack: string[];
  highlights: string[];
  securityControls: string[];
  metrics: { label: string; value: string }[];
  repoUrl: string;
  liveUrl?: string;
  domain?: string;
  accent: "emerald" | "indigo" | "amber" | "violet";
}

export const PROFILE = {
  name: "Eric",
  fullName: "Salami Muami (Eric)",
  role: "Security-First Full-Stack Web Developer",
  tagline:
    "I build fast, scalable, and security-hardened full-stack web applications with React, Next.js, TypeScript, Node.js, and Python.",
  location: "Nigeria · Remote Worldwide",
  availability: "Available for Full-Stack Roles & Freelance Projects",
  email: "salami.eric32@gmail.com",
  github: "https://github.com/salamieric14",
  linkedin: "https://www.linkedin.com/in/salami-muami-76a2ba44a/",
  fiverr: "https://www.fiverr.com/eric_mani",
};

export const CREDENTIALS = [
  {
    title: "Full-Stack Engineering",
    detail: "React, Next.js, TypeScript, Node.js, Django & FastAPI",
  },
  {
    title: "Cybersecurity Graduate",
    detail: "Secure architecture, OWASP hygiene & auth hardening",
  },
  {
    title: "TryHackMe SOC Level 1",
    detail: "Threat detection, log analysis & incident triage",
  },
  {
    title: "freeCodeCamp Full-Stack",
    detail: "Completed end-to-end full-stack curriculum",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Frontend Engineering",
    items: [
      "React",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES2023)",
      "Tailwind CSS",
      "Responsive UI & WCAG AA",
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      "Node.js & Express",
      "Python",
      "FastAPI",
      "Django & DRF",
      "REST API Design",
      "Webhooks & Auth Flows",
    ],
  },
  {
    title: "Databases & Infrastructure",
    items: [
      "PostgreSQL",
      "Supabase (Auth & RLS)",
      "MongoDB",
      "Prisma / SQL Modeling",
      "Vercel & GitHub CI",
      "Docker Fundamentals",
    ],
  },
  {
    title: "Cybersecurity & SOC",
    items: [
      "TryHackMe SOC Level 1",
      "RBAC & Session Hardening",
      "OWASP Top 10 Mitigation",
      "Security Audit Logging",
      "Log & IOC Analysis",
      "Rate Limiting & Input Validation",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sentinelgate",
    slug: "sentinelgate",
    title: "SentinelGate",
    subtitle: "Multi-Tenant SaaS Client Portal & Security Audit Platform",
    category: "SaaS MVP · Next.js + PostgreSQL/Supabase",
    status: "Live Demo",
    summary:
      "A production-ready B2B SaaS workspace where teams manage clients, projects, and role-based permissions with an immutable security audit log for every sensitive action.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase", "REST API"],
    highlights: [
      "Role-based access control (Admin, Manager, Member) with scoped workspace data",
      "Real-time project & invoice tracker with filterable activity timeline",
      "Immutable audit trail capturing user, action, IP metadata, and timestamp",
    ],
    securityControls: [
      "Row-Level Security (RLS) & strict server-side authorization checks",
      "Input schema validation & parameterized database queries",
      "CSRF protection and hardened HTTP security headers",
    ],
    metrics: [
      { label: "Auth Model", value: "RBAC + RLS" },
      { label: "Audit Trail", value: "100% Logged" },
      { label: "Target", value: "B2B SaaS" },
    ],
    repoUrl: "https://github.com/salamieric14/sentinelgate",
    liveUrl: "https://sentinelgate-ericmani1.vercel.app",
    accent: "emerald",
  },
  {
    id: "bookflow",
    slug: "bookflow",
    title: "BookFlow",
    subtitle: "Full-Stack Service Booking & Commerce Platform",
    category: "Commercial Web App · Next.js + Node.js",
    status: "Live Demo",
    summary:
      "An end-to-end booking and storefront platform for service businesses featuring live slot availability, instant booking checkout, customer history, and an admin management dashboard.",
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    highlights: [
      "Conflict-free time slot scheduling with automatic double-booking prevention",
      "Customer booking flow with instant confirmation & receipt summary",
      "Admin operations dashboard for revenue tracking, services, and booking status",
    ],
    securityControls: [
      "Server-side price & availability verification to prevent tampering",
      "Rate-limited booking endpoints & strict request validation",
      "Protected admin routes with signed session tokens",
    ],
    metrics: [
      { label: "Architecture", value: "Full-Stack API" },
      { label: "Admin", value: "CRUD + Metrics" },
      { label: "Target", value: "SMB & Commerce" },
    ],
    repoUrl: "https://github.com/salamieric14/bookflow",
    liveUrl: "https://bookflow-ericmani1.vercel.app",
    accent: "indigo",
  },
  {
    id: "pulsesoc",
    slug: "pulsesoc",
    title: "PulseSOC",
    subtitle: "Security Log & Threat Triage Dashboard",
    category: "Cybersecurity · Next.js + Python FastAPI",
    status: "Ready to Deploy",
    summary:
      "A SOC Level 1 inspired security monitoring dashboard that ingests authentication and API logs, detects suspicious patterns (brute-force spikes, anomalous IPs, privilege changes), and organizes alerts for rapid triage.",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "MongoDB / SQLite", "Tailwind CSS"],
    highlights: [
      "FastAPI detection engine scoring events by severity (Low, Medium, High, Critical)",
      "Interactive alert queue with SOC L1 triage workflow (New, Investigating, Resolved)",
      "Visual threat breakdown by attack vector, source IP, and time window",
    ],
    securityControls: [
      "Strict Pydantic schema validation on all log ingestion endpoints",
      "Safe log sanitization to prevent stored XSS in analyst views",
      "Automated brute-force & suspicious user-agent rule detection",
    ],
    metrics: [
      { label: "Engine", value: "Python FastAPI" },
      { label: "Workflow", value: "SOC L1 Triage" },
      { label: "Target", value: "AppSec & Ops" },
    ],
    repoUrl: "https://github.com/salamieric14/pulsesoc",
    accent: "amber",
  },
  {
    id: "docflow-ai",
    slug: "docflow-ai",
    title: "DocFlow AI",
    subtitle: "Multi-Tenant Document Extraction & Workflow Automation",
    category: "AI Ops SaaS · Next.js + Python FastAPI",
    status: "Live Demo",
    summary:
      "A multi-tenant invoice and receipt operations platform with drag-and-drop ingestion, split-screen human-in-the-loop review for low-confidence fields, and an IF/THEN workflow rule engine with webhook replay logs.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "Pydantic v2",
    ],
    highlights: [
      "Split-screen document viewer (zoomable previews) paired with inline field & line-item editing",
      "Automatic amber confidence highlighting for extracted fields and line items under 75%",
      "IF/THEN workflow rule builder with outbound webhook delivery logs and 1-click replay",
    ],
    securityControls: [
      "Strict Admin vs. Member isolation — Members only access their own uploads and have zero access to Admin rules or logs",
      "Fail-closed FastAPI authentication (401 without valid session header) and server-enforced 403 RBAC checks",
      "Upload size (<= 10 MB), MIME/extension validation, and Pydantic v2 schema enforcement on all mutations",
    ],
    metrics: [
      { label: "Isolation", value: "Admin / Member" },
      { label: "Backend", value: "FastAPI + Tests" },
      { label: "Target", value: "B2B Ops & FinOps" },
    ],
    repoUrl: "https://github.com/salamieric14/docflow-ai",
    liveUrl: "https://docflow-ai-ericmani1.vercel.app",
    domain: "docflow-ai.app",
    accent: "violet",
  },
];

export const SECURITY_PILLARS = [
  {
    title: "Secure Auth & Access Control",
    description:
      "Proper session handling, least-privilege RBAC, and server-side ownership checks on every mutation so users never see or edit data they shouldn't.",
  },
  {
    title: "Hardened APIs & Data Validation",
    description:
      "Strict schema validation, parameterized SQL queries, rate limiting, and clean error handling that never leaks stack traces or secrets.",
  },
  {
    title: "Auditability & SOC-Minded Logging",
    description:
      "Structured security logging and clear event trails built from real TryHackMe SOC L1 triage experience—making incidents easy to spot and resolve.",
  },
];

export const SERVICES = [
  {
    title: "Full-Stack MVP & SaaS Web Apps",
    priceHint: "Ideal for startups & founders",
    description:
      "End-to-end Next.js/React + Node.js or Python applications with authentication, PostgreSQL/Supabase database, admin dashboards, and deployment.",
    deliverables: [
      "Responsive modern UI (Tailwind CSS)",
      "Secure Auth + Database schema",
      "Production deployment on Vercel",
    ],
  },
  {
    title: "Backend APIs & Database Engineering",
    priceHint: "Node.js · Django · FastAPI",
    description:
      "Clean, documented REST APIs, third-party integrations, database modeling (PostgreSQL, Supabase, MongoDB), and performance optimization.",
    deliverables: [
      "Validated REST endpoints & docs",
      "Optimized SQL/NoSQL queries",
      "Security headers & rate limiting",
    ],
  },
  {
    title: "Bug Fixes, Features & Security Hardening",
    priceHint: "Fast turnaround",
    description:
      "Fix stubborn frontend/backend bugs, add new features to existing React/Next.js/Node/Python apps, and patch auth or OWASP vulnerabilities.",
    deliverables: [
      "Root-cause fix + clean PR",
      "Auth & input validation review",
      "Clear summary of changes",
    ],
  },
];
