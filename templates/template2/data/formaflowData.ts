import poster3dImg from '../../../src/assets/images/formaflow_poster_3d_1796799532915.jpg';
import productWorkspaceImg from '../../../src/assets/images/formaflow_product_workspace_1796799532782.jpg';
import solutionsCollabImg from '../../../src/assets/images/formaflow_solutions_collaboration_1796799533500.jpg';

export type FormaFlowPageKey =
  | 'home'
  | 'product'
  | 'solutions'
  | 'pricing'
  | 'contact';

export const FORMAFLOW_IMAGES = {
  poster3d: poster3dImg,
  productWorkspace: productWorkspaceImg,
  solutionsCollab: solutionsCollabImg,
} as const;

export interface WorkspaceTabSpec {
  id: 'overview' | 'tasks' | 'timeline';
  label: string;
  headline: string;
  summary: string;
  activeCycle: string;
  completionRate: number;
  tasks: Array<{
    id: string;
    title: string;
    owner: string;
    ownerInitials: string;
    status: 'On Track' | 'In Review' | 'Queued';
    due: string;
    done: boolean;
  }>;
  timelineMilestones: Array<{
    phase: string;
    window: string;
    progress: number;
    owner: string;
    tone: 'violet' | 'teal';
  }>;
  activityFeed: Array<{
    actor: string;
    action: string;
    time: string;
  }>;
}

export const WORKSPACE_TABS: WorkspaceTabSpec[] = [
  {
    id: 'overview',
    label: 'Project Overview',
    headline: 'Q4 Core Platform Release',
    summary:
      'Unified product specification, engineering sprint milestones, and cross-functional review status.',
    activeCycle: 'Cycle 14 · Week 3 of 4',
    completionRate: 78,
    tasks: [
      {
        id: 't-1',
        title: 'Finalize permission inheritance rules',
        owner: 'Elena K.',
        ownerInitials: 'EK',
        status: 'In Review',
        due: 'Thu',
        done: false,
      },
      {
        id: 't-2',
        title: 'Publish API webhook payload schema',
        owner: 'Marcus T.',
        ownerInitials: 'MT',
        status: 'On Track',
        due: 'Fri',
        done: true,
      },
      {
        id: 't-3',
        title: 'QA staging migration checklist',
        owner: 'Nadia P.',
        ownerInitials: 'NP',
        status: 'On Track',
        due: 'Mon',
        done: false,
      },
      {
        id: 't-4',
        title: 'Design system token alignment',
        owner: 'Jonas L.',
        ownerInitials: 'JL',
        status: 'Queued',
        due: 'Tue',
        done: false,
      },
    ],
    timelineMilestones: [
      { phase: 'Architecture & Scoping', window: 'Weeks 1–2', progress: 100, owner: 'Product', tone: 'teal' },
      { phase: 'Core Engine Build', window: 'Weeks 3–5', progress: 82, owner: 'Engineering', tone: 'violet' },
      { phase: 'Customer Pilot Rollout', window: 'Weeks 6–7', progress: 44, owner: 'Operations', tone: 'teal' },
    ],
    activityFeed: [
      { actor: 'Elena K.', action: 'moved Permission Rules to Design Review', time: '14m ago' },
      { actor: 'Marcus T.', action: 'completed Schema Verification step', time: '1h ago' },
      { actor: 'Nadia P.', action: 'updated Staging Rollout target date', time: '3h ago' },
    ],
  },
  {
    id: 'tasks',
    label: 'Task Management',
    headline: 'Cross-Team Execution Queue',
    summary:
      'Filter, assign, and unblock active deliverables across engineering, design, and operations.',
    activeCycle: '24 Active Items · 4 Owners',
    completionRate: 84,
    tasks: [
      {
        id: 't-5',
        title: 'Audit onboarding welcome checklist copy',
        owner: 'Claire V.',
        ownerInitials: 'CV',
        status: 'On Track',
        due: 'Today',
        done: true,
      },
      {
        id: 't-6',
        title: 'Configure automated weekly status digest',
        owner: 'Devon R.',
        ownerInitials: 'DR',
        status: 'In Review',
        due: 'Tomorrow',
        done: false,
      },
      {
        id: 't-7',
        title: 'Streamline keyboard shortcut map',
        owner: 'Jonas L.',
        ownerInitials: 'JL',
        status: 'On Track',
        due: 'Fri',
        done: true,
      },
      {
        id: 't-8',
        title: 'Prepare customer migration guide',
        owner: 'Nadia P.',
        ownerInitials: 'NP',
        status: 'Queued',
        due: 'Next Wed',
        done: false,
      },
    ],
    timelineMilestones: [
      { phase: 'Triage & Assignment', window: 'Mon–Tue', progress: 100, owner: 'Leads', tone: 'teal' },
      { phase: 'Implementation Sprint', window: 'Wed–Fri', progress: 74, owner: 'Squads', tone: 'violet' },
      { phase: 'Verification & Sign-off', window: 'Next Mon', progress: 35, owner: 'QA', tone: 'teal' },
    ],
    activityFeed: [
      { actor: 'Claire V.', action: 'closed Onboarding Copy Review', time: '22m ago' },
      { actor: 'Devon R.', action: 'linked Digest Rule #18 to Sprint 14', time: '2h ago' },
      { actor: 'Jonas L.', action: 'attached interactive shortcut matrix', time: '5h ago' },
    ],
  },
  {
    id: 'timeline',
    label: 'Timeline & Capacity',
    headline: 'Quarterly Delivery Roadmap',
    summary:
      'Balance team bandwidth against dependencies so critical launches stay predictable.',
    activeCycle: 'Q4 Horizon · 6 Workstreams',
    completionRate: 69,
    tasks: [
      {
        id: 't-9',
        title: 'Balance Q4 Design bandwidth across pods',
        owner: 'Jonas L.',
        ownerInitials: 'JL',
        status: 'On Track',
        due: 'Week 42',
        done: true,
      },
      {
        id: 't-10',
        title: 'Sequence security review before GA cutover',
        owner: 'Marcus T.',
        ownerInitials: 'MT',
        status: 'In Review',
        due: 'Week 43',
        done: false,
      },
      {
        id: 't-11',
        title: 'Lock enterprise partner briefing deck',
        owner: 'Claire V.',
        ownerInitials: 'CV',
        status: 'On Track',
        due: 'Week 44',
        done: false,
      },
      {
        id: 't-12',
        title: 'Archive Q3 retrospective action items',
        owner: 'Elena K.',
        ownerInitials: 'EK',
        status: 'Queued',
        due: 'Week 45',
        done: false,
      },
    ],
    timelineMilestones: [
      { phase: 'Design Lock', window: 'Oct 01 – Oct 24', progress: 100, owner: 'Design', tone: 'teal' },
      { phase: 'Platform Hardening', window: 'Oct 25 – Nov 18', progress: 68, owner: 'Platform', tone: 'violet' },
      { phase: 'General Availability', window: 'Nov 19 – Dec 06', progress: 28, owner: 'GTM', tone: 'teal' },
    ],
    activityFeed: [
      { actor: 'Marcus T.', action: 'flagged dependency between Auth & Audit Log', time: '40m ago' },
      { actor: 'Claire V.', action: 'shifted Partner Briefing by +2 days', time: '4h ago' },
      { actor: 'Elena K.', action: 'confirmed Q4 pod capacity allocation', time: '1d ago' },
    ],
  },
];

export interface CapabilitySpec {
  index: string;
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
}

export const FORMAFLOW_CAPABILITIES: CapabilitySpec[] = [
  {
    index: '01',
    id: 'project-management',
    title: 'Project Management',
    shortDesc:
      'Structure roadmaps, milestones, and nested deliverables without rigid spreadsheet clutter.',
    longDesc:
      'Organize complex multi-quarter initiatives into clear milestones, owners, and dependency graphs. Switch seamlessly between list, board, and timeline views while keeping a single source of truth.',
    highlights: [
      'Cross-project dependency mapping',
      'Instant board, list, and roadmap views',
      'Clear owner accountability and due windows',
    ],
    metricLabel: 'Illustrative Cycle Clarity',
    metricValue: '3 Views Synced',
  },
  {
    index: '02',
    id: 'workflow-automation',
    title: 'Workflow Automation',
    shortDesc:
      'Eliminate repetitive status chasing with deterministic routing rules and stage triggers.',
    longDesc:
      'Define quiet background rules that assign reviewers, advance stages when checklists complete, and notify stakeholders only when human decisions are required.',
    highlights: [
      'Trigger-based stage transitions',
      'Automated reviewer routing & handoffs',
      'Conditional approval checklists',
    ],
    metricLabel: 'Illustrative Manual Updates Saved',
    metricValue: '~6.5 hrs / wk',
  },
  {
    index: '03',
    id: 'team-collaboration',
    title: 'Team Collaboration',
    shortDesc:
      'Keep discussions, design reviews, and decisions anchored directly inside the work itself.',
    longDesc:
      'Replace fragmented chat threads with structured inline comments, contextual mentions, and decision logs linked permanently to each deliverable.',
    highlights: [
      'Threaded feedback attached to tasks',
      'Shared decision records and briefs',
      'Quiet focus mode with batched alerts',
    ],
    metricLabel: 'Illustrative Review Turnaround',
    metricValue: '2.1x Faster',
  },
  {
    index: '04',
    id: 'real-time-progress',
    title: 'Real-Time Progress',
    shortDesc:
      'Observe sprint momentum, blocked items, and milestone readiness at a single glance.',
    longDesc:
      'Live progress roll-ups calculate readiness across sub-tasks automatically so leads never have to assemble manual status slide decks before weekly syncs.',
    highlights: [
      'Automatic milestone completion roll-ups',
      'Early blocker & bottleneck surfacing',
      'Zero-effort weekly executive snapshots',
    ],
    metricLabel: 'Illustrative Status Accuracy',
    metricValue: 'Live Roll-Ups',
  },
  {
    index: '05',
    id: 'reports-analytics',
    title: 'Reports & Analytics',
    shortDesc:
      'Turn daily project activity into readable velocity trends and balanced team workload charts.',
    longDesc:
      'Inspect cycle completion rates, capacity distribution across squads, and historical delivery trends in clean, low-noise analytical views.',
    highlights: [
      'Sprint velocity & throughput curves',
      'Team capacity & workload balance',
      'Exportable milestone readiness summaries',
    ],
    metricLabel: 'Illustrative Reporting Cadence',
    metricValue: 'On-Demand',
  },
  {
    index: '06',
    id: 'centralized-workspace',
    title: 'Centralized Workspace',
    shortDesc:
      'Unify specs, timelines, files, and operational workflows inside one fast keyboard-first hub.',
    longDesc:
      'Every team member works from one calm, predictable workspace—with command-palette navigation, structured spaces, and consistent permissions.',
    highlights: [
      'Command-driven fast navigation',
      'Granular team & workspace permissions',
      'Unified specs, tasks, and timelines',
    ],
    metricLabel: 'Illustrative Tool Consolidation',
    metricValue: '1 Hub',
  },
];

export const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Plan',
    tagline: 'Frame scope, milestones, and ownership cleanly.',
    description:
      'Break ambiguous goals into structured phases, realistic capacity windows, and clear owners before execution begins.',
    artifacts: ['Quarterly Roadmap', 'Milestone Tree', 'Capacity Check'],
  },
  {
    step: '02',
    title: 'Collaborate',
    tagline: 'Align engineering, design, and operations in context.',
    description:
      'Keep specifications, inline review feedback, and automated handoffs anchored directly to the tasks moving forward.',
    artifacts: ['Contextual Threads', 'Automated Handoffs', 'Review Checkpoints'],
  },
  {
    step: '03',
    title: 'Deliver',
    tagline: 'Ship predictably with clear visibility at every stage.',
    description:
      'Track live completion velocity, catch timeline drift early, and close releases with documented learnings for the next cycle.',
    artifacts: ['Readiness Score', 'Velocity Snapshot', 'Release Log'],
  },
] as const;

export interface AnalyticsSeries {
  id: 'velocity' | 'completion' | 'workload';
  label: string;
  headlineStat: string;
  headlineSub: string;
  secondaryStat: string;
  secondarySub: string;
  bars: Array<{ label: string; value: number; target: number }>;
  distribution: Array<{ team: string; share: number; tone: 'violet' | 'teal' | 'slate' }>;
}

export const ANALYTICS_SERIES: Record<AnalyticsSeries['id'], AnalyticsSeries> = {
  velocity: {
    id: 'velocity',
    label: 'Cycle Velocity',
    headlineStat: '48 pts',
    headlineSub: 'Illustrative average sprint throughput',
    secondaryStat: '92%',
    secondarySub: 'On-schedule milestone delivery (Sample)',
    bars: [
      { label: 'W1', value: 62, target: 70 },
      { label: 'W2', value: 74, target: 72 },
      { label: 'W3', value: 68, target: 75 },
      { label: 'W4', value: 84, target: 78 },
      { label: 'W5', value: 89, target: 80 },
      { label: 'W6', value: 94, target: 82 },
    ],
    distribution: [
      { team: 'Core Engineering', share: 46, tone: 'violet' },
      { team: 'Product Design', share: 32, tone: 'teal' },
      { team: 'Operations & QA', share: 22, tone: 'slate' },
    ],
  },
  completion: {
    id: 'completion',
    label: 'Project Completion',
    headlineStat: '86%',
    headlineSub: 'Illustrative Q4 planned scope completed',
    secondaryStat: '3 days',
    secondarySub: 'Average review turnaround (Sample)',
    bars: [
      { label: 'Alpha', value: 100, target: 100 },
      { label: 'Core', value: 92, target: 90 },
      { label: 'Auth', value: 88, target: 85 },
      { label: 'Sync', value: 78, target: 80 },
      { label: 'Docs', value: 71, target: 70 },
      { label: 'Launch', value: 54, target: 50 },
    ],
    distribution: [
      { team: 'Completed Milestones', share: 64, tone: 'teal' },
      { team: 'In Active Review', share: 22, tone: 'violet' },
      { team: 'Scheduled Upcoming', share: 14, tone: 'slate' },
    ],
  },
  workload: {
    id: 'workload',
    label: 'Workload Balance',
    headlineStat: '78%',
    headlineSub: 'Illustrative healthy capacity utilization',
    secondaryStat: '0 pods',
    secondarySub: 'Over-allocated teams this week (Sample)',
    bars: [
      { label: 'Platform', value: 78, target: 80 },
      { label: 'Web App', value: 82, target: 80 },
      { label: 'Design', value: 72, target: 80 },
      { label: 'Mobile', value: 76, target: 80 },
      { label: 'Growth', value: 68, target: 80 },
      { label: 'Security', value: 74, target: 80 },
    ],
    distribution: [
      { team: 'Product Roadmap', share: 52, tone: 'violet' },
      { team: 'Maintenance & Reliability', share: 28, tone: 'teal' },
      { team: 'Discovery & Research', share: 20, tone: 'slate' },
    ],
  },
};

export const ILLUSTRATIVE_INTEGRATIONS = [
  {
    name: 'Source Repositories',
    role: 'Branch & pull-request status sync',
    category: 'Engineering',
  },
  {
    name: 'Team Messaging',
    role: 'Milestone digests & review alerts',
    category: 'Communication',
  },
  {
    name: 'Issue & Ticket Bridges',
    role: 'Two-way deliverable synchronization',
    category: 'Planning',
  },
  {
    name: 'Cloud Document Vaults',
    role: 'Spec previews linked to project stages',
    category: 'Documentation',
  },
  {
    name: 'CI / Release Pipelines',
    role: 'Deployment markers on product timelines',
    category: 'Automation',
  },
  {
    name: 'Calendar & Capacity',
    role: 'Sprint window & availability alignment',
    category: 'Scheduling',
  },
] as const;

export interface SolutionPersona {
  id: string;
  audience: string;
  headline: string;
  description: string;
  workflowExample: string;
  outcomes: string[];
  accentTone: 'violet' | 'teal';
}

export const SOLUTIONS_PERSONAS: SolutionPersona[] = [
  {
    id: 'startups',
    audience: 'Startups',
    headline: 'Move fast from zero to launch without process bloat.',
    description:
      'Give small founding teams a clean, shared space to organize product launches, track early customer feedback, and stay aligned without heavy enterprise overhead.',
    workflowExample: 'Idea Intake → Weekly Build Cycle → Public Launch Checklist',
    outcomes: [
      'Set up structured roadmaps in minutes',
      'Keep founders and builders looking at one priority list',
      'Scale workflows naturally as new hires join',
    ],
    accentTone: 'violet',
  },
  {
    id: 'product-teams',
    audience: 'Product Teams',
    headline: 'Connect product discovery directly to engineering execution.',
    description:
      'Bridge product managers, designers, and engineers with synchronized specs, cycle scopes, and real-time progress roll-ups across squads.',
    workflowExample: 'Spec Review → Design Handoff → Sprint Build → Release Readiness',
    outcomes: [
      'Eliminate manual status meetings across pods',
      'Spot cross-team dependencies days earlier',
      'Track milestone velocity across quarterly bets',
    ],
    accentTone: 'teal',
  },
  {
    id: 'agencies',
    audience: 'Agencies',
    headline: 'Deliver multi-client engagements with transparent milestones.',
    description:
      'Organize client deliverables, creative review rounds, and team capacity in separate spaces so nothing slips between kickoff and handover.',
    workflowExample: 'Discovery Brief → Concept Approval → Production → Client Handover',
    outcomes: [
      'Separate internal production from milestone overviews',
      'Track studio utilization across concurrent engagements',
      'Standardize repeatable delivery templates',
    ],
    accentTone: 'violet',
  },
  {
    id: 'growing-businesses',
    audience: 'Growing Businesses',
    headline: 'Standardize operational clarity across departments.',
    description:
      'Give marketing, operations, finance, and technology teams one coherent operating rhythm with clear ownership and predictable reporting.',
    workflowExample: 'Quarterly OKR Plan → Cross-Team Execution → Executive Digest',
    outcomes: [
      'Replace scattered spreadsheets with governed workflows',
      'Provide leadership with calm, accurate summaries',
      'Maintain role-based structure as headcount expands',
    ],
    accentTone: 'teal',
  },
];

export const ILLUSTRATIVE_TESTIMONIALS = [
  {
    quote:
      'Before FormaFlow, our weekly roadmap sync took forty minutes just to figure out which specs were actually ready. Now everyone opens one workspace and sees exact progress immediately.',
    author: 'Hannah Lindstrom',
    role: 'VP of Product, Northline Systems (Illustrative)',
  },
  {
    quote:
      'Our engineering and design squads stopped losing feedback across chat channels. Keeping approvals and timelines in a single obsidian workspace cut handoff friction in half.',
    author: 'Daniel Okafor',
    role: 'Head of Engineering, Meridian Cloud (Illustrative)',
  },
  {
    quote:
      'What stood out was restraint—FormaFlow gives our agency structured clarity across twelve active client tracks without forcing complex setup on new team members.',
    author: 'Claire Beaumont',
    role: 'Operations Director, Studio Kestrel (Illustrative)',
  },
] as const;

export interface PricingTier {
  id: 'starter' | 'pro' | 'business' | 'custom';
  name: string;
  audience: string;
  monthlyPrice: string;
  yearlyPrice: string;
  description: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

export const FORMAFLOW_PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For early teams & compact studios',
    monthlyPrice: '$18',
    yearlyPrice: '$14',
    description:
      'Core project organization, task views, and shared timelines for small teams building momentum.',
    ctaLabel: 'Select Starter',
    features: [
      'Up to 10 active workspace members',
      'Unlimited projects & task views',
      '30-day activity history',
      'Illustrative starter templates',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    audience: 'For scaling product & design teams',
    monthlyPrice: '$38',
    yearlyPrice: '$30',
    highlighted: true,
    description:
      'Automated workflow routing, cross-team roadmaps, and real-time analytics for shipping squads.',
    ctaLabel: 'Select Pro',
    features: [
      'Unlimited workspace members',
      'Workflow automation rules (up to 50)',
      'Live progress & workload analytics',
      'Priority support response',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    audience: 'For multi-squad organizations',
    monthlyPrice: '$76',
    yearlyPrice: '$60',
    description:
      'Portfolio-level capacity planning, granular access controls, and custom reporting pipelines.',
    ctaLabel: 'Select Business',
    features: [
      'Unlimited workflow automations',
      'Cross-department portfolio roll-ups',
      'Granular role & space permissions',
      'Dedicated onboarding session',
    ],
  },
  {
    id: 'custom',
    name: 'Custom',
    audience: 'For tailored enterprise governance',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    description:
      'Flexible deployment terms, dedicated security review, and bespoke workspace architecture.',
    ctaLabel: 'Contact Sales',
    features: [
      'Custom workspace architecture',
      'Audit trail & compliance documentation',
      'Dedicated solutions architect',
      'Custom billing & procurement',
    ],
  },
];

export const PRICING_COMPARISON_ROWS = [
  { feature: 'Workspace Members', starter: 'Up to 10', pro: 'Unlimited', business: 'Unlimited', custom: 'Unlimited' },
  { feature: 'Projects & Roadmaps', starter: 'Unlimited', pro: 'Unlimited', business: 'Portfolio-wide', custom: 'Custom Spaces' },
  { feature: 'Workflow Automations', starter: '5 rules', pro: '50 rules', business: 'Unlimited', custom: 'Unlimited + API' },
  { feature: 'Analytics & Workload', starter: 'Basic progress', pro: 'Velocity & Load', business: 'Executive Suite', custom: 'Custom BI Export' },
  { feature: 'Permissions & Audit', starter: 'Standard roles', pro: 'Team permissions', business: 'Granular RBAC', custom: 'Enterprise Audit' },
] as const;

export const FORMAFLOW_FAQS = [
  {
    question: 'How quickly can a team transition into FormaFlow?',
    answer:
      'Most teams organize their first active project and workflow stages in under twenty minutes using structured starter blueprints—without complex configuration or consultant onboarding.',
  },
  {
    question: 'Does FormaFlow replace both project boards and roadmap tools?',
    answer:
      'Yes. Tasks, milestone dependencies, timeline views, and progress analytics share one underlying model so updating a deliverable immediately reflects across roadmaps and reports.',
  },
  {
    question: 'Are the analytics and integrations shown here live or illustrative?',
    answer:
      'All dashboards, sample velocity metrics, and ecosystem connector diagrams in this template preview are local interactive demonstrations designed to showcase the FormaFlow interface.',
  },
  {
    question: 'Can different teams customize their own workflow stages?',
    answer:
      'Each workspace space—whether engineering, design, or operations—can tailor its own stage definitions, review gates, and automated routing triggers while keeping unified company reporting.',
  },
  {
    question: 'How does the illustrative yearly billing option work?',
    answer:
      'Switching the pricing toggle to Yearly demonstrates an illustrative 20% annual rate reduction compared to monthly billing, updating every plan calculation cleanly in the browser.',
  },
  {
    question: 'Is keyboard navigation supported across the interface?',
    answer:
      'FormaFlow is designed around focus-visible keyboard navigation, accessible accordion controls, and clean tab patterns across desktop and compact mobile layouts.',
  },
] as const;
