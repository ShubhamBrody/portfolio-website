/**
 * Single source of truth for all portfolio content.
 * Consumed by BOTH the 3D explorable world and the Classic (SEO) mode.
 *
 * TODO(shubham): Replace the social URLs marked PLACEHOLDER with your real
 * profile links. Email and phone are taken directly from your resume.
 */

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
  company: string;
  location: string;
  tagline: string;
  summary: string;
  available: boolean;
  resumeUrl: string;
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
  company: 'Microsoft',
  location: 'Noida, India',
  tagline: 'I build AI multi-agent systems & distributed platforms that scale.',
  summary:
    'Software Engineer at Microsoft on Dynamics 365 Finance & Operations — engineering ' +
    'the Landed Cost module and building AI multi-agent automation (AutoGen, MCP) for ' +
    'engineering and support workflows. I turn complex cost, inventory, and triage problems ' +
    'into reliable, autonomous systems, and build derivatives trading engines on the side.',
  available: true,
  resumeUrl: '/resume.pdf',
  email: 'recruitshubhamtiwari@gmail.com',
  phone: '+91 7906258880',
  socials: [
    { label: 'GitHub', href: 'https://github.com/ShubhamBrody', icon: 'github' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shubham-tiwari-76378117b/',
      icon: 'linkedin',
    },
    { label: 'LeetCode', href: 'https://www.leetcode.com/SHUBHAMBRODY26', icon: 'code' },
    { label: 'Email', href: 'mailto:recruitshubhamtiwari@gmail.com', icon: 'mail' },
  ],
  stats: [
    { value: '12K+', label: 'Enterprise tenants reached' },
    { value: '40/min', label: 'Bugs auto-triaged' },
    { value: '875+', label: 'LeetCode solved · 1800+' },
    { value: '198K', label: 'D365 artifacts indexed' },
  ],
};

export const about = {
  headline: 'Engineering intelligent systems at enterprise scale',
  paragraphs: [
    "I'm a Software Engineer at Microsoft on Dynamics 365 Finance & Operations, working " +
      'across the Landed Cost module — voyage costing, cost allocation, and the ITMCostTrans ' +
      'data model. I ship customer deliverables like Multi-LOT support for Goods-in-Transit ' +
      'orders and fix high-impact defects across cost calculation and financial-posting flows.',
    'I also build AI multi-agent automation for the org — most notably BugHealth360, an ' +
      'AutoGen-powered bug triage and deep-analysis platform with a hub-and-spoke orchestrator, ' +
      '8 specialized agents, a 14-signal scoring engine, and 4 MCP integrations (ADO, Outlook, ' +
      'Teams, and a custom D365 metadata graph of ~198K artifacts). Earlier I shipped Impact ' +
      'Analysis and What-If Simulation for the Disruption Mitigation Agent, reaching 12,000+ ' +
      'enterprise tenants.',
    'Outside of work I build ambitious side projects — an autonomous derivatives trading ' +
      'engine and an AI job-automation platform — and grind algorithms (875+ solved on ' +
      'LeetCode, 1800+ rating).',
  ],
  focus: [
    'Multi-agent AI orchestration (AutoGen, MCP)',
    'Dynamics 365 F&O / X++ engineering',
    'Distributed systems & data pipelines',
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
    end: 'Present',
    current: true,
    summary:
      'Engineering the Landed Cost module in Dynamics 365 Finance & Operations and building ' +
      'AI multi-agent automation for engineering and support workflows.',
    highlights: [
      'Designed and built BugHealth360 — an AI-powered bug triage and deep-analysis platform ' +
        'for D365 F&O. A hub-and-spoke multi-agent system (Microsoft AutoGen v0.4 ' +
        'SelectorGroupChat) with 1 orchestrator + 8 specialized sub-agents and LLM-driven ' +
        'dynamic routing across a 4-phase analysis pipeline.',
      'Engineered a 14-signal weighted scoring engine, 4 MCP server integrations (Azure ' +
        'DevOps, Outlook, Teams, and a custom D365 metadata server) and a React 19 + Fluent ' +
        'UI v9 dashboard for BugHealth360 — served by a FastAPI backend with 30+ REST ' +
        'endpoints and live WebSocket agent streaming, evolved over 3 architecture iterations ' +
        '(Python → .NET 8 → FastAPI + AutoGen).',
      'Built the D365 metadata knowledge graph that powers form-to-team routing — indexing ' +
        '197,996 artifacts (88K+ classes, 17K tables, 8.6K forms) across 310 packages with ' +
        '70K+ cross-artifact relationships and natural-language lookup.',
      'Delivered Multi-LOT ID support for Goods-in-Transit (GIT) orders (Deliverable 1023669), ' +
        'a highly anticipated customer feature spanning 14+ files across cost allocation, ' +
        'inventory dimensions, GIT generation and receipt posting — fully backward compatible ' +
        'with single-LOT scenarios and covered by extensive tests.',
      'Shipped Impact Analysis and What-If Simulation for the Disruption Mitigation Agent, ' +
        'bringing proactive risk modeling to 12,000+ enterprise tenants with sandboxed, ' +
        'production-safe data.',
      'Fixed a critical Purchase Price Variance (PPV) defect by normalizing landed-cost and ' +
        'auto-cost allocations against item Price Unit (Qty), correcting inflated variance in ' +
        'financial postings; re-architected the ITMCostTransLookup form with precomputed SQL ' +
        'views for native filtering; resolved 7+ production IcMs and stack-ranked the ' +
        'deliverable backlog with the PM.',
    ],
    tech: ['X++', 'C#', '.NET 8', 'Python', 'AutoGen', 'MCP', 'Azure OpenAI', 'React', 'FastAPI', 'Azure DevOps'],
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
    id: 'ai-trading-engine',
    name: 'Autonomous AI Trading & HFT Engine',
    tagline: 'Real-time derivatives platform with sub-250ms ML-driven execution.',
    year: '2025',
    stack: ['Python', 'FastAPI', 'WebSockets', 'React', 'Redis', 'Protobuf'],
    highlights: [
      'Engineered a real-time derivatives trading platform with an async market-data pipeline ' +
        'aggregating tick-level data into OHLC candles via WebSocket streaming with <250ms ' +
        'latency and Protobuf serialization.',
      'Designed 6 specialized ML models with online calibration and drift detection; built a ' +
        'risk engine enforcing per-trade (1% equity) and daily drawdown (3%) limits, validated ' +
        'across 1,200+ backtesting sessions.',
    ],
    links: [{ label: 'Code', href: 'https://github.com/ShubhamBrody/AI-Trader' }],
    accent: '#34d399',
  },
  {
    id: 'hirepilot',
    name: 'HirePilot — AI Job Automation Platform',
    tagline: 'Distributed job-automation engine with GPT-4 resume tailoring.',
    year: '2026',
    stack: ['Next.js', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'Playwright', 'Docker'],
    highlights: [
      'Built a distributed job-automation system scraping 1,500+ listings/day from LinkedIn, ' +
        'Indeed, and Naukri with deduplication, normalized pipelines, and 4 specialized Celery ' +
        'queues backed by a Redis broker and dead-letter handling.',
      'Implemented GPT-4 powered resume tailoring per job description with LaTeX-based version ' +
        'control, match scoring, and a Playwright auto-fill engine with human-like delays and ' +
        'CAPTCHA detection.',
    ],
    links: [{ label: 'Code', href: 'https://github.com/ShubhamBrody/HirePilot' }],
    accent: '#60a5fa',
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
    links: [{ label: 'Code', href: 'https://github.com/ShubhamBrody/autonomouseqa' }],
    accent: '#a78bfa',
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
    links: [{ label: 'Code', href: 'https://github.com/ShubhamBrody/AI-Trader-with-Orchestrator' }],
    accent: '#f59e0b',
  },
  {
    id: 'jarvis',
    name: 'JARVIS — Offline Voice Assistant',
    tagline: 'Local-first Windows assistant with a modular multi-agent brain.',
    year: '2025',
    stack: ['Python', 'Vosk', 'pyttsx3', 'pyautogui', 'pywin32'],
    highlights: [
      'Wake-word assistant that transcribes fully offline via Vosk and routes intents to 12+ ' +
        'specialized agents (apps, web search, media, files, system commands).',
      'Config-driven agent registration with safety confirmations gating destructive actions ' +
        'like delete, move and shutdown.',
    ],
    links: [{ label: 'Code', href: 'https://github.com/ShubhamBrody/JARVIS' }],
    accent: '#38bdf8',
  },
  {
    id: 'ai-file-manager',
    name: 'AI File Manager',
    tagline: 'Chat with your files — 16 cooperating agents managing every drive.',
    year: '2025',
    stack: ['Python', 'PySide6', 'Ollama', 'SQLite', 'ThreadPoolExecutor'],
    highlights: [
      'Natural-language file management across all drives — organize, dedupe, analyze storage and ' +
        'clean up — orchestrated by a 16-agent pipeline (Scanner, Classifier, Duplicate Detector…).',
      'Concurrent multi-threaded scanning with a TTL-based SQLite cache and safe Recycle-Bin ' +
        'operations; Ollama LLM with keyword fallback.',
    ],
    links: [{ label: 'Code', href: 'https://github.com/ShubhamBrody/AI-File-Manager' }],
    accent: '#fb7185',
  },
  {
    id: 'moviesmoother',
    name: 'MovieSmoother',
    tagline: 'GPU-accelerated video frame-interpolation desktop app (RIFE v4.25).',
    year: '2025',
    stack: ['Python', 'PyTorch', 'CUDA', 'FFmpeg (NVENC)', 'PySide6', 'PyAV'],
    highlights: [
      'Multiplies video FPS 2×/4×/8× and downscales 4K→2K using RIFE optical-flow interpolation ' +
        'on a 3-stage concurrent Decode → GPU → Encode pipeline.',
      'Preserves all audio, subtitle and chapter tracks with NVIDIA NVENC hardware encoding ' +
        '(HEVC/H.264/AV1) for RTX 20/30/40 GPUs.',
    ],
    links: [{ label: 'Code', href: 'https://github.com/ShubhamBrody/MovieSmoother' }],
    accent: '#fbbf24',
  },
  {
    id: 'ai-social-manager',
    name: 'AI Social Media Manager',
    tagline: 'Autopilot that creates and publishes content across 6+ networks.',
    year: '2025',
    stack: ['TypeScript', 'Fastify', 'Next.js', 'BullMQ', 'PostgreSQL', 'Prisma', 'Stripe'],
    highlights: [
      'Generates short-form videos, images, captions and hashtags, then schedules and publishes ' +
        'to Instagram, TikTok, Facebook, X, LinkedIn and Google Business.',
      'Multi-tenant with Stripe subscriptions and a BullMQ worker queue orchestrating parallel ' +
        'content generation and publishing.',
    ],
    links: [{ label: 'Code', href: 'https://github.com/ShubhamBrody/AI-Social-Media-Manager' }],
    accent: '#a3e635',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    icon: 'code',
    skills: ['Python', 'TypeScript', 'C/C++', 'Java', 'JavaScript', 'X++', 'SQL'],
  },
  {
    category: 'Backend & Systems',
    icon: 'server',
    skills: [
      'FastAPI',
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
    skills: ['Next.js', 'React', 'Fluent UI', 'Tailwind CSS', 'PySide6'],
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
      'Playwright',
      'CUDA',
    ],
  },
];

export const achievements: Achievement[] = [
  {
    id: 'leetcode',
    title: 'LeetCode Mastery',
    detail: 'Solved 875+ problems with a contest rating of 1800+.',
    metric: '875+',
  },
  {
    id: 'hackathon',
    title: 'Microsoft Hackathon Winner',
    detail:
      'Won the internal Microsoft hackathon for BugHealth360, the AI bug-triage platform, ' +
      'now adopted across 14 teams.',
    metric: '1st',
  },
  {
    id: 'scale',
    title: 'Enterprise Scale',
    detail: 'Shipped features serving 12,000+ enterprise tenants with zero regression.',
    metric: '12K+',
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
