import {
  AdminApiError,
  requestAdminJson,
} from './adminAnalyticsApi';
import type {
  AdminUserAuditEntry,
  AdminUserDetail,
  AdminUserFilters,
  AdminUserRecord,
  AdminUsersSummary,
  AdminUserStatus,
  MavlyPlanTier,
} from './adminData';

interface RawAdminUser {
  id?: unknown;
  email?: unknown;
  name?: unknown;
  plan?: unknown;
  status?: unknown;
  accountStatus?: unknown;
  credits?: unknown;
  joinedAt?: unknown;
  websitesCount?: unknown;
  suspensionReason?: unknown;
  suspendedAt?: unknown;
  reactivatedAt?: unknown;
  billingCycle?: unknown;
  billingCurrency?: unknown;
  renewalLabel?: unknown;
}

interface RawAdminUsersPayload {
  summary?: Partial<Record<keyof AdminUsersSummary, unknown>>;
  total?: unknown;
  limit?: unknown;
  offset?: unknown;
  users?: unknown;
}

interface RawAdminUserDetailPayload {
  user?: RawAdminUser | null;
  audit?: unknown;
}

export interface AdminUsersResult {
  users: AdminUserRecord[];
  summary: AdminUsersSummary;
  total: number;
  limit: number;
  offset: number;
}

const PLANS: readonly MavlyPlanTier[] = [
  'Free',
  'Starter',
  'Pro',
  'Agency',
  'Custom',
];

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asCount(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return Math.max(0, Math.round(value));
  }
  if (typeof value === 'string') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return Math.max(0, Math.round(parsed));
  }
  return 0;
}

function requiredCount(value: unknown): number | null {
  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim()
        ? Number(value)
        : Number.NaN;
  return Number.isFinite(parsed) && parsed >= 0
    ? Math.round(parsed)
    : null;
}

function normalizePlan(value: unknown): MavlyPlanTier {
  const candidate = asString(value);
  if ((PLANS as readonly string[]).includes(candidate)) {
    return candidate as MavlyPlanTier;
  }
  throw new AdminApiError(
    502,
    'INVALID_ADMIN_USER_RESPONSE',
    'The admin service returned an unsupported account plan.'
  );
}

function deriveInitials(name: string, email: string): string {
  const source = name.trim() || email.split('@')[0] || '?';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ''}${parts[1]![0] ?? ''}`.toUpperCase();
  }
  return (source.slice(0, 2) || '?').toUpperCase();
}

function normalizeStatus(value: unknown, accountStatus: unknown): AdminUserStatus {
  const status = asString(value).toLowerCase();
  const rawAccountStatus = asString(accountStatus).toLowerCase();
  if (status === 'suspended' || rawAccountStatus === 'suspended') {
    return 'Suspended';
  }
  if (status === 'active' || rawAccountStatus === 'active') return 'Active';
  throw new AdminApiError(
    502,
    'INVALID_ADMIN_USER_RESPONSE',
    'The admin service returned an unsupported account status.'
  );
}

function mapUser(raw: RawAdminUser): AdminUserRecord {
  const email = asString(raw.email);
  const name = asString(raw.name);
  const joinedAt = asString(raw.joinedAt);
  const status = normalizeStatus(raw.status, raw.accountStatus);
  const billingCycleCandidate = asString(raw.billingCycle);
  const billingCycle: AdminUserRecord['billingCycle'] =
    billingCycleCandidate === 'Monthly' ||
    billingCycleCandidate === 'Yearly' ||
    billingCycleCandidate === 'None'
      ? billingCycleCandidate
      : 'None';
  const billingCurrencyCandidate = asString(raw.billingCurrency);
  const billingCurrency: AdminUserRecord['billingCurrency'] =
    billingCurrencyCandidate === 'USD' ||
    billingCurrencyCandidate === 'INR'
      ? billingCurrencyCandidate
      : '—';

  return {
    id: asString(raw.id),
    name,
    email,
    initials: deriveInitials(name, email),
    plan: normalizePlan(raw.plan),
    credits:
      typeof raw.credits === 'number' && Number.isFinite(raw.credits)
        ? Math.max(0, Math.round(raw.credits))
        : null,
    joinedDate: joinedAt ? joinedAt.slice(0, 10) : '—',
    joinedAt: joinedAt || undefined,
    status,
    accountStatus: status === 'Suspended' ? 'suspended' : 'active',
    billingCycle,
    billingCurrency,
    renewalLabel: asString(raw.renewalLabel) || 'No active subscription',
    websitesCount: asCount(raw.websitesCount),
    suspensionReason: asString(raw.suspensionReason) || null,
    suspendedAt: asString(raw.suspendedAt) || null,
    reactivatedAt: asString(raw.reactivatedAt) || null,
  };
}

function mapSummary(
  raw: RawAdminUsersPayload['summary']
): AdminUsersSummary {
  const total = requiredCount(raw?.total);
  const free = requiredCount(raw?.free);
  const paid = requiredCount(raw?.paid);
  const suspended = requiredCount(raw?.suspended);
  if (
    total === null ||
    free === null ||
    paid === null ||
    suspended === null
  ) {
    throw new AdminApiError(
      502,
      'INVALID_ADMIN_USER_RESPONSE',
      'The admin service returned incomplete user summary counts.'
    );
  }

  return {
    total,
    free,
    paid,
    suspended,
  };
}

const ADMIN_USER_PAGE_SIZE = 200;

export function buildAdminUsersQuery(
  filters: AdminUserFilters,
  offset = 0
): string {
  const params = new URLSearchParams();
  const search = filters.search.trim();
  if (search) params.set('search', search.slice(0, 120));
  if (filters.plan !== 'all') params.set('plan', filters.plan);
  if (filters.status !== 'all') params.set('status', filters.status);
  if (filters.joinDate !== 'all') {
    const days =
      filters.joinDate === '7d' ? '7' : filters.joinDate === '30d' ? '30' : '90';
    params.set('joinDays', days);
  }
  params.set('limit', String(ADMIN_USER_PAGE_SIZE));
  params.set('offset', String(Math.max(0, Math.floor(offset))));
  return params.toString();
}

export async function fetchAdminUsers(
  accessToken: string,
  filters: AdminUserFilters,
  options: { offset?: number; signal?: AbortSignal } = {}
): Promise<AdminUsersResult> {
  const query = buildAdminUsersQuery(filters, options.offset);
  const payload = await requestAdminJson<RawAdminUsersPayload>(
    `/api/admin/users?${query}`,
    accessToken,
    { signal: options.signal }
  );

  if (!Array.isArray(payload.users) || !payload.summary) {
    throw new AdminApiError(
      502,
      'INVALID_ADMIN_USER_RESPONSE',
      'The admin service returned an incomplete user directory.'
    );
  }

  const rawUsers = payload.users as RawAdminUser[];
  const summary = mapSummary(payload.summary);
  const total = requiredCount(payload.total);
  const limit = requiredCount(payload.limit);
  const pageOffset = requiredCount(payload.offset);
  if (
    total === null ||
    !limit ||
    pageOffset === null ||
    rawUsers.some(
      (user) =>
        !user ||
        typeof user !== 'object' ||
        !asString((user as RawAdminUser).id)
    )
  ) {
    throw new AdminApiError(
      502,
      'INVALID_ADMIN_USER_RESPONSE',
      'The admin service returned invalid user directory pagination data.'
    );
  }

  return {
    users: rawUsers.map(mapUser).filter((user) => Boolean(user.id)),
    summary,
    total,
    limit,
    offset: pageOffset,
  };
}

export async function fetchAdminUserDetail(
  accessToken: string,
  userId: string,
  signal?: AbortSignal
): Promise<AdminUserDetail> {
  const payload = await requestAdminJson<RawAdminUserDetailPayload>(
    `/api/admin/users/${encodeURIComponent(userId)}`,
    accessToken,
    { signal }
  );

  if (!payload.user) {
    throw new AdminApiError(404, 'USER_NOT_FOUND', 'That Mavly account was not found.');
  }

  const audit = Array.isArray(payload.audit)
    ? (payload.audit as Array<Record<string, unknown>>).map(
        (entry): AdminUserAuditEntry => ({
          id: asString(entry.id),
          action:
            asString(entry.action) === 'reactivated'
              ? 'reactivated'
              : 'suspended',
          reason: asString(entry.reason) || null,
          performedBy: asString(entry.performedBy) || null,
          performedByEmail: asString(entry.performedByEmail) || null,
          createdAt: asString(entry.createdAt),
        })
      )
    : [];

  return { user: mapUser(payload.user), audit };
}

export async function suspendAdminUser(
  accessToken: string,
  userId: string,
  reason: string
): Promise<AdminUserDetail> {
  const payload = await requestAdminJson<RawAdminUserDetailPayload>(
    `/api/admin/users/${encodeURIComponent(userId)}/suspend`,
    accessToken,
    { method: 'POST', body: { reason } }
  );

  if (!payload.user) {
    throw new AdminApiError(
      500,
      'ADMIN_USER_ACTION_FAILED',
      'The account was suspended but the updated record could not be read.'
    );
  }

  return {
    user: mapUser(payload.user),
    audit: [],
  };
}

export async function reactivateAdminUser(
  accessToken: string,
  userId: string
): Promise<AdminUserDetail> {
  const payload = await requestAdminJson<RawAdminUserDetailPayload>(
    `/api/admin/users/${encodeURIComponent(userId)}/reactivate`,
    accessToken,
    { method: 'POST' }
  );

  if (!payload.user) {
    throw new AdminApiError(
      500,
      'ADMIN_USER_ACTION_FAILED',
      'The account was reactivated but the updated record could not be read.'
    );
  }

  return {
    user: mapUser(payload.user),
    audit: [],
  };
}
