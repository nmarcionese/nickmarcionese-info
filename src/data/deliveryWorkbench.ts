export type RiskTier = 'high' | 'standard' | 'low';

export interface PipelineStageDetail {
  id: 'ticket' | 'router' | 'dispatch' | 'review' | 'gate' | 'live';
  step: string;
  label: string;
  system: string;
  statusText: string;
  summary: string;
  guardrails: string[];
  humanGate: string;
}

export interface DeliveryScenario {
  id: string;
  title: string;
  shortLabel: string;
  riskTier: RiskTier;
  riskLabel: string;
  modelRoute: string;
  budgetProfile: string;
  seatMode: string;
  reviewPolicy: string;
  migrationGate: 'Required' | 'Skipped (No DDL)';
  humanApproval: string;
  ticketSpec: {
    id: string;
    epic: string;
    allowedPaths: string[];
    acceptanceCriteria: string[];
    executableCheck: string;
    maxFixRounds: number;
  };
  stages: PipelineStageDetail[];
}

export const deliveryScenarios: DeliveryScenario[] = [
  {
    id: 'db-migration',
    title: 'Production DB Migration',
    shortLabel: 'DB Migration',
    riskTier: 'high',
    riskLabel: 'High Risk',
    modelRoute: 'Frontier Tier (Claude Opus + Codex)',
    budgetProfile: 'Reserved high-risk budget',
    seatMode: 'Isolated git worktree · Priority P0',
    reviewPolicy: 'Two-pass (Codex find → Claude verify) · P0/P1 = 0',
    migrationGate: 'Required',
    humanApproval: 'Named human sign-off before prod apply & merge',
    ticketSpec: {
      id: 'MJH-412',
      epic: 'Multi-Repo Auth & Entitlements Rollout',
      allowedPaths: [
        'supabase/migrations/202604_add_org_roles.sql',
        'packages/db/src/schema/orgRoles.ts',
        'packages/db/tests/orgRoles.migration.test.ts',
      ],
      acceptanceCriteria: [
        'Additive migration supports zero-downtime deploy with backwards-compatible reads',
        'Preflight check passes against staging snapshot with zero lock timeouts',
        'Rolled-back dry run restores prior schema state cleanly',
      ],
      executableCheck: 'npm run db:preflight && npm run db:dry-run-rollback && npm test',
      maxFixRounds: 3,
    },
    stages: [
      {
        id: 'ticket',
        step: '01',
        label: 'Agent-Ready Ticket',
        system: 'Beads / Jira',
        statusText: 'Scoped with strict path boundaries',
        summary:
          'Epic is sliced into a single schema-only ticket with explicit allowed paths, rollback criteria, and an executable verification command so an agent can pick it up cold.',
        guardrails: [
          'Dependent app code is blocked into a separate downstream ticket',
          'Allowed paths prevent stray edits outside migration & schema files',
        ],
        humanGate: 'PM signs off on scope & risk classification before queuing.',
      },
      {
        id: 'router',
        step: '02',
        label: 'Risk & Model Router',
        system: 'Orchestrator',
        statusText: 'Routed → Frontier Tier',
        summary:
          'High-risk database changes automatically route to the most capable frontier model tier rather than fast/economy models, protecting data integrity.',
        guardrails: [
          'Enforces weekly model budget guard before dispatching frontier seat',
          'Logs routing decision once so downstream agents inherit context',
        ],
        humanGate: 'Automatic routing under pre-approved risk policy.',
      },
      {
        id: 'dispatch',
        step: '03',
        label: 'Rig Dispatch',
        system: 'OpenRig (≤25 Seats)',
        statusText: 'Isolated git worktree active',
        summary:
          'Dispatches the ticket to an available coding seat in strict priority order inside a clean git worktree, bounded by workstation memory, disk, and usage guards.',
        guardrails: [
          'Worktree isolation prevents cross-ticket file collisions',
          'Executable check must pass locally before PR is opened',
        ],
        humanGate: 'Autonomous execution inside local sandboxed worktree.',
      },
      {
        id: 'review',
        step: '04',
        label: 'Two-Pass Review',
        system: 'PR Shepherd',
        statusText: 'Codex find → Claude verify',
        summary:
          'Every push triggers CI, automated security scans, and a two-pass review: Codex flags candidate issues, Claude verifies them and grades P0–P4. Findings loop back as numbered fix rounds.',
        guardrails: [
          'PR is blocked from merge if any P0 or P1 finding remains',
          'Numbered fix rounds prevent infinite review churn',
        ],
        humanGate: 'Tech lead notified only for architectural ambiguity.',
      },
      {
        id: 'gate',
        step: '05',
        label: 'Migration Gate',
        system: 'Migration Gate',
        statusText: 'Preflight + dry run required',
        summary:
          'No code depending on a database change can merge until the migration passes preflight, completes a rolled-back dry run, and is applied and verified in production.',
        guardrails: [
          'Hard dependency block on downstream feature PRs until DB is live',
          'Rollback script verified prior to production execution',
        ],
        humanGate: 'Mandatory named human sign-off before any production DB write.',
      },
      {
        id: 'live',
        step: '06',
        label: 'Live & Board Sync',
        system: 'Live Project Boards',
        statusText: 'Verified in prod → Board updated',
        summary:
          'Once applied, deployed, and smoke-tested in production, the ticket closes as live, downstream tickets unblock automatically, and rollout timelines republish.',
        guardrails: [
          'Done means live: never marked closed ahead of prod verification',
          'Error watcher monitors post-deploy telemetry for regressions',
        ],
        humanGate: 'Explicit human OK before stakeholder update is posted.',
      },
    ],
  },
  {
    id: 'security-payments',
    title: 'Security / Payments Fix',
    shortLabel: 'Security & Payments',
    riskTier: 'high',
    riskLabel: 'High Risk',
    modelRoute: 'Frontier Tier (Claude Opus + Codex)',
    budgetProfile: 'High-assurance review allocation',
    seatMode: 'Isolated git worktree · Blockers First',
    reviewPolicy: 'Two-pass + security scan · P0/P1 = 0',
    migrationGate: 'Skipped (No DDL)',
    humanApproval: 'Explicit human approval on merge, deploy & comms',
    ticketSpec: {
      id: 'MJH-438',
      epic: 'Checkout Webhook Hardening',
      allowedPaths: [
        'apps/web/src/api/webhooks/billing.ts',
        'apps/web/src/lib/signature.ts',
        'apps/web/tests/webhooks/billing.spec.ts',
      ],
      acceptanceCriteria: [
        'Rejects missing or invalid HMAC signatures with HTTP 401 and constant-time compare',
        'Enforces idempotency key check so replayed webhook events never double-charge',
        'Regression suite covers expired timestamps and malformed payloads',
      ],
      executableCheck: 'npm run test:security && npm run typecheck',
      maxFixRounds: 3,
    },
    stages: [
      {
        id: 'ticket',
        step: '01',
        label: 'Agent-Ready Ticket',
        system: 'Beads / Jira',
        statusText: 'Blocker promoted to front of queue',
        summary:
          'Security and payment tickets jump to the front of the queue with tight path constraints, explicit negative test cases, and deterministic pass/fail checks.',
        guardrails: [
          'Explicit security acceptance criteria prevent superficial patches',
          'Secrets and env files excluded from agent allowed paths',
        ],
        humanGate: 'Human validates threat model & acceptance tests up front.',
      },
      {
        id: 'router',
        step: '02',
        label: 'Risk & Model Router',
        system: 'Orchestrator',
        statusText: 'Routed → Frontier Tier',
        summary:
          'Any ticket touching auth, billing, or public webhooks routes to the frontier reasoning tier for deep edge-case coverage.',
        guardrails: [
          'Prevents downgrading security-scoped tickets to economy models',
          'Attaches security review skill playbook automatically',
        ],
        humanGate: 'Automatic escalation for security/payment paths.',
      },
      {
        id: 'dispatch',
        step: '03',
        label: 'Rig Dispatch',
        system: 'OpenRig (≤25 Seats)',
        statusText: 'Dedicated worktree · Tests passing',
        summary:
          'Seat builds the patch in an isolated git worktree, writes regression tests for replay/tampering vectors, and verifies CI locally before pushing.',
        guardrails: [
          'Resource guards keep workstation CPU, RAM, and disk stable',
          'Zero network side-effects against live billing endpoints',
        ],
        humanGate: 'Autonomous build & local test execution.',
      },
      {
        id: 'review',
        step: '04',
        label: 'Two-Pass Review',
        system: 'PR Shepherd',
        statusText: 'Security scan + P0–P4 grading',
        summary:
          'Automated SAST/secret scanning runs alongside Codex issue discovery and Claude verification. Any P0/P1 finding triggers an immediate numbered fix round.',
        guardrails: [
          'Independent second-model verification eliminates single-model blind spots',
          'Blocks merge until CI, security scan, and P0/P1 = 0 all pass',
        ],
        humanGate: 'Tech lead reviews verified security diff before merge.',
      },
      {
        id: 'gate',
        step: '05',
        label: 'Release Gate',
        system: 'CI / Vercel Preview',
        statusText: 'Preview smoke test verified',
        summary:
          'No schema migration needed; change is validated on an isolated preview deployment with webhook smoke tests before production promotion.',
        guardrails: [
          'Preview environment verifies 401/200 paths end-to-end',
          'Rollback deployment commit pinned prior to release',
        ],
        humanGate: 'Explicit human approval required for production deploy.',
      },
      {
        id: 'live',
        step: '06',
        label: 'Live & Board Sync',
        system: 'Orchestrator + Boards',
        statusText: 'Deployed · Error watcher green',
        summary:
          'Production deploy is verified via smoke tests and error-watcher monitoring; plain-language summary is drafted for stakeholders and timeline refreshes.',
        guardrails: [
          'Automated error watcher alerts on any new 5xx or webhook spikes',
          'Decision log updated so future agents reuse signature helpers',
        ],
        humanGate: 'Human approves outward stakeholder message before send.',
      },
    ],
  },
  {
    id: 'ui-feature',
    title: 'Feature / UI Ticket',
    shortLabel: 'Feature / UI',
    riskTier: 'standard',
    riskLabel: 'Standard Risk',
    modelRoute: 'Balanced Tier (Claude Sonnet / Codex)',
    budgetProfile: 'High-throughput weekly budget',
    seatMode: 'Parallel worktree seat · Standard queue',
    reviewPolicy: 'Two-pass (Codex → Claude) · P0/P1 = 0',
    migrationGate: 'Skipped (No DDL)',
    humanApproval: 'Human OK on production deploy',
    ticketSpec: {
      id: 'MJH-509',
      epic: 'Astro Editorial Hub Refresh',
      allowedPaths: [
        'apps/portal/src/components/ArticleFilters.astro',
        'apps/portal/src/lib/sanityQueries.ts',
        'apps/portal/tests/filters.spec.ts',
      ],
      acceptanceCriteria: [
        'Topic & specialty filters sync cleanly with URL query parameters',
        'Mobile viewport (390px) shows zero horizontal overflow and keyboard focus order',
        'Sanity GROQ query uses indexed projection with <150ms response',
      ],
      executableCheck: 'npm run typecheck && npm run build && npm run test:e2e',
      maxFixRounds: 2,
    },
    stages: [
      {
        id: 'ticket',
        step: '01',
        label: 'Agent-Ready Ticket',
        system: 'Beads / Jira',
        statusText: 'One-feature slice ready',
        summary:
          'Feature work is scoped to a single component/query boundary with concrete visual, accessibility, and build checks attached.',
        guardrails: [
          'Prevents multi-feature scope creep inside a single PR',
          'Includes exact Sanity schema & component references',
        ],
        humanGate: 'PM prioritizes ticket in strict queue order.',
      },
      {
        id: 'router',
        step: '02',
        label: 'Risk & Model Router',
        system: 'Orchestrator',
        statusText: 'Routed → Balanced Tier',
        summary:
          'Routine feature and UI builds route to fast, high-efficiency coding models so 20+ seats can run in parallel well inside weekly usage budgets.',
        guardrails: [
          'Auto-escalates to frontier tier if fix rounds exceed threshold',
          'Keeps token spend predictable across concurrent repos',
        ],
        humanGate: 'Automatic routing by ticket size & risk tag.',
      },
      {
        id: 'dispatch',
        step: '03',
        label: 'Rig Dispatch',
        system: 'OpenRig (≤25 Seats)',
        statusText: 'Parallel seat executing',
        summary:
          'Picked up automatically by the next free seat in a dedicated git worktree while sibling seats deliver other repos concurrently.',
        guardrails: [
          'Memory, disk, and concurrency caps protect workstation stability',
          'Typecheck + build + e2e checks run before opening PR',
        ],
        humanGate: 'Autonomous build, test, and PR creation.',
      },
      {
        id: 'review',
        step: '04',
        label: 'Two-Pass Review',
        system: 'PR Shepherd',
        statusText: 'Codex + Claude verified clean',
        summary:
          'Two-pass review catches edge cases, accessibility gaps, and query regressions. Review findings return to the seat as numbered fix rounds until P0/P1 = 0.',
        guardrails: [
          'Zero P0/P1 findings required before marking merge-ready',
          'Stale PRs and orphaned worktrees cleaned automatically',
        ],
        humanGate: 'Zero noise to humans unless blocked or ready to ship.',
      },
      {
        id: 'gate',
        step: '05',
        label: 'Preview & Smoke Gate',
        system: 'Vercel + Skills Library',
        statusText: 'Preview URL smoke-tested',
        summary:
          'Vercel preview builds automatically and runs the reusable smoke-test skill across desktop and mobile viewports.',
        guardrails: [
          'No database migration gate needed (zero schema changes)',
          'Smoke test verifies rendered routes and zero console errors',
        ],
        humanGate: 'Human approves production release.',
      },
      {
        id: 'live',
        step: '06',
        label: 'Live & Board Sync',
        system: 'Live Project Boards',
        statusText: 'Shipped → Rollout board live',
        summary:
          'PR merges, deploys to Vercel production, verifies live, and triggers an automatic refresh of the shared rollout timeline.',
        guardrails: [
          'Timeline updates reflect actual shipped production state',
          'Daily standup summary includes completed milestone',
        ],
        humanGate: 'Business owner update reviewed before posting to Teams.',
      },
    ],
  },
  {
    id: 'ops-admin',
    title: 'Board Refresh & Sprint Triage',
    shortLabel: 'Ops & Admin',
    riskTier: 'low',
    riskLabel: 'Low Risk',
    modelRoute: 'Light Tier (Claude Haiku / Fable)',
    budgetProfile: 'Minimal token footprint',
    seatMode: 'Scheduled micro-agent · Read-only / Draft',
    reviewPolicy: 'Schema validation + human approval on sends',
    migrationGate: 'Skipped (No DDL)',
    humanApproval: 'Human approves all outward stakeholder messages',
    ticketSpec: {
      id: 'OPS-daily',
      epic: 'Automated Program Hygiene & Standup',
      allowedPaths: [
        'boards/rollout-timeline.json',
        'reports/daily-standup-draft.md',
      ],
      acceptanceCriteria: [
        'Reconciles merged PRs across active repos against Jira milestones',
        'Flags blocked tickets and stale seats older than 4 hours',
        'Drafts separate plain-language business update and tech-lead decision queue',
      ],
      executableCheck: 'npm run board:validate && npm run links:check',
      maxFixRounds: 1,
    },
    stages: [
      {
        id: 'ticket',
        step: '01',
        label: 'Playbook Trigger',
        system: 'Skills Library',
        statusText: 'Scheduled skill playbook',
        summary:
          'Standardized skills from the library handle recurring operations: seat triage, sprint cleanup, board refreshes, and daily standup drafting.',
        guardrails: [
          'Deterministic playbook steps avoid ad-hoc prompt drift',
          'Strict read-only access to production systems',
        ],
        humanGate: 'Playbook boundaries authored and versioned by PM.',
      },
      {
        id: 'router',
        step: '02',
        label: 'Risk & Model Router',
        system: 'Orchestrator',
        statusText: 'Routed → Lightest Tier',
        summary:
          'Admin, triage, and summary tasks route to the fastest, lowest-cost model tier, preserving weekly frontier quota for high-risk engineering.',
        guardrails: [
          'Caps token usage on recurring scheduled runs',
          'Zero frontier budget spent on routine operational hygiene',
        ],
        humanGate: 'Automatic light-tier routing.',
      },
      {
        id: 'dispatch',
        step: '03',
        label: 'Micro-Agent Run',
        system: 'Orchestrator',
        statusText: 'Disk, seats & PRs audited',
        summary:
          'Lightweight scheduled agent inspects repo PR state, cleans stale git worktrees and disk space, and collects blocker statuses across programs.',
        guardrails: [
          'Never force-deletes active seats or uncommitted branches',
          'Completes in seconds with strict timeout ceilings',
        ],
        humanGate: 'Autonomous internal hygiene run.',
      },
      {
        id: 'review',
        step: '04',
        label: 'Output Validation',
        system: 'Board Validator',
        statusText: 'Timeline schema verified',
        summary:
          'Validates timeline dates, ticket links, and separates plain-language stakeholder updates from engineering-only technical decisions.',
        guardrails: [
          'Verifies every "Done" item maps to a live, deployed commit',
          'Prevents raw technical jargon from leaking into executive summaries',
        ],
        humanGate: 'Draft queued for PM review.',
      },
      {
        id: 'gate',
        step: '05',
        label: 'Outward Comms Gate',
        system: 'HITL Gate',
        statusText: 'Awaiting human OK',
        summary:
          'Following the "Humans approve outward actions" rule, all Teams updates and external stakeholder messages pause for explicit sign-off.',
        guardrails: [
          'Hard block on unapproved messages to people',
          'Highlights blockers first at the top of the brief',
        ],
        humanGate: 'Mandatory human OK before posting to Microsoft Teams.',
      },
      {
        id: 'live',
        step: '06',
        label: 'Board Published',
        system: 'Live Project Boards',
        statusText: 'Live timeline current',
        summary:
          'Approved standup posts cleanly to stakeholders and live multi-repo project boards reflect real-time rollout progress.',
        guardrails: [
          'Recorded decisions feed back into agent context ("Decide once")',
          'Full audit trail retained across sprints',
        ],
        humanGate: 'Confirmed sent by human operator.',
      },
    ],
  },
];
