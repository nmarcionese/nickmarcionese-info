export interface BlogSectionBlock {
  heading: string;
  body: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface UpgradeTrack {
  area: string;
  status: 'Active' | 'Planned' | 'Baseline';
  current: string;
  nextUpgrade: string;
  notes: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: 'Interactive Walkthrough' | 'Upgrades & Field Notes';
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
  includeWorkbench?: boolean;
  sections: BlogSectionBlock[];
  upgradeTracks?: UpgradeTrack[];
}

/**
 * Edit this file to add new Field Notes or update your work-PC
 * Orchestrator / Rig Dispatch / Workflow upgrade entries.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: 'agentic-delivery-control-plane',
    title: 'Inside the Agentic Delivery Control Plane',
    subtitle:
      'How I scope agent-ready tickets, route work by size and risk, enforce two-pass reviews and DB migration gates, and run up to 25 concurrent coding seats on one workstation.',
    category: 'Interactive Walkthrough',
    date: '2026',
    readTime: 'Interactive · 5 min read',
    tags: [
      'Orchestrator',
      'Rig Dispatch',
      'Two-Pass Review',
      'Migration Gate',
      'Model Routing',
    ],
    featured: true,
    includeWorkbench: true,
    sections: [
      {
        heading: 'From Managing Tickets to Operating a Delivery System',
        body: [
          'Running a fleet of AI coding agents is not about prompting harder—it is about designing deterministic rails around non-deterministic builders. Each agent seat works inside an isolated git worktree, picks up a tightly scoped ticket, runs executable checks, and opens a pull request.',
          'My job as an Agentic Project Manager is to make the decisions agents cannot: slicing epics cleanly, setting path and risk boundaries, allocating frontier vs. economy model budgets, and holding strict human-in-the-loop gates before production writes or outward communication.',
        ],
      },
      {
        heading: 'Why Two-Pass Reviews and Migration Gates Matter',
        body: [
          'Single-model self-review misses subtle edge cases. Every push goes through CI, automated security scans, and a two-pass review where Codex surfaces candidate issues and Claude verifies and grades them from P0 to P4. Nothing is merge-ready until P0 and P1 counts hit zero.',
          'For schema changes, the Migration Gate enforces a hard ordering invariant: no application code depending on a database change merges until the migration passes preflight, completes a rolled-back dry run, and is applied and verified in production with named human sign-off.',
        ],
        callout: {
          label: 'Operating Rule',
          text: 'Decide once, put blockers first, treat "done" as live and verified in production, and require explicit human approval for every outward action.',
        },
      },
    ],
  },
  {
    slug: 'orchestrator-rig-workflow-upgrades',
    title: 'Upgrading Orchestrator, Rig Dispatch & Agentic Workflows',
    subtitle:
      'Living field notes tracking architecture upgrades, stability guards, and workflow refinements across the work-PC agent fleet.',
    category: 'Upgrades & Field Notes',
    date: '2026 · Living Log',
    readTime: 'Field Notes',
    tags: ['Orchestrator', 'OpenRig', 'Beads', 'Skills Library', 'Workstation Ops'],
    sections: [
      {
        heading: 'Purpose of This Upgrade Log',
        body: [
          'Operating up to 25 concurrent Claude Code and OpenAI Codex seats on a single workstation surfaces real operational constraints quickly—memory pressure, disk bloat from stale worktrees, weekly token budget pacing, and review-round churn.',
          'This living page tracks what is currently running in production and the targeted upgrades planned or underway across Orchestrator, Rig Dispatch, PR Shepherd, and the Skills Library.',
        ],
        callout: {
          label: 'Living Document',
          text: 'Updated continuously as Orchestrator, Rig Dispatch, and work-PC fleet guardrails evolve in production.',
        },
      },
      {
        heading: 'Core Design Constraints for Every Upgrade',
        body: [
          'Every change to the fleet follows the same discipline applied to product code:',
        ],
        bullets: [
          'Never trade safety gates (P0/P1 review, DB dry runs, human sign-off) for raw throughput.',
          'Keep workstation memory, disk, and weekly model-usage guards enforced automatically before spawning new seats.',
          'Encode repeatable fixes into reusable Skills Library playbooks so lessons learned once apply across every repo.',
          'Record architectural decisions once so agents inherit them cleanly without re-asking.',
        ],
      },
    ],
    upgradeTracks: [
      {
        area: 'Orchestrator & Scheduling',
        status: 'Active',
        current:
          'Scheduled micro-agents dispatch work, shepherd PRs, clean stale tickets/disk, watch production errors, and draft daily standups.',
        nextUpgrade:
          'Add tighter health telemetry, faster stuck-seat detection, and priority-aware standup digests.',
        notes: 'Focus: reducing idle seat gaps and tightening morning standup signal-to-noise.',
      },
      {
        area: 'Rig Dispatch & Worktree Guards',
        status: 'Active',
        current:
          'Strict priority multi-repo dispatch up to 25 concurrent seats with memory, disk, and weekly budget guards plus numbered fix rounds.',
        nextUpgrade:
          'Refine dynamic concurrency throttling and automated post-merge worktree reclamation.',
        notes: 'Focus: holding peak 25-seat concurrency steady under memory, disk, and budget caps.',
      },
      {
        area: 'PR Shepherd & Two-Pass Review',
        status: 'Baseline',
        current:
          'Automated CI + security scan + Codex discovery → Claude verification with P0–P4 severity grading (P0/P1 = 0 to merge).',
        nextUpgrade:
          'Track fix-round convergence metrics and reduce duplicate findings across multi-push PRs.',
        notes: 'Focus: faster convergence to P0/P1 = 0 with fewer review-round retries.',
      },
      {
        area: 'Skills Library & Live Project Boards',
        status: 'Planned',
        current:
          'Playbooks for stakeholder comms, PR reviews, board refreshes, seat triage, sprint cleanup, smoke tests, and on-time delivery.',
        nextUpgrade:
          'Expand playbooks for cross-repo dependency tracking and automated pre-deploy smoke verification.',
        notes: 'Focus: expanding reusable agent skills across multi-repo release pipelines.',
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
