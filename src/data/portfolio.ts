/** Single source of truth for all portfolio content. */

export const SITE_URL = 'https://portfolio-website-rose-ten-93.vercel.app';
const GITHUB = 'https://github.com/ShubhamBrody';

const repo = (name: string) => [{ label: 'View on GitHub', href: `${GITHUB}/${name}` }];

export type ZoneId =
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'contact';

export interface SocialLink {
  label: string;
  href: string;
  /** lucide-react icon name */
  icon: 'github' | 'linkedin' | 'mail' | 'phone' | 'code' | 'file';
}

export interface Stat {
  value: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
  accent: string; // hex neon accent
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  year: string;
  stack: string[];
  highlights: string[];
  links?: { label: string; href: string }[];
  accent: string;
  /** Featured projects get full cards; the rest render in the compact grid. */
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  icon: string;
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  detail: string;
  metric: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  start: string;
  end: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  formerCompany: string;
  location: string;
  tagline: string;
  summary: string;
  available: boolean;
  resumeUrl: string;
  resumeDownloadName: string;
  github: string;
  email: string;
  phone: string;
  socials: SocialLink[];
  stats: Stat[];
}

export const profile: Profile = {
  name: 'Shubham Tiwari',
  firstName: 'Shubham',
  lastName: 'Tiwari',
  title: 'Software Engineer',
  formerCompany: 'Microsoft',
  location: 'Noida, India',
  tagline: 'I build AI multi-agent systems & distributed platforms that scale.',
  summary:
    'Software Engineer (ex-Microsoft, Dynamics 365 Finance & Operations) building AI ' +
    'multi-agent systems and distributed platforms. Architected BugHealth360, a ' +
    'hackathon-winning AutoGen bug-triage platform, shipped lot-level inventory costing to ' +
    'Public Preview for 30+ enterprise customers, and has built 30+ AI solutions.',
  available: true,
  resumeUrl: '/resume.pdf',
  resumeDownloadName: 'Shubham-Tiwari-Resume.pdf',
  github: GITHUB,
  email: 'recruitshubhamtiwari@gmail.com',
  phone: '+91 7906258880',
  socials: [
    { label: 'GitHub', href: GITHUB, icon: 'github' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shubham-tiwari-76378117b/',
      icon: 'linkedin',
    },
    { label: 'LeetCode', href: 'https://leetcode.com/u/SHUBHAMBRODY26/', icon: 'code' },
    { label: 'Email', href: 'mailto:recruitshubhamtiwari@gmail.com', icon: 'mail' },
  ],
  stats: [
    { value: '1st', label: 'Internal Microsoft hackathon' },
    { value: '30+', label: 'AI solutions built' },
    { value: '40/min', label: 'Bugs auto-triaged by AI' },
    { value: '875+', label: 'LeetCode solved · 1800+' },
  ],
};

export const about = {
  headline: 'Engineering intelligent systems at enterprise scale',
  paragraphs: [
    "I'm a Software Engineer who spent 2+ years at Microsoft (May 2024 – Sept 2026) on " +
      'Dynamics 365 Finance & Operations, owning inventory-costing capabilities end to end. I ' +
      'designed and shipped lot-level inventory costing — re-architecting the multi-stage ' +
      'inventory-to-cost pipeline across 45+ files — to Public Preview for 30+ enterprise ' +
      'customers, and as sole owner of a financial-costing module I resolved 40+ escalated ' +
      'production incidents.',
    'I also architected BugHealth360 — a multi-agent AutoGen platform (1 hub + 8 specialized ' +
      'agents, a 14-signal scoring engine and 4 MCP integrations) that triages up to 40 bugs a ' +
      'minute and cut triage time 60–70%. It won an internal Microsoft hackathon and was ' +
      'adopted across multiple engineering teams.',
    "Beyond work I've built 30+ AI solutions — a 12-agent job-search copilot, autonomous " +
      'trading systems, an offline voice assistant — and I like going deep on internals: ' +
      'rebuilding Apache Kafka in Go, writing a C++20 / Direct3D 12 game engine and simulating ' +
      'a payment gateway in Spring Boot. 875+ LeetCode problems solved. Now open to my next role.',
  ],
  focus: [
    'Multi-agent AI orchestration (AutoGen, MCP)',
    'Distributed systems & event streaming',
    'Backend platforms (FastAPI, Spring Boot, .NET)',
    'Enterprise ERP (D365 F&O, X++)',
    'LLM-powered automation',
  ],
};

export const experience: ExperienceItem[] = [
  {
    id: 'microsoft',
    company: 'Microsoft',
    role: 'Software Engineer',
    location: 'Noida, India',
    start: 'May 2024',
    end: 'Sept 2026',
    summary:
      'Owned inventory-costing capabilities on Dynamics 365 Finance & Operations end to end and ' +
      'built AI multi-agent automation for large-scale engineering support.',
    highlights: [
      'Owned the end-to-end design and delivery of a highly anticipated lot-level ' +
        'inventory-costing capability, re-architecting the multi-stage inventory-to-cost ' +
        'pipeline to support lot-level tracking with full backward compatibility.',
      'Drove implementation across 45+ files spanning cost allocation, inventory handling, ' +
        'order generation and transaction posting — hardened by comprehensive automated tests ' +
        'across splitting, partial-receipt, settlement and edge-case scenarios — and shipped it ' +
        'to Public Preview for 30+ enterprise customers.',
      'Architected BugHealth360, an AI bug-triage platform on a multi-agent AutoGen ' +
        'orchestrator (1 hub + 8 specialized agents) with a 14-signal scoring engine ' +
        '(C#/.NET 8 + Python) that triages up to 40 bugs/min across severity, customer impact, ' +
        'regression confidence and sentiment — cutting triage time 60–70% and winning an ' +
        'internal Microsoft hackathon.',
      'Integrated 4 MCP servers (issue tracking, email, chat and a custom metadata service over ' +
        '197K+ artifacts) behind a FastAPI backend (30+ REST + WebSocket endpoints) and a ' +
        'React 19 dashboard, evolving it through 3 architecture iterations: Python PoC → .NET 8 ' +
        'service with Redis, Cosmos DB and Service Bus → FastAPI + AutoGen.',
      'Sole owner of a financial-costing module: triaged and resolved 40+ escalated production ' +
        'incidents across cost allocation and variance calculations, backporting fixes across ' +
        '3 prior releases for top-tier enterprise customers, and replaced runtime data methods ' +
        'with precomputed SQL views.',
      'Re-prioritized ~20 deliverables around customer pain, engineering effort and release ' +
        'timelines while owning initial design decisions, cutting recurring incidents ~32%; ' +
        'mentored 2 engineers and a new senior hire, and drove AI-agent adoption across two ' +
        'teams to automate repetitive work.',
    ],
    tech: [
      'X++',
      'C#',
      '.NET 8',
      'Python',
      'AutoGen',
      'MCP',
      'Azure OpenAI',
      'FastAPI',
      'React',
      'Redis',
      'Cosmos DB',
      'Service Bus',
      'Azure DevOps',
    ],
    accent: '#34d399',
  },
  {
    id: 'salesforce',
    company: 'Salesforce',
    role: 'Associate Technical Support Engineer',
    location: 'Bangalore, India',
    start: 'Aug 2023',
    end: 'Apr 2024',
    summary:
      'Resolved complex production issues across enterprise SaaS systems and improved team ' +
      'resolution efficiency.',
    highlights: [
      'Resolved 100+ production issues across Apex, SOQL, and OmniStudio by performing ' +
        'root-cause analysis and debugging distributed workflows in enterprise SaaS systems.',
      'Collaborated with engineering teams to reduce ticket backlog by 15% and improve ' +
        'resolution efficiency by ~20% through technical documentation and workflow optimization.',
    ],
    tech: ['Apex', 'SOQL', 'OmniStudio', 'Distributed Systems'],
    accent: '#60a5fa',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'hirepilot',
    name: 'HirePilot — AI Job Search Copilot',
    tagline: 'A 12-agent platform that finds, tailors and applies to the best-fit roles.',
    year: '2026',
    stack: ['Python', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'Playwright', 'Next.js', 'Ollama'],
    highlights: [
      'Architected a distributed job-automation platform with 12 AI agents — job finder, ' +
        'LinkedIn/Indeed fetcher, résumé tailor, salary negotiator and auto-apply — running on ' +
        '10–15 async Celery workers backed by Redis.',
      'Auto-discovers and applies to the highest-fit roles each run (~8–10 scoring 85+/100), ' +
        'rewrites the résumé per job description before submission and tracks every ' +
        'application — with Stripe billing and local Ollama inference.',
    ],
    links: repo('HirePilot'),
    accent: '#60a5fa',
    featured: true,
  },
  {
    id: 'ai-trading-platform',
    name: 'Autonomous AI Trading Platform',
    tagline: 'Event-driven market platform with sub-250ms streaming and ML price signals.',
    year: '2025',
    stack: ['Python', 'FastAPI', 'PyTorch', 'WebSockets', 'Redis', 'PostgreSQL', 'React'],
    highlights: [
      'Engineered an event-driven trading platform streaming live market data over WebSockets ' +
        'into OHLC candles at sub-250ms latency; trained ML models on 4 years of 5-minute data ' +
        'for 150+ companies, fusing a time-aligned news API as a sentiment signal to predict ' +
        'price direction.',
      'Built an automated risk engine — dynamic position sizing, confidence scoring, stop-loss ' +
        'and drawdown protection — validated through historical backtesting and exposed via ' +
        'modular REST and WebSocket APIs for tracking, predictions and retraining.',
    ],
    links: repo('AI-Trader'),
    accent: '#34d399',
    featured: true,
  },
  {
    id: 'kafka-from-scratch',
    name: 'KafkaFromScratch — Kafka in Go',
    tagline: "Rebuilding Apache Kafka's core from first principles, milestone by milestone.",
    year: '2026',
    stack: ['Go', 'TCP', 'Binary Protocol', 'Distributed Systems'],
    highlights: [
      'Implemented a segmented, append-only commit log with offset indexes, topics and ' +
        'partitions, and a custom binary wire protocol served by a TCP broker — with producer ' +
        'and consumer client libraries.',
      'Added consumer groups with a broker-side coordinator — partition assignment, ' +
        'generation-based rebalancing, heartbeats and committed offsets — plus a live ' +
        'stream-visualisation UI. Next up: idempotence, compaction, replication and Raft.',
    ],
    links: repo('KafkaFromScratch'),
    accent: '#2dd4bf',
    featured: true,
  },
  {
    id: 'velos-engine',
    name: 'Velos — C++20 Game Engine',
    tagline: 'Native D3D12 engine & editor that AI agents can drive through 60 MCP tools.',
    year: '2026',
    stack: ['C++20', 'Direct3D 12', 'DXR', 'Jolt Physics', 'EnTT', 'ImGui', 'MCP'],
    highlights: [
      'Windows engine with a docked ImGui editor: D3D12 rendering with GGX lighting, PCF and ' +
        'optional DXR 1.1 ray-traced shadows, GPU instancing and LODs, fixed-step Jolt physics, ' +
        'an EnTT scene model with undo/redo, and standalone game export.',
      'An MCP adapter exposes 60 strict tools so AI clients can author, test and export games, ' +
        'alongside an async AI assistant (OpenAI-compatible with Ollama fallback), executable ' +
        'behaviour graphs and integrity-checked, bounded asset caches.',
    ],
    links: repo('VelosGameEngine'),
    accent: '#fb923c',
    featured: true,
  },
  {
    id: 'payment-gateway',
    name: 'Payment Gateway Simulator',
    tagline: 'Stripe/Razorpay-style gateway with idempotent payments and crash-safe queues.',
    year: '2026',
    stack: ['Java', 'Spring Boot', 'Redis', 'React', 'TypeScript', 'H2'],
    highlights: [
      'Spring Boot API accepts payments in milliseconds (202 Accepted) and settles them ' +
        'asynchronously through Redis Streams consumer groups against 30 simulated banks with ' +
        'realistic latency and decline rates.',
      'Idempotency keys guarantee one attempt and one receipt per payment under concurrent ' +
        'retries; worker crashes, bank timeouts and Redis outages are absorbed via message ' +
        'reclaim, requeue, dead-letter queues and database fallback — verified by a ' +
        'multi-threaded load generator.',
    ],
    links: repo('PaymentGateway'),
    accent: '#facc15',
    featured: true,
  },
  {
    id: 'pounce-qa',
    name: 'Pounce — Autonomous QA SaaS',
    tagline: 'AI that QA-tests web apps like a senior engineer, then files the tickets.',
    year: '2025',
    stack: ['TypeScript', 'NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'BullMQ', 'Playwright'],
    highlights: [
      'Built a 7-package monorepo where AI agents autonomously crawl web apps, detect JS errors, ' +
        'broken flows and accessibility issues (axe-core), then auto-generate bug reports and ' +
        'Playwright regression tests.',
      'Multi-tenant SaaS with Jira/GitHub ticket filing, Stripe billing tiers, and swappable LLM ' +
        'backends (OpenAI, Anthropic, Ollama).',
    ],
    links: repo('autonomouseqa'),
    accent: '#a78bfa',
    featured: true,
  },
  {
    id: 'ai-trader-orchestrator',
    name: 'AI Trader with Orchestrator',
    tagline: 'Multi-agent autonomous trading system for the Indian markets (NSE).',
    year: '2025',
    stack: ['Python', 'FastAPI', 'Next.js', 'Redis', 'Ollama', 'Upstox API', 'SQLModel'],
    highlights: [
      'Designed a 4-agent pipeline — Scout (screening), Market Analyst (live candles), Risk ' +
        'Manager (9-point validation) and Trade Executor — coordinated over a Redis event bus.',
      'Powered decisions with local LLMs (Ollama qwen3) + GPT-4o-mini; a live Next.js dashboard ' +
        'streams trades and candle updates over WebSockets.',
    ],
    links: repo('AI-Trader-with-Orchestrator'),
    accent: '#f59e0b',
    featured: true,
  },
  {
    id: 'voice-to-diagram',
    name: 'Voice-to-Diagram Animator',
    tagline: 'Speak a technical concept — watch an accurate, animated diagram build itself.',
    year: '2026',
    stack: ['Python', 'FastAPI', 'Whisper', 'Ollama', 'React', 'TypeScript', 'GSAP'],
    highlights: [
      'Agentic pipeline: Whisper transcription → provider-agnostic LLM gateway (OpenAI / ' +
        'Ollama) → a validated Scene DSL → deterministic GSAP + SVG animation, giving ' +
        'reproducible, editable output instead of black-box AI video.',
      'A Scene Director splits narration into beats and paces each by its spoken length, with ' +
        'validate-and-repair passes and real-time WebSocket streaming of generation progress.',
    ],
    links: repo('SVGVideoGeneratoreFromAudio'),
    accent: '#f472b6',
    featured: true,
  },
  {
    id: 'jarvis',
    name: 'JARVIS — Offline Voice Assistant',
    tagline: 'Local-first Windows assistant with a modular multi-agent brain.',
    year: '2025',
    stack: ['Python', 'Vosk', 'pyttsx3', 'pywin32'],
    highlights: [
      'Transcribes fully offline via Vosk and routes intents to 12+ specialized agents — apps, ' +
        'web, media, files and system — with confirmations gating destructive actions.',
    ],
    links: repo('JARVIS'),
    accent: '#38bdf8',
  },
  {
    id: 'ai-file-manager',
    name: 'AI File Manager',
    tagline: 'Chat with your files — 16 cooperating agents managing every drive.',
    year: '2025',
    stack: ['Python', 'PySide6', 'Ollama', 'SQLite'],
    highlights: [
      'Organize, dedupe and analyze storage across every drive in plain English, with ' +
        'concurrent scanning, a TTL SQLite cache and Recycle-Bin-safe operations.',
    ],
    links: repo('AI-File-Manager'),
    accent: '#fb7185',
  },
  {
    id: 'ai-social-manager',
    name: 'AI Social Media Manager',
    tagline: 'Autopilot that creates and publishes content across 6+ networks.',
    year: '2025',
    stack: ['TypeScript', 'Fastify', 'Next.js', 'BullMQ', 'PostgreSQL', 'Stripe'],
    highlights: [
      'Generates short-form videos, images, captions and hashtags, then schedules and publishes ' +
        'to Instagram, TikTok, Facebook, X, LinkedIn and Google Business.',
    ],
    links: repo('AI-Social-Media-Manager'),
    accent: '#a3e635',
  },
  {
    id: 'content-creator',
    name: 'ContentCreator — AI Reel Generator',
    tagline: 'Script in, finished video out — no paid APIs.',
    year: '2026',
    stack: ['Python', 'PyTorch', 'Stable Diffusion', 'Ollama', 'Whisper', 'React'],
    highlights: [
      'An LLM plans the scenes, SDXL paints them, TTS narrates, Whisper writes subtitles and ' +
        'MoviePy assembles the reel — with Ken Burns or AnimateDiff motion and checkpointed stages.',
    ],
    links: repo('ContentCreator'),
    accent: '#e879f9',
  },
  {
    id: 'moviesmoother',
    name: 'MovieSmoother',
    tagline: 'GPU-accelerated video frame interpolation (RIFE v4.25).',
    year: '2025',
    stack: ['Python', 'PyTorch', 'CUDA', 'FFmpeg (NVENC)', 'PySide6'],
    highlights: [
      'Multiplies video FPS 2×/4×/8× on a concurrent Decode → GPU → Encode pipeline with NVENC ' +
        'encoding, keeping every audio, subtitle and chapter track.',
    ],
    links: repo('MovieSmoother'),
    accent: '#fbbf24',
  },
  {
    id: 'gitbackup',
    name: 'GitBackup — Photos on GitHub',
    tagline: 'Turns private GitHub repos into a streamable, Photos-style media archive.',
    year: '2026',
    stack: ['Python', 'FFmpeg', 'React', 'TypeScript', 'Kotlin', 'SQLite'],
    highlights: [
      "Chunks files past GitHub's 100 MB limit or offloads them to range-streamable Releases, " +
        "syncs only each device's delta, and streams HLS in a React viewer on GitHub Pages.",
    ],
    links: repo('GithubDrive'),
    accent: '#22d3ee',
  },
  {
    id: 'ai-catcher',
    name: 'AI Catcher',
    tagline: 'Tells AI-generated images apart from real ones.',
    year: '2026',
    stack: ['Python', 'PyTorch', 'FastAPI'],
    highlights: [
      'Custom PyTorch CNN served via FastAPI — 96.05% test accuracy on 20,000 held-out images ' +
        '(Stable Diffusion fakes vs. real photos).',
    ],
    links: repo('AI-Catcher'),
    accent: '#c084fc',
  },
  {
    id: 'cinecache',
    name: 'CineCache',
    tagline: 'Netflix-style home movie library with AI-powered metadata.',
    year: '2026',
    stack: ['Node.js', 'Express', 'React', 'SQLite', 'Ollama'],
    highlights: [
      'A local LLM extracts clean titles from messy filenames, TMDB fills in posters and ' +
        'metadata, and a custom player streams from a SQLite-backed library.',
    ],
    links: repo('Cinecache'),
    accent: '#f87171',
  },
  {
    id: 'trip-planner',
    name: 'TripPlanner',
    tagline: 'AI travel planner with budgets, itinerary graphs and a community.',
    year: '2026',
    stack: ['React', 'TypeScript', 'MongoDB', 'Ollama', 'Framer Motion'],
    highlights: [
      'Generates personalized itineraries with Ollama, budget breakdowns in 8 currencies and ' +
        'interactive trip graphs, plus forums, travel groups and galleries.',
    ],
    links: repo('AI-trip-planner'),
    accent: '#5eead4',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    icon: 'code',
    skills: ['Python', 'C/C++', 'C#', 'Java', 'Go', 'TypeScript', 'JavaScript', 'SQL', 'X++'],
  },
  {
    category: 'Backend & Systems',
    icon: 'server',
    skills: [
      'FastAPI',
      'Spring Boot',
      '.NET 8',
      'REST APIs',
      'NestJS',
      'Fastify',
      'Node.js',
      'Celery',
      'BullMQ',
      'WebSockets',
      'Microservices',
      'Distributed Systems',
      'CI/CD',
    ],
  },
  {
    category: 'Frontend & Desktop',
    icon: 'layers',
    skills: ['Next.js', 'React', 'Fluent UI', 'Tailwind CSS', 'PySide6', 'Direct3D 12'],
  },
  {
    category: 'Data & Infra',
    icon: 'database',
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'SQLite',
      'Redis',
      'Cosmos DB',
      'Prisma',
      'Docker',
      'Kubernetes',
      'Azure Functions',
      'Service Bus',
      'AWS KMS',
      'Git',
      'Azure DevOps',
    ],
  },
  {
    category: 'AI / ML & Agents',
    icon: 'cpu',
    skills: [
      'Azure OpenAI',
      'OpenAI',
      'Anthropic',
      'Ollama',
      'AutoGen',
      'MCP',
      'PyTorch',
      'Multi-Agent Systems',
      'LLM Orchestration',
      'Whisper',
      'Stable Diffusion',
      'Playwright',
      'CUDA',
    ],
  },
];

export const achievements: Achievement[] = [
  {
    id: 'hackathon',
    title: 'Microsoft Hackathon Winner',
    detail:
      'Won an internal Microsoft hackathon with BugHealth360, the multi-agent AI bug-triage ' +
      'platform — now adopted across multiple engineering teams.',
    metric: '1st',
  },
  {
    id: 'public-preview',
    title: 'Shipped to Public Preview',
    detail:
      'Designed and delivered lot-level inventory costing — 45+ files, fully backward ' +
      'compatible — to Public Preview for 30+ enterprise customers.',
    metric: '30+',
  },
  {
    id: 'incidents',
    title: 'Production Ownership',
    detail:
      'Sole owner of a financial-costing module: resolved 40+ escalated production incidents ' +
      'and cut recurring incidents ~32%.',
    metric: '40+',
  },
  {
    id: 'leetcode',
    title: 'LeetCode Mastery',
    detail: 'Solved 875+ problems with a contest rating of 1800+.',
    metric: '875+',
  },
];

export const education: EducationItem[] = [
  {
    institution: 'Graphic Era Hill University',
    degree: 'B.Tech in Computer Science and Engineering',
    location: 'Dehradun, India',
    start: '2019',
    end: '2023',
  },
];
