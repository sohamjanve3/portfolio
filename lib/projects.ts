export type Project = {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  timeframe: string;
  category: string;
  featured: boolean;
  stack: string[];
  oneLiner: string;
  // Case-study sections (front-loaded: problem -> role -> outcomes)
  problem: string;
  approach: string[];
  outcomes: string[];
  thinking: string;
  links?: { label: string; href: string }[];
  // metrics surfaced as chips on the card + case-study header
  metrics: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "ai-product-roast",
    name: "AI Product Roast",
    tagline: "Upload a screenshot, get a brutally honest PM teardown of your UI.",
    role: "Product owner, sole builder",
    timeframe: "2026",
    category: "AI Product · PM Tool",
    featured: true,
    stack: ["React 18", "TypeScript", "Vite", "Gemini Multimodal", "Lucide"],
    oneLiner:
      "A multimodal teardown tool that audits a landing-page screenshot for conversion leaks, copy fails, and layout friction — then exports a presentation-ready PDF deck.",
    problem:
      "Every founder thinks their landing page is fine. Getting honest, structured product feedback is slow and expensive, and most 'audit' tools just spit out generic SEO scores. I wanted a tool that thinks like a PM looking at a funnel — and is fun enough that people actually share it.",
    approach: [
      "Used Gemini's vision model to read the screenshot and return structured JSON: numbered hotspots mapped to specific UI coordinates, each with a PM critique.",
      "Designed the output as an interactive teardown — pulsing hotspot badges over the live screenshot, not a wall of text.",
      "Built gamified, shareable metrics PMs intuitively get: Startup Delusion Index, Buzzword Density, VC Bait Potential, PM Sanity Score.",
      "Added one-click export to a 6-slide landscape PDF deck and a viral copy generator for LinkedIn/Substack — distribution baked into the product.",
    ],
    outcomes: [
      "Turns an abstract 'is my page good?' into a concrete, scannable scorecard across value prop, visual hierarchy, cognitive load, and trust.",
      "Shareability is a feature, not an afterthought: every teardown produces a deck and a ready-to-post caption, designed for organic loops.",
      "A demo mode renders a mock teardown offline, so the value is visible in 5 seconds with zero setup or API key.",
    ],
    thinking:
      "This is the project I'm proudest of as a PM artefact, because it's a product about product sense. The design bet was that opinionated, gamified scoring drives sharing far better than a neutral report — so I optimised for 'screenshot-worthy', not 'comprehensive'.",
    links: [
      { label: "View on GitHub", href: "https://github.com/sohamjanve3/ai-product-roast" },
      // Add a live demo when deployed:
      // { label: "Try it live", href: "https://..." },
    ],
    metrics: [
      { value: "<5s", label: "to first insight — no signup" },
      { value: "Share-loop", label: "deck + caption auto-generated" },
      { value: "Funnel lens", label: "PM critique, not an SEO score" },
    ],
  },
  {
    slug: "manager-dashboard",
    name: "Manager Dashboard",
    tagline: "A manager's cockpit for tracking every reportee's project health.",
    role: "Product owner, sole builder",
    timeframe: "2026",
    category: "B2B SaaS · Full-stack",
    featured: true,
    stack: ["React 18", "TypeScript", "Express", "Postgres + Prisma", "Redis + Bull", "OpenAI", "Turborepo"],
    oneLiner:
      "A platform that pulls a manager's scattered signals — Gmail threads, Jira, Confluence — into one dashboard, auto-summarises them with AI, and flags every reportee's project as green / yellow / red.",
    problem:
      "Managers don't lack data on their teams — they're drowning in it, spread across email, Jira, and chat. Status is always stale and assembled by hand. The product question was: can a manager open one screen each morning and instantly know which projects are healthy and which need them today?",
    approach: [
      "Modelled the core object as 'reportee → projects → health', and built every integration to feed that one model rather than bolting on a separate dashboard per tool.",
      "Built a pluggable integration layer (Gmail, Outlook, Teams, Jira, Confluence) so new signal sources slot in without touching the dashboard.",
      "Ran ingestion on a schedule with a Redis/Bull job queue (Gmail sync every 4 hours) and used OpenAI to summarise long email threads into a one-line status.",
      "Reduced status to a traffic-light system (green/yellow/red) with proactive alerts for roadblocks and delays — the manager reads colour, not raw threads.",
      "Shipped it as a Turborepo monorepo (React/Vite web, Express API, Prisma/Postgres, Redis) with Docker Compose for one-command infra.",
    ],
    outcomes: [
      "Turns a morning of inbox and Jira triage into a single glanceable board of project health.",
      "AI summarisation collapses long email threads into a one-line status, so managers read signal, not noise.",
      "Extensible by design: five integration surfaces behind one interface, all feeding a single health model.",
    ],
    thinking:
      "The hard part wasn't the integrations — it was deciding what a manager actually needs to see. I deliberately compressed everything to a traffic light plus alerts, because a dashboard that shows everything shows nothing. The AI's job was summarisation, not decision-making.",
    links: [
      { label: "View on GitHub", href: "https://github.com/sohamjanve3/manager-dashboard" },
    ],
    metrics: [
      { value: "1 glance", label: "replaces inbox + Jira triage" },
      { value: "Signal", label: "AI summary over raw threads" },
      { value: "1 health model", label: "every source feeds one view" },
    ],
  },
  {
    slug: "agentic-orchestrator",
    name: "Agentic Orchestrator",
    tagline: "Drive several AI coding agents from one window, coordinated by one file.",
    role: "Product owner, sole builder",
    timeframe: "2026",
    category: "Dev Tooling · Desktop App",
    featured: true,
    stack: ["Electron", "React", "TypeScript", "node-pty", "xterm.js", "Vite"],
    oneLiner:
      "A Windows desktop app that hosts multiple AI coding CLIs (Claude, Codex, OpenCode, Gemini) in embedded terminals and coordinates them through a shared HANDOFF.md — so no API credits are spent passing context between them.",
    problem:
      "Different AI coding agents are good at different things, but switching between them means re-explaining context every time, burning tokens and attention. I wanted a single cockpit where each agent runs on its own subscription and hands work to the next without me copy-pasting the whole project state.",
    approach: [
      "Made HANDOFF.md the single source of truth — 'the baton'. Agents never talk to each other; they read and write one shared markdown file that the app watches and live-renders.",
      "Embedded each CLI in a real PTY so full interactive TUIs render correctly, with a child_process fallback when native modules fail.",
      "Designed the agent roster as data, not code: a typed registry drives every tab, sidebar, and terminal — adding an agent is a config change, never a UI change.",
      "Solved real Windows/Electron plumbing: routing npm/scoop shims through cmd.exe for PATH resolution, persisting sessions across tab switches, lazy WebGL attach.",
    ],
    outcomes: [
      "One window replaces juggling four terminal apps; the last workspace reopens automatically on launch.",
      "Zero extra API spend on hand-offs — context travels through the file, not paid context windows.",
      "Extensible by design: the data-driven roster means new agents drop in without touching the UI layer.",
    ],
    thinking:
      "The core insight was architectural restraint: the cheapest, most robust coordination mechanism between agents is a plain file a human can also read and edit. I deliberately did not build an inter-agent API — the constraint is the feature.",
    metrics: [
      { value: "$0", label: "to pass context between agents" },
      { value: "1 file", label: "is the whole coordination layer" },
      { value: "Config", label: "adds an agent — no new code" },
    ],
  },
  {
    slug: "reform",
    name: "Reform",
    tagline: "A personal health platform that doubles as an AI transformation coach.",
    role: "Product owner, sole builder",
    timeframe: "2026",
    category: "Consumer Product · Full-stack",
    featured: true,
    stack: ["Next.js 16", "React 19", "Prisma 6", "Tailwind v4", "Vercel AI SDK", "Recharts"],
    oneLiner:
      "A daily health tracker and coaching app built around a real fat-loss + muscle-retention goal — logging, rule-based + AI coaching, analytics, and a motivation engine, with a pluggable LLM provider.",
    problem:
      "Generic fitness apps track numbers but don't coach. I wanted a single-user product that turns daily logs into actual guidance toward a specific body-composition goal — and that isn't locked to one AI vendor.",
    approach: [
      "Built a Today dashboard surfacing the few numbers that drive the goal: calorie/protein/macro bars, steps, water, and the day's workout.",
      "Layered coaching: deterministic rule-based nudges for cost-free reliability, plus an AI coach for nuanced guidance.",
      "Made the LLM a pluggable provider via the Vercel AI SDK — Claude, OpenAI, or Gemini, bring any key — so the product never depends on a single vendor.",
      "Used Prisma + SQLite for a local-first build that swaps to Postgres for deployment, and Recharts for trend analytics.",
    ],
    outcomes: [
      "End-to-end ownership of a real consumer product: onboarding, logging, analytics, settings, and an AI coaching loop.",
      "Provider-agnostic AI architecture means coaching quality and cost can be tuned without a rewrite.",
      "Rule-based + AI hybrid keeps the core experience working even with no API key configured.",
    ],
    thinking:
      "I scoped it as a single-user product on purpose — it let me optimise the whole experience for one job-to-be-done (lose belly fat without losing muscle) instead of diluting it for a generic audience. The pluggable-provider decision was a hedge against vendor lock-in and pricing risk.",
    links: [
      { label: "View on GitHub", href: "https://github.com/sohamjanve3/reform-health-app" },
    ],
    metrics: [
      { value: "1 job", label: "scoped tight, solved fully" },
      { value: "Any LLM", label: "Claude / GPT / Gemini — no lock-in" },
      { value: "Offline-safe", label: "rule-based core, AI optional" },
    ],
  },
  {
    slug: "assethub-ai",
    name: "AssetHub AI",
    tagline: "Unified AI-powered 3D asset discovery for interior designers.",
    role: "Product owner, sole builder",
    timeframe: "2025",
    category: "Vertical Product · Marketplace",
    featured: true,
    stack: ["Node.js", "Express", "Supabase", "Gemini"],
    oneLiner:
      "A single search surface that unifies scattered 3D-asset sources (SketchUp, V-Ray) for interior designers, with AI-assisted discovery.",
    problem:
      "Interior designers waste hours hunting for usable 3D models across fragmented libraries with inconsistent metadata. The opportunity was a single, searchable hub tuned to one profession's real workflow.",
    approach: [
      "Picked a narrow, underserved vertical — interior designers working in SketchUp/V-Ray — instead of building a generic asset search.",
      "Used Gemini to enrich and normalise asset discovery across sources, backed by Supabase for storage and auth.",
      "Kept the stack deliberately lean (Express + Supabase) to ship a working unified search fast.",
    ],
    outcomes: [
      "Demonstrates vertical product sense: solving one profession's workflow deeply rather than a shallow general tool.",
      "A working unified discovery layer over otherwise siloed 3D-asset sources.",
    ],
    thinking:
      "The lesson I carried forward was the value of a sharp ICP. Choosing one designer workflow made every product decision — metadata, search ranking, UI — obvious.",
    links: [
      { label: "View on GitHub", href: "https://github.com/sohamjanve3/assethub-ai" },
    ],
    metrics: [
      { value: "1 ICP", label: "one workflow, solved deeply" },
      { value: "Zero setup", label: "local fallback, no keys needed" },
      { value: "Ask, don't filter", label: "plain-language search" },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
