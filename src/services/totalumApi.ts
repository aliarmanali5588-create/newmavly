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
  maxDevelopmentCreditsPerMonth: number | null;
  maxInfrastructureCreditsPerMonth: number | null;
}

export interface TotalumDeploymentSummary {
  createdAt?: string;
  status?: 'deploying' | 'success' | 'error' | string;
  versionId?: string | null;
}

export interface TotalumPreviewSummary {
  url?: string | null;
  token8?: string | null;
  status?: 'live' | 'deploying' | 'failed' | 'parked' | 'none' | string;
  deployState?: string | null;
}

export interface TotalumMultiPromptState {
  status?: 'executing' | 'paused' | 'done' | 'cancelled' | string;
  totalPrompts?: number;
  currentPromptIndex?: number;
  prompts?: Array<{ order?: number; prompt?: string; status?: string }>;
  startedAt?: string;
  updatedAt?: string;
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
  /** Totalum's canonical field. */
  agentProcessStatus?: string;
  /** Compatibility alias derived from agentProcessStatus. */
  agentStatus: string;
  agentServerStatus?: string | null;
  previewUrl: string | null;
  productionUrl: string | null;
  temporalDevelopmentProjectUrl?: string | null;
  productionProjectUrl?: string | null;
  deploymentStatus: string;
  deployment?: TotalumDeploymentSummary | null;
  preview?: TotalumPreviewSummary | null;
  previewImageUrl?: string | null;
  lastBuildError?: string | null;
  state?: string | null;
  pausedAt?: string | null;
  totalCreditsSpent?: number | null;
  currentRun?: {
    id?: string;
    state?: string;
    startedAt?: string;
    promptPreview?: string;
  } | null;
  multiPrompt?: TotalumMultiPromptState | null;
  engineVersion?: string;
  liveHostSuffix?: string | null;
  dataResidency?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TotalumProgressStep {
  at?: string;
  kind?: string;
  file?: string;
  task?: string;
  ok?: boolean;
  added?: number;
  removed?: number;
  // Compatibility fields used by the timeline card.
  id?: string;
  title?: string;
  message?: string;
  label?: string;
  status?: string;
  timestamp?: string;
}

export interface TotalumChangedFile {
  path: string;
  change?: 'create' | 'edit' | 'delete' | string;
  added?: number;
  removed?: number;
  // Compatibility aliases.
  action?: 'create' | 'edit' | 'delete' | 'update' | string;
  linesAdded?: number;
  linesRemoved?: number;
}

export interface TotalumSecretNeeded {
  key?: string;
  name?: string;
  description?: string;
}

export interface TotalumConversationMessage {
  id?: string;
  author?: 'user' | 'agent' | string;
  message?: string;
  messageType?: string;
  createdAt?: string;
  versionId?: string;
  secretKeysNeeded?: Record<
    string,
    { isProvided?: boolean; description?: string }
  >;
  files?: Array<{ name?: string; url?: string }>;
  autoMode?: boolean;
  modelUsed?: AgentTier | string;
}

export interface TotalumAgentStatusData {
  projectId?: string;
  status?: string;
  startedAt?: string | null;
  runId?: string;
  realtimeConversation?: TotalumConversationMessage[];
  creditsSpent?: number;
  expectedMinutes?: number | null;
  expectedFinishAt?: string | null;
  multiPrompt?: TotalumMultiPromptState | null;
  latestMessage?: string | null;
  errorMessage?: string | null;
  secretsNeeded?: TotalumSecretNeeded[];
}

export interface TotalumAgentProgressData {
  runId?: string;
  /** Totalum's run state (queued, provisioning, running, finishing, done…). */
  state?: string;
  /** Compatibility alias of `state`. */
  status?: string;
  stage?: string;
  startedAt?: string;
  finishedAt?: string;
  turns?: number;
  steps?: TotalumProgressStep[];
  totalSteps?: number;
  files?: TotalumChangedFile[];
  counts?: {
    reads?: number;
    searches?: number;
    edits?: number;
    commands?: number;
    failedCommands?: number;
  };
  build?: { ok?: boolean } | null;
  tests?: { runs?: number; failed?: number; failedFlows?: string[] } | null;
  versionId?: string;
  failure?: string;
  creditsSpent?: number;
  previewAt?: string;
}

export interface TotalumDeploymentStatusData {
  status?: string;
  createdAt?: string | null;
  deploymentId?: string;
  step?: string;
  progress?: {
    stage?: string;
    failedStage?: string;
    fixAttempt?: number;
    fixAttempts?: number;
  };
  errorDetails?: {
    stage?: string;
    title?: string;
    message?: string;
    logExcerpt?: string;
    versionId?: string;
    fixSummary?: string;
    at?: string;
  };
  liveUrl?: string | null;
  productionProjectUrl?: string | null;
  errorMessage?: string;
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

export async function requestTotalumApi<T>(
  path: string,
  accessToken: string | null,
  options: {
    method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
    body?: unknown;
    timeoutMs?: number;
    /** Keep a documented `data: null` answer instead of returning `{}`. */
    allowNull?: boolean;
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

      if (code === 'ACCOUNT_SUSPENDED') {
        const details = payload?.errors?.errorDetails as
          | { reason?: unknown }
          | undefined;
        window.dispatchEvent(
          new CustomEvent('mavly:account-suspended', {
            detail: {
              reason:
                typeof details?.reason === 'string' ? details.reason : null,
            },
          })
        );
      }

      throw new TotalumApiClientError(message, {
        status: response.status,
        errorCode: code,
        errorDetails: payload?.errors?.errorDetails,
        retryAfterSeconds,
      });
    }

    const data = payload?.data ?? null;
    if (data === null && options.allowNull) return null as T;
    return (data ?? ({} as T)) as T;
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
    requestedProjectId?: string;
    label: string;
    agent: {
      started: boolean;
      status: string | null;
      runId: string | null;
      expectedMinutes: number | null;
      warnings?: string[];
    };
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
  projectId: string
) {
  return requestTotalumApi<TotalumAgentStatusData>(
    `/api/totalum/projects/${encodeURIComponent(projectId)}/agent/status`,
    accessToken
  );
}

export function getTotalumAgentProgress(
  accessToken: string,
  projectId: string
) {
  return requestTotalumApi<TotalumAgentProgressData>(
    `/api/totalum/projects/${encodeURIComponent(projectId)}/agent/progress`,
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
  confirmDestructive = false
) {
  return requestTotalumApi<{ status?: string; deploymentId?: string }>(
    `/api/totalum/projects/${encodeURIComponent(projectId)}/deployments/deploy`,
    accessToken,
    {
      method: 'POST',
      body: confirmDestructive ? { confirmDestructive: true } : {},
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
