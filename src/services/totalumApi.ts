export const TOTALUM_AGENT_TIERS = ['auto', 'cheap', 'normal', 'expensive'] as const;
export type AgentTier = (typeof TOTALUM_AGENT_TIERS)[number];

export const AGENT_TIER_OPTIONS: ReadonlyArray<{
  id: AgentTier;
  label: string;
  shortLabel: string;
  hint: string;
}> = [
  {
    id: 'auto',
    label: 'Auto',
    shortLabel: 'Auto',
    hint: 'Balanced quality and speed (Default)',
  },
  {
    id: 'cheap',
    label: 'Fast',
    shortLabel: 'Fast',
    hint: 'Lightweight edits and lowest credit use',
  },
  {
    id: 'normal',
    label: 'Standard',
    shortLabel: 'Standard',
    hint: 'Reliable multi-file implementation',
  },
  {
    id: 'expensive',
    label: 'Pro',
    shortLabel: 'Pro',
    hint: 'Complex logic and architecture',
  },
];

export interface TotalumCreditLimits {
  maxDevelopmentCreditsPerMonth: number;
  maxInfrastructureCreditsPerMonth: number;
}

export interface TotalumProjectSummary {
  id: string;
  projectId: string;
  requestedProjectId?: string | null;
  ownerEmail: string;
  label: string;
  description?: string | null;
  defaultTier: AgentTier;
  creditLimits: TotalumCreditLimits;
  agentStatus: string;
  previewUrl: string | null;
  productionUrl: string | null;
  temporalDevelopmentProjectUrl?: string | null;
  productionProjectUrl?: string | null;
  deploymentStatus: string;
  lastBuildError?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TotalumProgressStep {
  id?: string;
  title?: string;
  message?: string;
  label?: string;
  status?: string;
  timestamp?: string;
}

export interface TotalumChangedFile {
  path: string;
  action?: 'create' | 'edit' | 'delete' | 'update' | string;
  linesAdded?: number;
  linesRemoved?: number;
  additions?: number;
  deletions?: number;
}

export interface TotalumAgentStatusData {
  status?: string;
  runId?: string;
  creditsSpent?: number;
  errorCode?: string;
  errorMessage?: string;
  secretsNeeded?: Array<string | { key?: string; name?: string; description?: string }>;
  buildResult?: {
    success?: boolean;
    error?: string;
    logs?: string;
  } | null;
}

export interface TotalumAgentProgressData {
  status?: string;
  stage?: string;
  message?: string;
  creditsSpent?: number;
  steps?: TotalumProgressStep[];
  changedFiles?: TotalumChangedFile[];
  secretsNeeded?: Array<string | { key?: string; name?: string; description?: string }>;
  buildResult?: {
    success?: boolean;
    error?: string;
  } | null;
}

export interface TotalumDeploymentStatusData {
  status?: string;
  stage?: string;
  step?: string;
  productionProjectUrl?: string | null;
  errorMessage?: string;
  errorCode?: string;
  errorDetails?: unknown;
}

export class TotalumApiClientError extends Error {
  readonly status: number;
  readonly errorCode: string;
  readonly errorDetails?: unknown;
  readonly retryAfterSeconds: number | null;

  constructor(
    message: string,
    options: {
      status: number;
      errorCode: string;
      errorDetails?: unknown;
      retryAfterSeconds?: number | null;
    }
  ) {
    super(message);
    this.name = 'TotalumApiClientError';
    this.status = options.status;
    this.errorCode = options.errorCode;
    this.errorDetails = options.errorDetails;
    this.retryAfterSeconds = options.retryAfterSeconds ?? null;
  }
}

async function requestTotalumApi<T>(
  path: string,
  accessToken: string | null,
  options: {
    method?: 'GET' | 'POST' | 'PATCH';
    body?: unknown;
    timeoutMs?: number;
  } = {}
): Promise<T> {
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 28000;
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await fetch(path, {
      method: options.method ?? 'GET',
      headers,
      body:
        options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    });

    const retryAfterHeader = response.headers.get('retry-after');
    const retryAfterSeconds =
      retryAfterHeader && Number.isFinite(Number(retryAfterHeader))
        ? Math.max(1, Math.ceil(Number(retryAfterHeader)))
        : null;

    let payload: {
      errors?: {
        errorCode?: string;
        errorMessage?: string;
        errorDetails?: unknown;
      } | null;
      data?: T | null;
    } | null = null;

    try {
      payload = (await response.json()) as {
        errors?: {
          errorCode?: string;
          errorMessage?: string;
          errorDetails?: unknown;
        } | null;
        data?: T | null;
      };
    } catch {
      payload = null;
    }

    if (!response.ok || (payload && payload.errors)) {
      const code = payload?.errors?.errorCode ?? `HTTP_${response.status}`;
      const message =
        payload?.errors?.errorMessage ??
        `Request failed with status ${response.status}.`;
      throw new TotalumApiClientError(message, {
        status: response.status,
        errorCode: code,
        errorDetails: payload?.errors?.errorDetails,
        retryAfterSeconds,
      });
    }

    return (payload?.data ?? ({} as T)) as T;
  } catch (err) {
    if (err instanceof TotalumApiClientError) {
      throw err;
    }
    const isAbort = err instanceof Error && err.name === 'AbortError';
    throw new TotalumApiClientError(
      isAbort
        ? 'Request timed out. Please try again.'
        : 'Unable to connect to the Mavly server.',
      {
        status: isAbort ? 504 : 0,
        errorCode: isAbort ? 'REQUEST_TIMEOUT' : 'NETWORK_ERROR',
      }
    );
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function checkTotalumHealth() {
  return requestTotalumApi<{
    hmacReady: boolean;
    totalumConfigured: boolean;
    supabaseConfigured: boolean;
    ready: boolean;
  }>('/api/totalum/health', null);
}

export async function listTotalumProjects(
  accessToken: string
): Promise<TotalumProjectSummary[]> {
  const res = await requestTotalumApi<{ projects: TotalumProjectSummary[] }>(
    '/api/totalum/projects',
    accessToken
  );
  return Array.isArray(res.projects) ? res.projects : [];
}

export function launchTotalumProject(
  accessToken: string,
  payload: {
    prompt: string;
    label?: string;
    description?: string;
    tier?: AgentTier;
  }
) {
  return requestTotalumApi<{
    project: TotalumProjectSummary;
    projectId: string;
    agentRunId: string | null;
    tier: AgentTier;
    creditLimits: TotalumCreditLimits;
  }>('/api/totalum/projects/launch', accessToken, {
    method: 'POST',
    body: payload,
    timeoutMs: 32000,
  });
}

export function getTotalumProject(accessToken: string, projectId: string) {
  return requestTotalumApi<TotalumProjectSummary>(
    `/api/totalum/projects/${encodeURIComponent(projectId)}`,
    accessToken
  );
}

export function renameTotalumProject(
  accessToken: string,
  projectId: string,
  label: string
) {
  return requestTotalumApi<TotalumProjectSummary>(
    `/api/totalum/projects/${encodeURIComponent(projectId)}`,
    accessToken,
    {
      method: 'PATCH',
      body: { label },
    }
  );
}

export function startTotalumAgent(
  accessToken: string,
  projectId: string,
  payload: { prompt: string; tier?: AgentTier }
) {
  return requestTotalumApi<{
    runId?: string;
    agentRunId?: string;
    status?: string;
    tier: AgentTier;
  }>(`/api/totalum/projects/${encodeURIComponent(projectId)}/agent/start`, accessToken, {
    method: 'POST',
    body: payload,
  });
}

export function getTotalumAgentStatus(
  accessToken: string,
  projectId: string,
  runId?: string | null
) {
  const suffix = runId ? `?runId=${encodeURIComponent(runId)}` : '';
  return requestTotalumApi<TotalumAgentStatusData>(
    `/api/totalum/projects/${encodeURIComponent(projectId)}/agent/status${suffix}`,
    accessToken
  );
}

export function getTotalumAgentProgress(
  accessToken: string,
  projectId: string,
  runId?: string | null
) {
  const suffix = runId ? `?runId=${encodeURIComponent(runId)}` : '';
  return requestTotalumApi<TotalumAgentProgressData>(
    `/api/totalum/projects/${encodeURIComponent(projectId)}/agent/progress${suffix}`,
    accessToken
  );
}

export function getTotalumPreviewStatus(accessToken: string, projectId: string) {
  return requestTotalumApi<{
    status: 'ready' | 'updating' | 'unavailable';
    httpStatus: number | null;
  }>(`/api/totalum/projects/${encodeURIComponent(projectId)}/preview-status`, accessToken);
}

export function deployTotalumProject(
  accessToken: string,
  projectId: string,
  confirmDestructiveMigration = false
) {
  return requestTotalumApi<{ status?: string; deploymentId?: string }>(
    `/api/totalum/projects/${encodeURIComponent(projectId)}/deployments/deploy`,
    accessToken,
    {
      method: 'POST',
      body: confirmDestructiveMigration
        ? { confirmDestructiveMigration: true }
        : {},
      timeoutMs: 32000,
    }
  );
}

export function getTotalumDeploymentStatus(
  accessToken: string,
  projectId: string
) {
  return requestTotalumApi<TotalumDeploymentStatusData>(
    `/api/totalum/projects/${encodeURIComponent(projectId)}/deployments/status`,
    accessToken
  );
}
