export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  monogram: string;
  role: string;
  company: string;
  department: string;
  location: string;
  greeting: string;
  headline: string;
  subheadline: string;
  availability: {
    show: boolean;
    label: string;
  };
  resumeUrl: string;
  socials: SocialLinks;
  quickFacts: {
    label: string;
    value: string;
  }[];
}

export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ResponsibilityPillar {
  title: string;
  description: string;
}

export interface OperatingPrinciple {
  title: string;
  description: string;
}

export interface SystemItem {
  id: string;
  name: string;
  badge: string;
  description: string;
  icon: 'workflow' | 'cpu' | 'shield' | 'database' | 'book' | 'calendar';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface RoleEntry {
  title: string;
  company: string;
  period: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  tags?: string[];
}

/**
 * Edit this file to update all copy, systems, experience entries, and skills
 * across the entire site.
 */
export const profile: ProfileData = {
  name: 'Nicholas Marcionese',
  shortName: 'Nick Marcionese',
  monogram: '{NM}',
  role: 'Agentic Project Manager',
  company: 'MJH Life Sciences',
  department: 'Product & Engineering',
  location: 'Greater Philadelphia Area',
  greeting: 'Hello, my name is',
  headline:
    'I lead software delivery by running a fleet of AI coding agents the way a project manager runs a team.',
  subheadline:
    'Agentic Project Manager at MJH Life Sciences with 15+ years of web development experience. I scope the work, route it to the right agent and model, hold the quality gates, and ship to production.',
  availability: {
    show: false,
    label: 'Open to new opportunities',
  },
  resumeUrl: '/NickMarcionese_Resume.pdf',
  socials: {
    github: 'https://github.com/nmarcionese',
    linkedin: 'https://www.linkedin.com/in/nick-m-39504189/',
    email: 'nmarcionese@gmail.com',
  },
  quickFacts: [
    { label: 'role', value: 'Agentic Project Manager' },
    { label: 'company', value: 'MJH Life Sciences' },
    { label: 'experience', value: '15+ yrs Web Development' },
    { label: 'fleet', value: 'Up to 25 concurrent seats' },
    { label: 'location', value: 'Greater Philadelphia, PA' },
  ],
};

export const about = {
  paragraphs: [
    'My job moved from managing tickets to designing and operating the system that does the work. At MJH Life Sciences (Product & Engineering), I lead software delivery by coordinating parallel AI coding agents—scoping clean work, routing tasks by size and risk, enforcing quality gates, and shipping reliably to production.',
    'Backed by 15+ years of hands-on web development and team leadership, I bridge business owners, tech leads, and autonomous engineering workflows so complex multi-repo programs stay predictable, safe, and visibly on track.',
  ],
  metrics: [
    {
      value: '15+',
      label: 'Years Web Dev',
      detail: 'Hands-on engineering & delivery',
    },
    {
      value: '25',
      label: 'Concurrent Seats',
      detail: 'Guarded parallel agents on 1 workstation',
    },
    {
      value: 'Top Tier',
      label: 'AI Adoption',
      detail: 'Company AI-adoption scorecard',
    },
    {
      value: '100%',
      label: 'DB Dry Runs',
      detail: 'Preflight, rollback & verification',
    },
  ] satisfies HighlightMetric[],
  whatIDo: [
    {
      title: 'Run an AI engineering team',
      description:
        'Coordinate parallel agent "seats" (Claude and Codex) that each take a ticket, build it in an isolated git worktree, test it, and open a pull request. I make the decisions they can’t, and they do the building.',
    },
    {
      title: 'Turn work into agent-ready tickets',
      description:
        'Break epics into single-feature tickets with allowed paths, acceptance criteria, and an executable check so an agent can pick one up cold and finish it.',
    },
    {
      title: 'Route by size and risk',
      description:
        'Send large or risky work (database migrations, security, payments) to the most capable model, routine fixes to faster tiers, and admin to the lightest tier—keeping quality high and spend inside weekly budgets.',
    },
    {
      title: 'Hold the gates',
      description:
        'Nothing merges without automated security scans, CI, and a two-pass review (Codex finds issues, Claude verifies them). Production database changes require a preflight, a rolled-back dry run, and named human sign-off.',
    },
    {
      title: 'Keep stakeholders informed',
      description:
        'Write plain-language updates for business owners separate from technical decisions for tech leads, and publish live project timelines that agents keep current.',
    },
  ] satisfies ResponsibilityPillar[],
  principles: [
    {
      title: 'Decide once',
      description: 'Every decision gets recorded so no agent asks the same question twice.',
    },
    {
      title: 'Blockers first',
      description: 'Anything blocking people or dependent tickets moves straight to the front of the queue.',
    },
    {
      title: 'Done means live',
      description: 'Merged, deployed, verified, and closed—never marked complete ahead of production.',
    },
    {
      title: 'Humans approve outward actions',
      description: 'Messages to people, production writes, and deploys each require an explicit OK.',
    },
  ] satisfies OperatingPrinciple[],
  skillGroups: [
    {
      category: 'AI Agents & Orchestration',
      items: [
        'Claude Code (Opus, Sonnet, Haiku, Fable)',
        'OpenAI Codex',
        'Google Antigravity (Gemini)',
        'OpenRig',
        'Beads',
      ],
    },
    {
      category: 'Web & Platform Stack',
      items: ['Astro', 'React', 'TypeScript', 'Vercel', 'Supabase / Postgres', 'Sanity'],
    },
    {
      category: 'Delivery & Collaboration',
      items: ['GitHub', 'Jira', 'Microsoft Teams', 'Two-Pass PR Review', 'Migration Gates'],
    },
    {
      category: 'Core Engineering',
      items: ['JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'REST APIs'],
    },
  ] satisfies SkillGroup[],
};

export const systems: SystemItem[] = [
  {
    id: 'orchestrator',
    name: 'Orchestrator',
    badge: 'Scheduler',
    description:
      'A scheduler of small agents that dispatch work, shepherd PRs through review, clean up disk and stale tickets, watch for new production errors, and post a daily standup.',
    icon: 'workflow',
  },
  {
    id: 'rig-dispatch',
    name: 'Rig Dispatch',
    badge: 'Multi-Repo Queue',
    description:
      'Assigns queued tickets to free agent seats across repositories in strict priority order, enforcing memory, disk, and usage guards while routing review findings back as numbered fix rounds until a PR is clean.',
    icon: 'cpu',
  },
  {
    id: 'pr-shepherd',
    name: 'PR Shepherd & Two-Pass Reviewer',
    badge: 'Quality Gate',
    description:
      'Reviews every push with a two-pass workflow (Codex finds issues, Claude verifies them). Findings are graded P0–P4, and a PR becomes merge-ready only with zero P0/P1 issues.',
    icon: 'shield',
  },
  {
    id: 'migration-gate',
    name: 'Migration Gate',
    badge: 'Production Safety',
    description:
      'Enforces strict schema safety: no code that depends on a database change merges before that change passes preflight, a rolled-back dry run, verification, and named human sign-off in production.',
    icon: 'database',
  },
  {
    id: 'skills-library',
    name: 'Skills Library',
    badge: 'Reusable Playbooks',
    description:
      'Standardized playbooks for agents covering stakeholder comms, PR reviews, board refreshes, seat triage, sprint cleanup, smoke tests, and on-time delivery.',
    icon: 'book',
  },
  {
    id: 'live-project-boards',
    name: 'Live Project Boards',
    badge: 'Live Timelines',
    description:
      'Automatically generated rollout timelines across concurrent multi-repo programs, refreshed and republished whenever work lands.',
    icon: 'calendar',
  },
];

export const experience: RoleEntry[] = [
  {
    title: 'Agentic Project Manager',
    company: 'MJH Life Sciences',
    period: '2026 — Present',
    location: 'Cranbury, NJ · Product & Engineering',
    summary:
      'Leading software delivery by designing and operating an AI coding agent fleet across multiple concurrent programs and repositories.',
    highlights: [
      'Ranked in the top tier of the company’s AI-adoption scorecard.',
      'Ran up to 25 concurrent Claude and Codex agent seats on a single workstation with memory, disk, and weekly budget guards.',
      'Enforced dry-run, rollback, and verification gates on 100% of production database changes alongside two-pass P0–P4 PR reviews.',
      'Delivered multiple concurrent programs across repositories, each backed by automated, agent-maintained live rollout timelines.',
    ],
    tags: [
      'Claude Code',
      'OpenAI Codex',
      'Google Antigravity',
      'OpenRig',
      'Beads',
      'GitHub',
      'Vercel',
      'Supabase / Postgres',
      'Astro',
      'Sanity',
    ],
  },
  {
    title: 'Web Development, Team Lead',
    company: 'MJH Life Sciences',
    period: '2020 — 2025',
    location: 'Cranbury, NJ',
    summary:
      'Led web development initiatives and engineering delivery across MJH Life Sciences digital platforms prior to transitioning into Agentic Project Management.',
    tags: ['Web Development', 'Team Leadership', 'Product & Engineering'],
  },
  {
    title: 'Senior Creative Developer',
    company: 'Sizmek',
    period: 'November 2015 — March 2019',
    location: 'King of Prussia, PA',
    summary:
      'Built custom data-driven web and mobile HTML5 experiences on the largest independent buy-side advertising platform, serving major enterprise automotive accounts.',
    highlights: [
      'Served as Lead Developer on the Lexus account, consistently meeting rapid turnarounds with high visual and technical accuracy.',
      'Created reusable templates converting dynamic JSON feeds (Lexus List of Dealers) into end-frame HTML5 offers for geo-targeted, personalized campaigns.',
      'Connected HTML5 units to Sizmek’s Dynamic Content Optimization (DCO) platform across banners, polite loads, takeovers, and expandables.',
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'JSON Feeds', 'DCO'],
  },
  {
    title: 'Senior Creative Developer',
    company: 'Cofactor',
    period: 'July 2014 — November 2015',
    location: 'King of Prussia, PA',
    summary:
      'Engineered interactive HTML5 creative frameworks during PointRoll’s reorganization into Cofactor and subsequent acquisition by Sizmek.',
    highlights: [
      'Built core JavaScript objects and modular utilities to transition legacy advertising production workflows from Flash to modern HTML5.',
      'Key contributor to the automotive team handling $20M+ in annual advertising campaigns — a critical driver of Sizmek’s 2015 acquisition.',
    ],
    tags: ['JavaScript', 'HTML5 Migration', 'Creative Tech'],
  },
  {
    title: 'Senior Production Engineer, Team Lead',
    company: 'PointRoll',
    period: 'July 2012 — July 2014',
    location: 'King of Prussia, PA',
    summary:
      'Led production engineering workflows for high-volume automotive accounts, mentoring engineers and enforcing strict brand and QA standards.',
    tags: ['Team Leadership', 'QA Standards', 'Client Delivery'],
  },
  {
    title: 'Senior Production Engineer',
    company: 'PointRoll',
    period: 'July 2011 — July 2012',
    location: 'King of Prussia, PA',
    summary:
      'Owned complex multi-format campaign builds and cross-browser compatibility for enterprise digital media accounts.',
  },
  {
    title: 'Production Engineer',
    company: 'PointRoll',
    period: 'September 2009 — June 2011',
    location: 'King of Prussia, PA',
    summary:
      'Developed custom interactive web advertisements, rich media expandables, and dynamic creative templates.',
  },
  {
    title: 'Junior Production Engineer',
    company: 'PointRoll',
    period: 'June 2008 — September 2009',
    location: 'King of Prussia, PA',
    summary:
      'Started on the front-end production engineering team and earned four consecutive promotions through company growth and two acquisitions.',
  },
];

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'systems', label: 'Systems' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;
