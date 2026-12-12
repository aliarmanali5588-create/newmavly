export const ADMIN_ROUTES = {
  auth: '/adminsh/auth',
  overview: '/adminsh/dashboard',
  users: '/adminsh/dashboard/users',
  payments: '/adminsh/dashboard/payments',
  controls: '/adminsh/dashboard/controls',
  generationHealth: '/adminsh/dashboard/generation-health',
  activity: '/adminsh/dashboard/activity',
} as const;

export type AdminRoute = (typeof ADMIN_ROUTES)[keyof typeof ADMIN_ROUTES];
export type AdminDashboardRoute = Exclude<AdminRoute, typeof ADMIN_ROUTES.auth>;

export interface AdminSession {
  id: string;
  name: string;
  email: string;
  initials: string;
  roleLabel: string;
  signedInAt: string;
}

/* -------------------------------------------------------------------------- */
/* Mavly Plan Source of Truth (Synced with PricingSection.tsx)                */
/* -------------------------------------------------------------------------- */
export type MavlyPlanTier = 'Free' | 'Starter' | 'Pro' | 'Agency' | 'Custom';

export interface AdminPlanDefinition {
  id: MavlyPlanTier;
  name: MavlyPlanTier;
  monthlyUsdLabel: string;
  yearlyMonthlyUsdLabel: string;
  summary: string;
  isPaid: boolean;
}

export const ADMIN_MAVLY_PLANS: readonly AdminPlanDefinition[] = [
  {
    id: 'Free',
    name: 'Free',
    monthlyUsdLabel: '$0 / mo',
    yearlyMonthlyUsdLabel: '$0 / mo',
    summary: 'Unpaid trial workspace access prior to selecting a plan.',
    isPaid: false,
  },
  {
    id: 'Starter',
    name: 'Starter',
    monthlyUsdLabel: '$19 / mo',
    yearlyMonthlyUsdLabel: '$15.20 / mo billed yearly',
    summary: 'For turning early ideas into structured websites.',
    isPaid: true,
  },
  {
    id: 'Pro',
    name: 'Pro',
    monthlyUsdLabel: '$29 / mo',
    yearlyMonthlyUsdLabel: '$23.20 / mo billed yearly',
    summary: 'For builders refining layouts, tokens, and source code.',
    isPaid: true,
  },
  {
    id: 'Agency',
    name: 'Agency',
    monthlyUsdLabel: '$59 / mo',
    yearlyMonthlyUsdLabel: '$47.20 / mo billed yearly',
    summary: 'For teams crafting multiple client-ready systems.',
    isPaid: true,
  },
  {
    id: 'Custom',
    name: 'Custom',
    monthlyUsdLabel: 'Custom pricing',
    yearlyMonthlyUsdLabel: 'Custom annual agreement',
    summary: 'Tailored to an organization’s specific requirements.',
    isPaid: true,
  },
] as const;

export const PLAN_RANK: Record<MavlyPlanTier, number> = {
  Free: 0,
  Starter: 1,
  Pro: 2,
  Agency: 3,
  Custom: 4,
};

/* -------------------------------------------------------------------------- */
/* Reporting Periods & Analytics Sample Data                                  */
/* -------------------------------------------------------------------------- */
export type ReportingPeriodId = '7d' | '30d' | '3m' | '6m' | '1y';

export const REPORTING_PERIODS: readonly {
  id: ReportingPeriodId;
  label: string;
  shortLabel: string;
  comparisonLabel: string;
}[] = [
  {
    id: '7d',
    label: 'Last 7 Days',
    shortLabel: '7D',
    comparisonLabel: 'vs previous 7 days',
  },
  {
    id: '30d',
    label: 'Last 30 Days',
    shortLabel: '30D',
    comparisonLabel: 'vs previous 30 days',
  },
  {
    id: '3m',
    label: 'Last 3 Months',
    shortLabel: '3M',
    comparisonLabel: 'vs previous 3 months',
  },
  {
    id: '6m',
    label: 'Last 6 Months',
    shortLabel: '6M',
    comparisonLabel: 'vs previous 6 months',
  },
  {
    id: '1y',
    label: 'Last 1 Year',
    shortLabel: '1Y',
    comparisonLabel: 'vs previous 12 months',
  },
];

export interface RevenuePoint {
  dateLabel: string;
  usdGross: number;
  usdRefunds: number;
  usdNet: number;
  inrGross: number;
  inrRefunds: number;
  inrNet: number;
}

export interface PeriodRevenueSummary {
  gross: number;
  refunds: number;
  net: number;
  deltaPercent: string;
  successfulTx: number;
  failedOrRefundedTx: number;
}

export interface PeriodAnalyticsSnapshot {
  periodId: ReportingPeriodId;
  /** False when the payment source is not installed or cannot be read. */
  available?: boolean;
  /** False when the bucketed revenue series cannot be read. */
  seriesAvailable?: boolean;
  unavailableReason?: string;
  usd: PeriodRevenueSummary;
  inr: PeriodRevenueSummary;
  newUsers: number;
  newUsersDelta: string;
  paidSubscribersDelta: string;
  series: RevenuePoint[];
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/* -------------------------------------------------------------------------- */
/* Users & Plan Management Sample Data                                        */
/* -------------------------------------------------------------------------- */
export type AdminUserStatus = 'Active' | 'Suspended';

export interface AdminDemoUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  plan: MavlyPlanTier;
  credits: number;
  joinedDate: string; // YYYY-MM-DD
  status: AdminUserStatus;
  billingCycle: 'Monthly' | 'Yearly' | 'None';
  billingCurrency: 'USD' | 'INR' | '—';
  renewalLabel: string;
  websitesCount: number;
}

export const INITIAL_ADMIN_USERS: AdminDemoUser[] = [
  {
    id: 'usr_demo_0194',
    name: 'Ananya Rao',
    email: 'ananya.rao@studio-example.test',
    initials: 'AR',
    plan: 'Pro',
    credits: 142,
    joinedDate: '2026-11-28',
    status: 'Active',
    billingCycle: 'Monthly',
    billingCurrency: 'INR',
    renewalLabel: 'Sample renewal · Dec 28, 2026',
    websitesCount: 6,
  },
  {
    id: 'usr_demo_0191',
    name: 'Daniel Brooks',
    email: 'dbrooks@northbridge-example.test',
    initials: 'DB',
    plan: 'Agency',
    credits: 410,
    joinedDate: '2026-11-19',
    status: 'Active',
    billingCycle: 'Yearly',
    billingCurrency: 'USD',
    renewalLabel: 'Sample renewal · Nov 19, 2027',
    websitesCount: 14,
  },
  {
    id: 'usr_demo_0186',
    name: 'Kavya Nair',
    email: 'kavya.nair@botanical-example.test',
    initials: 'KN',
    plan: 'Starter',
    credits: 24,
    joinedDate: '2026-12-03',
    status: 'Active',
    billingCycle: 'Monthly',
    billingCurrency: 'INR',
    renewalLabel: 'Sample renewal · Jan 3, 2027',
    websitesCount: 3,
  },
  {
    id: 'usr_demo_0182',
    name: 'Lucas Meyer',
    email: 'lucas.meyer@kestrel-example.test',
    initials: 'LM',
    plan: 'Free',
    credits: 8,
    joinedDate: '2026-12-06',
    status: 'Active',
    billingCycle: 'None',
    billingCurrency: '—',
    renewalLabel: 'No active subscription',
    websitesCount: 1,
  },
  {
    id: 'usr_demo_0175',
    name: 'Priya Subramanian',
    email: 'priya@verve-example.test',
    initials: 'PS',
    plan: 'Custom',
    credits: 950,
    joinedDate: '2026-09-14',
    status: 'Active',
    billingCycle: 'Yearly',
    billingCurrency: 'USD',
    renewalLabel: 'Custom demo agreement · Sep 2027',
    websitesCount: 22,
  },
  {
    id: 'usr_demo_0169',
    name: 'Hannah Lindqvist',
    email: 'hannah@nordiccraft-example.test',
    initials: 'HL',
    plan: 'Pro',
    credits: 88,
    joinedDate: '2026-10-22',
    status: 'Suspended',
    billingCycle: 'Monthly',
    billingCurrency: 'USD',
    renewalLabel: 'Paused during demo suspension',
    websitesCount: 4,
  },
  {
    id: 'usr_demo_0164',
    name: 'Rohan Kulkarni',
    email: 'rohan.k@atelier-example.test',
    initials: 'RK',
    plan: 'Starter',
    credits: 19,
    joinedDate: '2026-11-04',
    status: 'Active',
    billingCycle: 'Yearly',
    billingCurrency: 'INR',
    renewalLabel: 'Sample renewal · Nov 4, 2027',
    websitesCount: 2,
  },
  {
    id: 'usr_demo_0158',
    name: 'Claire Dupont',
    email: 'claire.dupont@lumiere-example.test',
    initials: 'CD',
    plan: 'Free',
    credits: 5,
    joinedDate: '2026-12-07',
    status: 'Active',
    billingCycle: 'None',
    billingCurrency: '—',
    renewalLabel: 'No active subscription',
    websitesCount: 1,
  },
  {
    id: 'usr_demo_0149',
    name: 'Vikram Deshmukh',
    email: 'vikram@meridian-example.test',
    initials: 'VD',
    plan: 'Agency',
    credits: 320,
    joinedDate: '2026-08-18',
    status: 'Active',
    billingCycle: 'Monthly',
    billingCurrency: 'INR',
    renewalLabel: 'Sample renewal · Dec 18, 2026',
    websitesCount: 11,
  },
  {
    id: 'usr_demo_0142',
    name: 'Noah Alvarez',
    email: 'noah.alvarez@oakline-example.test',
    initials: 'NA',
    plan: 'Free',
    credits: 0,
    joinedDate: '2026-10-09',
    status: 'Suspended',
    billingCycle: 'None',
    billingCurrency: '—',
    renewalLabel: 'Suspended in demo dataset',
    websitesCount: 0,
  },
];

/* -------------------------------------------------------------------------- */
/* Payments & Transactions Sample Data                                        */
/* -------------------------------------------------------------------------- */
export type PaymentStatus = 'Succeeded' | 'Pending' | 'Failed' | 'Refunded';
export type PaymentCurrency = 'USD' | 'INR';

export interface AdminDemoTransaction {
  id: string;
  userEmail: string;
  plan: Exclude<MavlyPlanTier, 'Free'>;
  amount: number;
  currency: PaymentCurrency;
  paymentDate: string; // YYYY-MM-DD
  status: PaymentStatus;
  paymentMethod?: string;
  refundInfo?: {
    refundDate: string;
    reason: string;
    refundAmount: number;
  };
}

export const INITIAL_ADMIN_TRANSACTIONS: readonly AdminDemoTransaction[] = [
  {
    id: 'TXN-DEMO-9048',
    userEmail: 'dbrooks@northbridge-example.test',
    plan: 'Agency',
    amount: 566.4,
    currency: 'USD',
    paymentDate: '2026-12-08',
    status: 'Succeeded',
    paymentMethod: 'Card ending 4242 (Sample)',
  },
  {
    id: 'TXN-DEMO-9045',
    userEmail: 'ananya.rao@studio-example.test',
    plan: 'Pro',
    amount: 2499,
    currency: 'INR',
    paymentDate: '2026-12-07',
    status: 'Succeeded',
    paymentMethod: 'UPI (Sample)',
  },
  {
    id: 'TXN-DEMO-9041',
    userEmail: 'kavya.nair@botanical-example.test',
    plan: 'Starter',
    amount: 999,
    currency: 'INR',
    paymentDate: '2026-12-06',
    status: 'Pending',
    paymentMethod: 'NetBanking (Sample)',
  },
  {
    id: 'TXN-DEMO-9038',
    userEmail: 'hannah@nordiccraft-example.test',
    plan: 'Pro',
    amount: 29,
    currency: 'USD',
    paymentDate: '2026-12-05',
    status: 'Refunded',
    paymentMethod: 'Card ending 1881 (Sample)',
    refundInfo: {
      refundDate: '2026-12-06',
      reason: 'Sample duplicate billing request demonstration',
      refundAmount: 29,
    },
  },
  {
    id: 'TXN-DEMO-9033',
    userEmail: 'vikram@meridian-example.test',
    plan: 'Agency',
    amount: 4999,
    currency: 'INR',
    paymentDate: '2026-12-04',
    status: 'Succeeded',
    paymentMethod: 'Card ending 9021 (Sample)',
  },
  {
    id: 'TXN-DEMO-9029',
    userEmail: 'rohan.k@atelier-example.test',
    plan: 'Starter',
    amount: 12,
    currency: 'USD',
    paymentDate: '2026-12-01',
    status: 'Failed',
    paymentMethod: 'Card ending 0044 (Sample)',
  },
  {
    id: 'TXN-DEMO-9024',
    userEmail: 'priya@verve-example.test',
    plan: 'Custom',
    amount: 1490,
    currency: 'USD',
    paymentDate: '2026-11-24',
    status: 'Succeeded',
    paymentMethod: 'Invoice transfer (Sample)',
  },
  {
    id: 'TXN-DEMO-9019',
    userEmail: 'arjun.patel@craft-example.test',
    plan: 'Pro',
    amount: 2499,
    currency: 'INR',
    paymentDate: '2026-11-18',
    status: 'Refunded',
    paymentMethod: 'UPI (Sample)',
    refundInfo: {
      refundDate: '2026-11-19',
      reason: 'Sample 7-day plan cancellation demonstration',
      refundAmount: 2499,
    },
  },
  {
    id: 'TXN-DEMO-9014',
    userEmail: 'elena.v@monograph-example.test',
    plan: 'Pro',
    amount: 278.4,
    currency: 'USD',
    paymentDate: '2026-11-12',
    status: 'Succeeded',
  },
  {
    id: 'TXN-DEMO-9009',
    userEmail: 'siddharth@studio-example.test',
    plan: 'Starter',
    amount: 999,
    currency: 'INR',
    paymentDate: '2026-10-29',
    status: 'Failed',
  },
];

/* -------------------------------------------------------------------------- */
/* Platform Controls — Maintenance Banner                                     */
/* -------------------------------------------------------------------------- */
export type BannerType = 'Informational' | 'Warning' | 'Maintenance';
export type BannerPlacement = 'Public Homepage' | 'User Dashboard' | 'Both';

export interface MaintenanceBannerConfig {
  id: string;
  heading: string;
  message: string;
  type: BannerType;
  placement: BannerPlacement;
  startDate: string;
  endDate: string;
  isActive: boolean;
  isPublishedLocally: boolean;
  lastEditedAt: string;
}

export const INITIAL_MAINTENANCE_BANNER: MaintenanceBannerConfig = {
  id: 'banner-demo-01',
  heading: 'Scheduled Build Queue Maintenance (Preview Example)',
  message:
    'Website previews remain available while sample announcement banner controls are tested in local demo mode.',
  type: 'Informational',
  placement: 'Both',
  startDate: '2026-12-10',
  endDate: '2026-12-11',
  isActive: false,
  isPublishedLocally: false,
  lastEditedAt: 'Sample default · Dec 8, 2026',
};

/* -------------------------------------------------------------------------- */
/* Generation Health Sample Data                                              */
/* -------------------------------------------------------------------------- */
export type WorkerStatusState = 'Unknown' | 'Online' | 'Offline';
export type GenerationHealthPeriod = '24h' | '7d' | '30d';

export interface GenerationHealthSnapshot {
  workerStatus: WorkerStatusState;
  lastHeartbeat: string;
  workerMode: string;
  queueStatus: string;
  pendingJobs: number;
  runningJobs: number;
  completedJobs: number;
  failedJobs: number;
  refreshedAt: string;
}

export interface GenerationPerformancePeriod {
  id: GenerationHealthPeriod;
  label: string;
  successful: number;
  failed: number;
  successRate: string;
  points: { label: string; successful: number; failed: number }[];
}

export interface GenerationErrorRecord {
  runId: string;
  errorCode: string;
  summary: string;
  timestamp: string;
  status: 'Logged (Sample)' | 'Retried (Sample)' | 'Resolved (Sample)';
}

export const INITIAL_GENERATION_HEALTH: GenerationHealthSnapshot = {
  workerStatus: 'Unknown',
  lastHeartbeat: 'No live heartbeat — Demo / Sample data',
  workerMode: 'Illustrative local simulation',
  queueStatus: 'Sample queue preview (not connected)',
  pendingJobs: 3,
  runningJobs: 1,
  completedJobs: 418,
  failedJobs: 9,
  refreshedAt: 'Sample snapshot · Dec 8, 2026',
};

export const GENERATION_PERFORMANCE_PERIODS: Record<
  GenerationHealthPeriod,
  GenerationPerformancePeriod
> = {
  '24h': {
    id: '24h',
    label: 'Last 24 Hours',
    successful: 142,
    failed: 4,
    successRate: '97.3%',
    points: [
      { label: '00:00', successful: 18, failed: 1 },
      { label: '04:00', successful: 14, failed: 0 },
      { label: '08:00', successful: 26, failed: 1 },
      { label: '12:00', successful: 34, failed: 1 },
      { label: '16:00', successful: 29, failed: 1 },
      { label: '20:00', successful: 21, failed: 0 },
    ],
  },
  '7d': {
    id: '7d',
    label: 'Last 7 Days',
    successful: 964,
    failed: 23,
    successRate: '97.7%',
    points: [
      { label: 'Dec 2', successful: 122, failed: 3 },
      { label: 'Dec 3', successful: 138, failed: 4 },
      { label: 'Dec 4', successful: 129, failed: 2 },
      { label: 'Dec 5', successful: 151, failed: 5 },
      { label: 'Dec 6', successful: 134, failed: 3 },
      { label: 'Dec 7', successful: 148, failed: 4 },
      { label: 'Dec 8', successful: 142, failed: 2 },
    ],
  },
  '30d': {
    id: '30d',
    label: 'Last 30 Days',
    successful: 4120,
    failed: 94,
    successRate: '97.8%',
    points: [
      { label: 'Nov 10', successful: 540, failed: 14 },
      { label: 'Nov 15', successful: 612, failed: 16 },
      { label: 'Nov 20', successful: 588, failed: 11 },
      { label: 'Nov 25', successful: 694, failed: 15 },
      { label: 'Nov 30', successful: 742, failed: 18 },
      { label: 'Dec 8', successful: 944, failed: 20 },
    ],
  },
};

export const SAMPLE_GENERATION_ERRORS: readonly GenerationErrorRecord[] = [
  {
    runId: 'run_demo_8842',
    errorCode: 'SYNTAX_TIMEOUT_SAMPLE',
    summary: 'Sample prompt synthesis exceeded illustrative layout budget.',
    timestamp: '2026-12-08 11:42 UTC (Sample)',
    status: 'Retried (Sample)',
  },
  {
    runId: 'run_demo_8839',
    errorCode: 'ASSET_FETCH_SAMPLE',
    summary: 'Illustrative media placeholder validation interrupted.',
    timestamp: '2026-12-08 09:15 UTC (Sample)',
    status: 'Resolved (Sample)',
  },
  {
    runId: 'run_demo_8831',
    errorCode: 'TOKEN_LIMIT_SAMPLE',
    summary: 'Sample multi-page architecture exceeded demo context limit.',
    timestamp: '2026-12-07 19:08 UTC (Sample)',
    status: 'Logged (Sample)',
  },
  {
    runId: 'run_demo_8820',
    errorCode: 'WORKER_HALT_SAMPLE',
    summary: 'Simulated worker restart interrupted draft compilation.',
    timestamp: '2026-12-07 14:27 UTC (Sample)',
    status: 'Resolved (Sample)',
  },
];

/* -------------------------------------------------------------------------- */
/* Admin Activity Log                                                         */
/* -------------------------------------------------------------------------- */
export type AdminActivityActionType =
  | 'Plan Change'
  | 'Account Suspension'
  | 'Account Reactivation'
  | 'Banner Created'
  | 'Banner Edited'
  | 'Banner Published'
  | 'Banner Hidden'
  | 'Banner Removed';

export interface AdminActivityLogEntry {
  id: string;
  timestamp: string;
  dateIso: string; // YYYY-MM-DD
  adminName: string;
  action: AdminActivityActionType;
  target: string;
  details: string;
  previousValue?: string;
  newValue?: string;
  origin: 'Sample record' | 'Local demo action';
}

export const INITIAL_ADMIN_ACTIVITY_LOG: AdminActivityLogEntry[] = [
  {
    id: 'act_sample_04',
    timestamp: '2026-12-07 16:20 UTC',
    dateIso: '2026-12-07',
    adminName: 'Arjun Mehta (Demo)',
    action: 'Plan Change',
    target: 'Ananya Rao (ananya.rao@studio-example.test)',
    details: 'Sample upgrade from Starter to Pro tier.',
    previousValue: 'Starter',
    newValue: 'Pro',
    origin: 'Sample record',
  },
  {
    id: 'act_sample_03',
    timestamp: '2026-12-06 11:05 UTC',
    dateIso: '2026-12-06',
    adminName: 'Arjun Mehta (Demo)',
    action: 'Account Suspension',
    target: 'Hannah Lindqvist (hannah@nordiccraft-example.test)',
    details: 'Marked account suspended in local demonstration dataset.',
    previousValue: 'Active',
    newValue: 'Suspended',
    origin: 'Sample record',
  },
  {
    id: 'act_sample_02',
    timestamp: '2026-12-04 14:48 UTC',
    dateIso: '2026-12-04',
    adminName: 'Maya Sen (Sample Admin)',
    action: 'Banner Edited',
    target: 'Scheduled Build Queue Maintenance (Preview Example)',
    details: 'Updated announcement message and set initial inactive state.',
    previousValue: 'Draft message v1',
    newValue: 'Informational · Both · Inactive',
    origin: 'Sample record',
  },
  {
    id: 'act_sample_01',
    timestamp: '2026-11-29 09:30 UTC',
    dateIso: '2026-11-29',
    adminName: 'Maya Sen (Sample Admin)',
    action: 'Account Reactivation',
    target: 'Vikram Deshmukh (vikram@meridian-example.test)',
    details: 'Restored active account status in sample dataset.',
    previousValue: 'Suspended',
    newValue: 'Active',
    origin: 'Sample record',
  },
];

export function formatAdminTimestampNow(): {
  display: string;
  dateIso: string;
} {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const dateIso = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate()
  )}`;
  const display = `${dateIso} ${pad(now.getHours())}:${pad(
    now.getMinutes()
  )} Local`;
  return { display, dateIso };
}
