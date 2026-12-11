import { Router, type NextFunction, type Request, type Response } from 'express';
import {
  computeOwnershipHmac,
  isServiceRoleKey,
  isValidTotalumProjectId,
  normalizeAgentTier,
  normalizeCreditLimits,
  sanitizeExternalHttpsUrl,
  type CreditLimits,
  type ServerConfig,
} from '../config.ts';
import {
  getOwnedProjectFromDb,
  insertOwnedProjectToDb,
  listOwnedProjectsFromDb,
  updateOwnedProjectInDb,
  verifySupabaseRequestUser,
  SupabaseProjectWriteError,
  type TotalumProjectRecord,
  type VerifiedSupabaseUser,
} from '../supabaseAdmin.ts';
import {
  callTotalumApi,
  probePreviewWorkerStatus,
  type TotalumCallResult,
} from '../totalumClient.ts';
import type { SupabaseClient } from '@supabase/supabase-js';

interface AuthedRequest extends Request {
  verifiedUser?: VerifiedSupabaseUser;
  supabaseAdmin?: SupabaseClient;
  ownedProject?: TotalumProjectRecord;
}

function sendError(
  res: Response,
  status: number,
  errorCode: string,
  errorMessage: string,
  errorDetails?: unknown,
  retryAfterSeconds?: number | null
): void {
  if (retryAfterSeconds && retryAfterSeconds > 0) {
    res.setHeader('Retry-After', String(retryAfterSeconds));
  }
  res.status(status).json({
    errors: {
      errorCode,
      errorMessage,
      ...(errorDetails !== undefined ? { errorDetails } : {}),
    },
    data: null,
  });
}

/**
 * Maps a recognized totalum_projects write failure to its HTTP status.
 * Postgres code/message/details stay in server logs; the browser gets a
 * generic, actionable message. Returns false for unrelated errors.
 */
function sendProjectWriteFailure(
  res: Response,
  err: unknown,
  context: string
): boolean {
  if (!(err instanceof SupabaseProjectWriteError)) return false;

  console.error(`[totalum] ${context}`, {
    errorCode: err.errorCode,
    dbCode: err.dbCode,
    details: err.details,
  });
  sendError(res, err.status, err.errorCode, err.publicMessage);
  return true;
}

function forwardTotalumFailure(
  res: Response,
  result: TotalumCallResult<unknown>
): void {
  const err = result.error ?? {
    errorCode: 'TOTALUM_ERROR',
    errorMessage: 'Totalum request failed.',
  };
  sendError(
    res,
    result.status >= 400 ? result.status : 502,
    err.errorCode,
    err.errorMessage,
    err.errorDetails,
    result.retryAfterSeconds
  );
}

function sanitizeDbProjectRow(row: TotalumProjectRecord) {
  return {
    id: row.id,
    projectId: row.project_id,
    requestedProjectId: row.requested_project_id,
    ownerEmail: row.owner_email,
    label: row.label,
    description: row.description,
    defaultTier: row.default_tier,
    creditLimits: row.credit_limits,
    agentStatus: row.agent_status,
    previewUrl: sanitizeExternalHttpsUrl(row.preview_url),
    productionUrl: sanitizeExternalHttpsUrl(row.production_url),
    deploymentStatus: row.deployment_status,
    lastBuildError: row.last_build_error,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function deriveDefaultLabel(prompt: string): string {
  const cleaned = prompt.trim().replace(/\s+/g, ' ');
  if (!cleaned) return 'Untitled Mavly Project';
  const words = cleaned.split(' ').slice(0, 5).join(' ');
  return words.length > 48 ? `${words.slice(0, 45)}...` : words;
}

function asObject(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function asString(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function asNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

/**
 * Totalum's `productionProjectUrl` is a bare host (e.g. `my-app.totalum-project.com`)
 * while other URL fields include the scheme. Accept both, then apply the same
 * https/private-host guard.
 */
function normalizeTotalumUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) {
    return sanitizeExternalHttpsUrl(trimmed);
  }
  return sanitizeExternalHttpsUrl(`https://${trimmed.replace(/^\/+/, '')}`);
}

/**
 * Launch requires a projectId. Build a spec-valid slug from the user's label or
 * prompt; Totalum appends a suffix automatically if the id is taken.
 */
function deriveLaunchProjectId(label: string, prompt: string): string {
  const source = `${label} ${prompt}`
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-');

  let slug = source.replace(/^-+|-+$/g, '').slice(0, 35).replace(/-+$/g, '');
  if (!slug || !/^[a-z]/.test(slug)) {
    slug = `app-${slug}`.replace(/^-+|-+$/g, '');
  }
  if (slug.length < 4) {
    slug = `mavly-${Date.now().toString(36)}`;
  }
  slug = slug.slice(0, 35).replace(/-+$/g, '');
  if (slug.includes('-dev-')) {
    slug = slug.split('-dev-').join('-');
  }
  return isValidTotalumProjectId(slug) ? slug : `mavly-${Date.now().toString(36)}`;
}

interface AgentLaunchSnapshot {
  started: boolean;
  status: string | null;
  runId: string | null;
  expectedMinutes: number | null;
  warnings: string[];
}

function readAgentLaunchSnapshot(payload: Record<string, unknown>): AgentLaunchSnapshot {
  const agent = asObject(payload.agent) ?? {};
  const warnings = Array.isArray(agent.warnings)
    ? agent.warnings.filter((item): item is string => typeof item === 'string')
    : [];

  return {
    started: agent.started === true,
    status: asString(agent.status),
    runId: asString(agent.runId),
    expectedMinutes: asNumber(agent.expectedMinutes),
    warnings,
  };
}

interface RealtimeConversationSummary {
  errorMessage: string | null;
  latestMessage: string | null;
  secretsNeeded: Array<{ key: string; description?: string }>;
}

const CONVERSATION_ERROR_TYPES = new Set(['error', 'limit-reached']);

function summarizeRealtimeConversation(
  raw: unknown
): RealtimeConversationSummary {
  const messages = Array.isArray(raw)
    ? raw.filter((item): item is Record<string, unknown> => Boolean(asObject(item)))
    : [];

  let errorMessage: string | null = null;
  let latestMessage: string | null = null;
  const secretsNeeded: Array<{ key: string; description?: string }> = [];
  const seenSecrets = new Set<string>();

  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index]!;
    const text = asString(message.message);

    if (!latestMessage && text && message.messageType !== 'starting') {
      latestMessage = text;
    }

    if (
      !errorMessage &&
      typeof message.messageType === 'string' &&
      CONVERSATION_ERROR_TYPES.has(message.messageType) &&
      text
    ) {
      errorMessage = text;
    }

    const secretMap = asObject(message.secretKeysNeeded);
    if (secretMap) {
      for (const [key, value] of Object.entries(secretMap)) {
        if (seenSecrets.has(key)) continue;
        seenSecrets.add(key);
        const details = asObject(value);
        const description = details ? asString(details.description) : null;
        secretsNeeded.push({
          key,
          ...(description ? { description } : {}),
        });
      }
    }
  }

  return { errorMessage, latestMessage, secretsNeeded };
}

function pickCreditLimit(
  limits: Record<string, unknown>,
  key: 'maxDevelopmentCreditsPerMonth' | 'maxInfrastructureCreditsPerMonth',
  fallback: number | null
): number | null {
  if (!(key in limits)) return fallback;
  const value = limits[key];
  if (value === null) return null;
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return Math.round(value);
  }
  return fallback;
}

function normalizeRemoteCreditLimits(
  raw: unknown,
  fallback: CreditLimits
): CreditLimits {
  const limits = asObject(raw);
  if (!limits) return fallback;
  return {
    maxDevelopmentCreditsPerMonth: pickCreditLimit(
      limits,
      'maxDevelopmentCreditsPerMonth',
      fallback.maxDevelopmentCreditsPerMonth
    ),
    maxInfrastructureCreditsPerMonth: pickCreditLimit(
      limits,
      'maxInfrastructureCreditsPerMonth',
      fallback.maxInfrastructureCreditsPerMonth
    ),
  };
}

function normalizeRemoteProjectSnapshot(
  raw: Record<string, unknown> | null,
  dbRow: TotalumProjectRecord
) {
  const r = raw ?? {};
  const preview = asObject(r.preview);
  const deployment = asObject(r.deployment);
  const lastBuildError = asObject(r.lastBuildError);

  const previewUrl =
    normalizeTotalumUrl(r.temporalDevelopmentProjectUrl) ??
    normalizeTotalumUrl(preview?.url) ??
    normalizeTotalumUrl(dbRow.preview_url);
  const productionUrl =
    normalizeTotalumUrl(r.productionProjectUrl) ??
    normalizeTotalumUrl(r.productionUrl) ??
    normalizeTotalumUrl(dbRow.production_url);

  const agentStatus =
    asString(r.agentProcessStatus) ??
    asString(r.agentStatus) ??
    asString(r.status) ??
    dbRow.agent_status;
  const deploymentStatus =
    asString(deployment?.status) ??
    asString(r.deploymentStatus) ??
    dbRow.deployment_status;

  return {
    ...sanitizeDbProjectRow(dbRow),
    temporalDevelopmentProjectUrl: previewUrl,
    productionProjectUrl: productionUrl,
    previewUrl,
    productionUrl,
    // `agentStatus` / `deploymentStatus` stay as compatibility aliases for the
    // Mavly dashboard; the Totalum-spec fields are the source of truth.
    agentStatus,
    agentProcessStatus: agentStatus,
    agentServerStatus: asString(r.agentServerStatus),
    deploymentStatus,
    deployment,
    preview,
    previewImageUrl: normalizeTotalumUrl(r.previewImageUrl),
    state: asString(r.state),
    pausedAt: asString(r.pausedAt),
    lastBuildError:
      asString(lastBuildError?.errorMessage) ??
      asString(r.lastBuildError) ??
      dbRow.last_build_error,
    creditLimits: normalizeRemoteCreditLimits(
      r.creditLimits,
      dbRow.credit_limits
    ),
    totalCreditsSpent: asNumber(r.totalCreditsSpent),
    currentRun: asObject(r.currentRun),
    multiPrompt: asObject(r.multiPrompt),
    engineVersion: asString(r.engineVersion),
    liveHostSuffix: asString(r.liveHostSuffix),
    dataResidency: asString(r.dataResidency),
    remoteMeta: {
      createdAt: typeof r.createdAt === 'string' ? r.createdAt : dbRow.created_at,
      updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : dbRow.updated_at,
    },
  };
}

type ProjectDbPatch = Partial<{
  label: string;
  description: string | null;
  agent_status: string;
  preview_url: string | null;
  production_url: string | null;
  deployment_status: string;
  last_build_error: string | null;
}>;

function buildProjectDbPatch(
  remote: Record<string, unknown> | null,
  previous: TotalumProjectRecord
): ProjectDbPatch {
  const r = remote ?? {};
  const preview = asObject(r.preview);
  const deployment = asObject(r.deployment);
  const lastBuildError = asObject(r.lastBuildError);

  const previewUrl =
    normalizeTotalumUrl(r.temporalDevelopmentProjectUrl) ??
    normalizeTotalumUrl(preview?.url);
  const productionUrl = normalizeTotalumUrl(r.productionProjectUrl);
  const agentStatus =
    asString(r.agentProcessStatus) ?? asString(r.agentStatus);
  const deploymentStatus = asString(deployment?.status);
  const errorMessage =
    asString(lastBuildError?.errorMessage) ?? asString(r.lastBuildError);

  const patch: ProjectDbPatch = {};
  if (previewUrl) patch.preview_url = previewUrl;
  if (productionUrl) patch.production_url = productionUrl;
  if (agentStatus) patch.agent_status = agentStatus;
  if (deploymentStatus) patch.deployment_status = deploymentStatus;
  if (agentStatus === 'done' && errorMessage === null) {
    patch.last_build_error = null;
  } else if (errorMessage !== null) {
    patch.last_build_error = errorMessage;
  }
  const remoteLabel = asString(r.label);
  if (remoteLabel && remoteLabel !== previous.label) {
    patch.label = remoteLabel;
  }
  return patch;
}

export function createTotalumRouter(config: ServerConfig): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.json({
      errors: null,
      data: {
        hmacReady: Boolean(config.hmacSecret),
        totalumConfigured: Boolean(config.totalumApiKey),
        supabaseConfigured: Boolean(
          config.supabaseUrl &&
            (config.supabaseAnonKey || config.supabaseServiceRoleKey)
        ),
        // False means writes run user-scoped under RLS instead of through a
        // service-role client. Both are valid; this makes the mode visible.
        supabaseServiceRoleKeyValid: isServiceRoleKey(
          config.supabaseServiceRoleKey
        ),
        ready: Boolean(
          config.hmacSecret &&
            config.totalumApiKey &&
            config.supabaseUrl &&
            (config.supabaseAnonKey || config.supabaseServiceRoleKey)
        ),
      },
    });
  });

  const requireSupabaseAuth = async (
    req: AuthedRequest,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const auth = await verifySupabaseRequestUser(req, config);
      if (!auth.ok) {
        sendError(res, auth.status, auth.code, auth.message);
        return;
      }
      req.verifiedUser = auth.user;
      req.supabaseAdmin = auth.client;
      next();
    } catch (err) {
      console.error('[totalum] authentication check failed:', {
        error: err instanceof Error ? err.message : String(err),
      });
      sendError(
        res,
        500,
        'AUTH_CHECK_FAILED',
        'Authentication could not be verified. Please try again.'
      );
    }
  };

  const requireOwnedProject = async (
    req: AuthedRequest,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const rawId = req.params.projectId;
      const projectId = typeof rawId === 'string' ? rawId.trim() : '';
      if (!isValidTotalumProjectId(projectId)) {
        sendError(
          res,
          400,
          'INVALID_PROJECT_ID',
          'Invalid Totalum project ID format.'
        );
        return;
      }

      const user = req.verifiedUser;
      const client = req.supabaseAdmin;
      if (!user || !client) {
        sendError(res, 401, 'UNAUTHORIZED', 'Authentication required.');
        return;
      }

      const owned = await getOwnedProjectFromDb(
        client,
        projectId,
        user.id,
        config.hmacSecret
      );
      if (!owned) {
        sendError(
          res,
          404,
          'PROJECT_NOT_FOUND',
          'Project not found or you do not have access to it.'
        );
        return;
      }

      req.ownedProject = owned;
      next();
    } catch (err) {
      console.error('[totalum] ownership verification failed:', {
        error: err instanceof Error ? err.message : String(err),
      });
      sendError(
        res,
        500,
        'OWNERSHIP_CHECK_FAILED',
        'Project ownership could not be verified. Please try again.'
      );
    }
  };

  router.use(requireSupabaseAuth);

  // List authenticated user's projects ONLY (never expose unscoped Totalum account projects)
  router.get('/projects', async (req: AuthedRequest, res) => {
    try {
      const user = req.verifiedUser!;
      const client = req.supabaseAdmin!;
      const ownedRows = await listOwnedProjectsFromDb(
        client,
        user.id,
        config.hmacSecret
      );

      if (ownedRows.length === 0) {
        res.json({ errors: null, data: { projects: [] } });
        return;
      }

      const remoteById = new Map<string, Record<string, unknown>>();
      if (config.totalumApiKey) {
        const remoteRes = await callTotalumApi<
          Record<string, unknown>[] | { projects?: Record<string, unknown>[] }
        >(config, '/projects', { method: 'GET', timeoutMs: 15000 });

        if (remoteRes.ok && remoteRes.data) {
          const list = Array.isArray(remoteRes.data)
            ? remoteRes.data
            : Array.isArray(remoteRes.data.projects)
              ? remoteRes.data.projects
              : [];

          const ownedSet = new Set(ownedRows.map((r) => r.project_id));
          for (const item of list) {
            if (
              item &&
              typeof item.projectId === 'string' &&
              ownedSet.has(item.projectId)
            ) {
              remoteById.set(item.projectId, item);
            }
          }
        }
      }

      const merged = ownedRows.map((row) =>
        normalizeRemoteProjectSnapshot(
          remoteById.get(row.project_id) ?? null,
          row
        )
      );

      res.json({ errors: null, data: { projects: merged } });
    } catch (err) {
      console.error('[totalum] project list failed:', {
        error: err instanceof Error ? err.message : String(err),
      });
      sendError(
        res,
        500,
        'LIST_PROJECTS_FAILED',
        'Unable to load your projects. Please try again.'
      );
    }
  });

  // Launch a new Totalum project bound to the authenticated user's Supabase ID & email
  router.post('/projects/launch', async (req: AuthedRequest, res) => {
    try {
      const user = req.verifiedUser!;
      const client = req.supabaseAdmin!;
      const body = (req.body ?? {}) as Record<string, unknown>;

      const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
      if (!prompt) {
        sendError(
          res,
          400,
          'PROMPT_REQUIRED',
          'A prompt describing your website is required.'
        );
        return;
      }
      if (prompt.length > 40000) {
        sendError(
          res,
          400,
          'PROMPT_TOO_LONG',
          'Prompt must be 40,000 characters or fewer.'
        );
        return;
      }

      const tier = normalizeAgentTier(body.tier ?? body.modelTier);
      const creditLimits = normalizeCreditLimits(body.creditLimits);
      const rawLabel = typeof body.label === 'string' ? body.label.trim() : '';
      const label = (rawLabel || deriveDefaultLabel(prompt)).slice(0, 80);
      const description =
        typeof body.description === 'string'
          ? body.description.trim().slice(0, 500) || null
          : null;

      let requestedProjectId: string | undefined;
      if (typeof body.projectId === 'string' && body.projectId.trim()) {
        const candidate = body.projectId.trim().toLowerCase();
        if (!isValidTotalumProjectId(candidate)) {
          sendError(
            res,
            400,
            'INVALID_PROJECT_ID',
            'Custom project ID must be 4-35 lowercase letters, numbers, or hyphens and cannot contain "-dev-".'
          );
          return;
        }
        requestedProjectId = candidate;
      }

      // Launch requires a projectId: derive one when the caller did not pick it.
      const launchProjectId =
        requestedProjectId ?? deriveLaunchProjectId(label, prompt);

      const totalumRes = await callTotalumApi<Record<string, unknown>>(
        config,
        '/projects/launch',
        {
          method: 'POST',
          body: {
            projectId: launchProjectId,
            prompt,
            tier,
            engineVersion: 'v2',
            ownerEmail: user.email,
            label,
            ...(description ? { description } : {}),
            creditLimits,
          },
          timeoutMs: 30000,
        }
      );

      if (!totalumRes.ok || !totalumRes.data) {
        forwardTotalumFailure(res, totalumRes);
        return;
      }

      const returnedData = totalumRes.data;
      const authorativeProjectId =
        asString(returnedData.projectId) ??
        asString(asObject(returnedData.project)?.projectId) ??
        '';

      if (!isValidTotalumProjectId(authorativeProjectId)) {
        sendError(
          res,
          502,
          'INVALID_TOTALUM_RESPONSE',
          'Totalum did not return a valid projectId on launch.'
        );
        return;
      }

      const agentSnapshot = readAgentLaunchSnapshot(returnedData);
      const launchWarnings: string[] = [...agentSnapshot.warnings];

      // A launch can answer 200 with agent.started === false; the project exists
      // but the first prompt never began. Retry the agent once with the same prompt.
      if (!agentSnapshot.started) {
        const retry = await callTotalumApi<Record<string, unknown>>(
          config,
          `/projects/${encodeURIComponent(authorativeProjectId)}/agent/start`,
          {
            method: 'POST',
            body: { prompt, tier },
            timeoutMs: 25000,
          }
        );
        if (retry.ok && retry.data) {
          const retryData = retry.data;
          agentSnapshot.started = true;
          agentSnapshot.status = asString(retryData.status) ?? 'init';
          agentSnapshot.runId = asString(retryData.runId);
          agentSnapshot.expectedMinutes =
            asNumber(retryData.expectedMinutes) ?? agentSnapshot.expectedMinutes;
        } else {
          launchWarnings.push(
            retry.error?.errorMessage ??
              'The build agent did not start; open the project to retry.'
          );
        }
      }

      const ownershipHmac = computeOwnershipHmac(
        authorativeProjectId,
        user.id,
        config.hmacSecret
      );

      // Launch does not return the preview URL; read the project once so the
      // workspace has it (provisioning projects may still answer without one).
      const projectRes = await callTotalumApi<Record<string, unknown>>(
        config,
        `/projects/${encodeURIComponent(authorativeProjectId)}`,
        { method: 'GET', timeoutMs: 20000 }
      );
      const projectSnapshot =
        projectRes.ok && projectRes.data ? projectRes.data : null;
      const previewUrl = normalizeTotalumUrl(
        projectSnapshot?.temporalDevelopmentProjectUrl
      );

      // owner_id and owner_email come from the verified JWT, never from the
      // request body, and the write runs with that user's Supabase context so
      // RLS evaluates `auth.uid() = owner_id`.
      let savedRow: TotalumProjectRecord;
      let projectAlreadyStored = false;
      try {
        savedRow = await insertOwnedProjectToDb(client, {
          project_id: authorativeProjectId,
          requested_project_id:
            requestedProjectId ??
            (authorativeProjectId !== launchProjectId
              ? launchProjectId
              : null),
          owner_id: user.id,
          owner_email: user.email,
          ownership_hmac: ownershipHmac,
          label,
          description,
          default_tier: tier,
          credit_limits: creditLimits,
          agent_status: agentSnapshot.status ?? 'init',
          preview_url: previewUrl,
          production_url: null,
          deployment_status: 'not_deployed',
          last_build_error: null,
        });
      } catch (insertErr) {
        // A duplicate submission (or a retried launch whose row already
        // exists) is safe to resolve to the caller's existing row — but only
        // if that row is owned by this user and its HMAC verifies.
        if (
          insertErr instanceof SupabaseProjectWriteError &&
          insertErr.dbCode === '23505'
        ) {
          const existing = await getOwnedProjectFromDb(
            client,
            authorativeProjectId,
            user.id,
            config.hmacSecret
          );
          if (!existing) {
            sendError(
              res,
              409,
              'PROJECT_ID_CONFLICT',
              'That project ID is already in use. Retry with a different name.'
            );
            return;
          }
          savedRow = existing;
          projectAlreadyStored = true;
        } else {
          throw insertErr;
        }
      }

      const mergedSnapshot = projectSnapshot
        ? normalizeRemoteProjectSnapshot(projectSnapshot, savedRow)
        : normalizeRemoteProjectSnapshot(null, savedRow);

      res.status(projectAlreadyStored ? 200 : 201).json({
        errors: null,
        data: {
          project: mergedSnapshot,
          projectId: authorativeProjectId,
          requestedProjectId,
          label,
          agent: {
            ...agentSnapshot,
            warnings: launchWarnings.length > 0 ? launchWarnings : undefined,
          },
          // Compatibility alias for the Mavly client.
          agentRunId: agentSnapshot.runId,
          tier,
          creditLimits,
        },
      });
    } catch (err) {
      if (sendProjectWriteFailure(res, err, 'project launch save failed')) {
        return;
      }
      console.error('[totalum] project launch failed:', {
        error: err instanceof Error ? err.message : String(err),
      });
      sendError(
        res,
        500,
        'LAUNCH_PROJECT_FAILED',
        'Unable to launch the project right now. Please try again.'
      );
    }
  });

  // Get single owned project metadata & sync DB record
  router.get(
    '/projects/:projectId',
    requireOwnedProject,
    async (req: AuthedRequest, res) => {
      try {
        const projectId = req.ownedProject!.project_id;
        const user = req.verifiedUser!;
        const client = req.supabaseAdmin!;

        const remoteRes = await callTotalumApi<Record<string, unknown>>(
          config,
          `/projects/${encodeURIComponent(projectId)}`,
          { method: 'GET', timeoutMs: 20000 }
        );

        if (!remoteRes.ok) {
          forwardTotalumFailure(res, remoteRes);
          return;
        }

        const remoteData = remoteRes.data ?? {};
        const patch = buildProjectDbPatch(remoteData, req.ownedProject!);
        const updatedRow =
          (Object.keys(patch).length > 0
            ? await updateOwnedProjectInDb(client, projectId, user.id, patch)
            : null) ?? req.ownedProject!;

        res.json({
          errors: null,
          data: normalizeRemoteProjectSnapshot(remoteData, updatedRow),
        });
      } catch (err) {
        if (sendProjectWriteFailure(res, err, 'project read save failed')) {
          return;
        }
        console.error('[totalum] project read failed:', {
          error: err instanceof Error ? err.message : String(err),
        });
        sendError(
          res,
          500,
          'GET_PROJECT_FAILED',
          'Unable to load the project. Please try again.'
        );
      }
    }
  );

  // Rename or update tier preference in Supabase (scoped strictly to owner_id)
  router.patch(
    '/projects/:projectId',
    requireOwnedProject,
    async (req: AuthedRequest, res) => {
      try {
        const projectId = req.ownedProject!.project_id;
        const user = req.verifiedUser!;
        const client = req.supabaseAdmin!;
        const body = (req.body ?? {}) as Record<string, unknown>;

        const patch: Partial<{ label: string; default_tier: 'auto' | 'cheap' | 'normal' | 'expensive' }> = {};
        if (typeof body.label === 'string') {
          const trimmed = body.label.trim().slice(0, 80);
          if (!trimmed) {
            sendError(res, 400, 'INVALID_LABEL', 'Project name cannot be empty.');
            return;
          }
          patch.label = trimmed;
        }
        if (body.defaultTier !== undefined) {
          patch.default_tier = normalizeAgentTier(body.defaultTier);
        }

        if (Object.keys(patch).length === 0) {
          res.json({
            errors: null,
            data: sanitizeDbProjectRow(req.ownedProject!),
          });
          return;
        }

        // Keep the label in sync with Totalum; a local-only rename would drift.
        if (patch.label) {
          const remoteRes = await callTotalumApi<Record<string, unknown>>(
            config,
            `/projects/${encodeURIComponent(projectId)}`,
            {
              method: 'PATCH',
              body: { label: patch.label },
              timeoutMs: 15000,
            }
          );
          if (!remoteRes.ok) {
            forwardTotalumFailure(res, remoteRes);
            return;
          }
        }

        const updated = await updateOwnedProjectInDb(
          client,
          projectId,
          user.id,
          patch
        );
        if (!updated) {
          sendError(res, 404, 'PROJECT_NOT_FOUND', 'Project not found.');
          return;
        }

        res.json({ errors: null, data: sanitizeDbProjectRow(updated) });
      } catch (err) {
        if (sendProjectWriteFailure(res, err, 'project update failed')) {
          return;
        }
        console.error('[totalum] project update failed:', {
          error: err instanceof Error ? err.message : String(err),
        });
        sendError(
          res,
          500,
          'UPDATE_PROJECT_FAILED',
          'Unable to update the project. Please try again.'
        );
      }
    }
  );

  // Send follow-up prompt to existing Totalum project agent
  router.post(
    '/projects/:projectId/agent/start',
    requireOwnedProject,
    async (req: AuthedRequest, res) => {
      try {
        const projectId = req.ownedProject!.project_id;
        const user = req.verifiedUser!;
        const client = req.supabaseAdmin!;
        const body = (req.body ?? {}) as Record<string, unknown>;

        const prompt =
          typeof body.prompt === 'string' ? body.prompt.trim() : '';
        if (!prompt) {
          sendError(res, 400, 'PROMPT_REQUIRED', 'Follow-up prompt is required.');
          return;
        }
        if (prompt.length > 40000) {
          sendError(
            res,
            400,
            'PROMPT_TOO_LONG',
            'Prompt must be 40,000 characters or fewer.'
          );
          return;
        }

        const tier = normalizeAgentTier(
          body.tier ?? body.modelTier ?? req.ownedProject!.default_tier
        );

        const remoteRes = await callTotalumApi<Record<string, unknown>>(
          config,
          `/projects/${encodeURIComponent(projectId)}/agent/start`,
          {
            method: 'POST',
            body: { prompt, tier },
            timeoutMs: 25000,
          }
        );

        if (!remoteRes.ok) {
          forwardTotalumFailure(res, remoteRes);
          return;
        }

        const startedData = remoteRes.data ?? {};
        const runId = asString(startedData.runId);

        await updateOwnedProjectInDb(client, projectId, user.id, {
          default_tier: tier,
          agent_status: asString(startedData.status) ?? 'init',
          last_build_error: null,
        });

        res.json({
          errors: null,
          data: {
            ...startedData,
            projectId,
            status: asString(startedData.status) ?? 'init',
            ...(runId ? { runId } : {}),
            tier,
          },
        });
      } catch (err) {
        if (sendProjectWriteFailure(res, err, 'agent start save failed')) {
          return;
        }
        console.error('[totalum] agent start failed:', {
          error: err instanceof Error ? err.message : String(err),
        });
        sendError(
          res,
          500,
          'AGENT_START_FAILED',
          'Unable to start the build agent. Please try again.'
        );
      }
    }
  );

  // Poll Totalum agent status
  router.get(
    '/projects/:projectId/agent/status',
    requireOwnedProject,
    async (req: AuthedRequest, res) => {
      try {
        const projectId = req.ownedProject!.project_id;
        const user = req.verifiedUser!;
        const client = req.supabaseAdmin!;

        const remoteRes = await callTotalumApi<Record<string, unknown>>(
          config,
          `/projects/${encodeURIComponent(projectId)}/agent/status`,
          { method: 'GET', timeoutMs: 15000 }
        );

        if (!remoteRes.ok) {
          forwardTotalumFailure(res, remoteRes);
          return;
        }

        const data = remoteRes.data ?? {};
        const statusValue = asString(data.status);
        const summary = summarizeRealtimeConversation(
          data.realtimeConversation
        );
        const isFinished = statusValue === 'done' || statusValue === 'idle';

        if (statusValue || summary.errorMessage || isFinished) {
          await updateOwnedProjectInDb(client, projectId, user.id, {
            ...(statusValue ? { agent_status: statusValue } : {}),
            ...(summary.errorMessage
              ? { last_build_error: summary.errorMessage }
              : isFinished
                ? { last_build_error: null }
                : {}),
          });
        }

        res.json({
          errors: null,
          data: {
            ...data,
            status: statusValue ?? req.ownedProject!.agent_status,
            errorMessage: summary.errorMessage,
            latestMessage: summary.latestMessage,
            secretsNeeded: summary.secretsNeeded,
          },
        });
      } catch (err) {
        if (sendProjectWriteFailure(res, err, 'agent status save failed')) {
          return;
        }
        console.error('[totalum] agent status failed:', {
          error: err instanceof Error ? err.message : String(err),
        });
        sendError(
          res,
          500,
          'AGENT_STATUS_FAILED',
          'Unable to check the build status. Please try again.'
        );
      }
    }
  );

  // Poll Totalum live agent progress (stage, steps, changedFiles)
  router.get(
    '/projects/:projectId/agent/progress',
    requireOwnedProject,
    async (req: AuthedRequest, res) => {
      try {
        const projectId = req.ownedProject!.project_id;

        const remoteRes = await callTotalumApi<Record<string, unknown>>(
          config,
          `/projects/${encodeURIComponent(projectId)}/agent/progress`,
          { method: 'GET', timeoutMs: 15000 }
        );

        if (!remoteRes.ok) {
          forwardTotalumFailure(res, remoteRes);
          return;
        }

        const data = remoteRes.data ?? {};
        res.json({
          errors: null,
          data: {
            ...data,
            // Compatibility alias: the spec calls the run state `state`.
            status: asString(data.state) ?? asString(data.status),
            changedFiles: Array.isArray(data.files) ? data.files : [],
          },
        });
      } catch (err) {
        console.error('[totalum] agent progress failed:', {
          error: err instanceof Error ? err.message : String(err),
        });
        sendError(
          res,
          500,
          'AGENT_PROGRESS_FAILED',
          'Unable to check build progress. Please try again.'
        );
      }
    }
  );

  // Check if Totalum preview worker has finished updating (handles transient 503 x-totalum-preview: updating)
  router.get(
    '/projects/:projectId/preview-status',
    requireOwnedProject,
    async (req: AuthedRequest, res) => {
      try {
        const row = req.ownedProject!;
        const queryUrl = sanitizeExternalHttpsUrl(row.preview_url);
        if (!queryUrl) {
          res.json({
            errors: null,
            data: { status: 'unavailable', httpStatus: null },
          });
          return;
        }

        const probe = await probePreviewWorkerStatus(queryUrl);
        res.json({ errors: null, data: probe });
      } catch (err) {
        console.error('[totalum] preview status probe failed:', {
          error: err instanceof Error ? err.message : String(err),
        });
        sendError(
          res,
          500,
          'PREVIEW_PROBE_FAILED',
          'Unable to check the preview status. Please try again.'
        );
      }
    }
  );

  // Deploy owned project to production
  router.post(
    '/projects/:projectId/deployments/deploy',
    requireOwnedProject,
    async (req: AuthedRequest, res) => {
      try {
        const projectId = req.ownedProject!.project_id;
        const user = req.verifiedUser!;
        const client = req.supabaseAdmin!;
        const body = (req.body ?? {}) as Record<string, unknown>;
        const confirmDestructive = Boolean(
          body.confirmDestructive ?? body.confirmDestructiveMigration
        );

        const remoteRes = await callTotalumApi<Record<string, unknown>>(
          config,
          `/projects/${encodeURIComponent(projectId)}/deployments/deploy`,
          {
            method: 'POST',
            body: confirmDestructive ? { confirmDestructive: true } : {},
            timeoutMs: 30000,
          }
        );

        if (!remoteRes.ok) {
          forwardTotalumFailure(res, remoteRes);
          return;
        }

        await updateOwnedProjectInDb(client, projectId, user.id, {
          deployment_status: asString(remoteRes.data?.status) ?? 'deploying',
        });

        res.json({ errors: null, data: remoteRes.data ?? {} });
      } catch (err) {
        if (sendProjectWriteFailure(res, err, 'deployment start save failed')) {
          return;
        }
        console.error('[totalum] deployment start failed:', {
          error: err instanceof Error ? err.message : String(err),
        });
        sendError(
          res,
          500,
          'DEPLOY_START_FAILED',
          'Unable to start the deployment. Please try again.'
        );
      }
    }
  );

  // Poll production deployment status
  router.get(
    '/projects/:projectId/deployments/status',
    requireOwnedProject,
    async (req: AuthedRequest, res) => {
      try {
        const projectId = req.ownedProject!.project_id;
        const user = req.verifiedUser!;
        const client = req.supabaseAdmin!;

        const remoteRes = await callTotalumApi<Record<string, unknown>>(
          config,
          `/projects/${encodeURIComponent(projectId)}/deployments/status`,
          { method: 'GET', timeoutMs: 15000 }
        );

        if (!remoteRes.ok) {
          forwardTotalumFailure(res, remoteRes);
          return;
        }

        const data = remoteRes.data ?? {};
        const statusValue = asString(data.status);
        const errorDetails = asObject(data.errorDetails);
        const errorMessage =
          asString(errorDetails?.message) ??
          asString(errorDetails?.title) ??
          asString(data.errorMessage);

        // The status endpoint reports `liveUrl`; Get Project owns the canonical
        // productionProjectUrl, so refresh it once the publish succeeds.
        let prodUrl =
          normalizeTotalumUrl(data.liveUrl) ??
          normalizeTotalumUrl(data.productionProjectUrl);

        if (statusValue === 'success') {
          const projectRes = await callTotalumApi<Record<string, unknown>>(
            config,
            `/projects/${encodeURIComponent(projectId)}`,
            { method: 'GET', timeoutMs: 15000 }
          );
          if (projectRes.ok && projectRes.data) {
            prodUrl =
              normalizeTotalumUrl(projectRes.data.productionProjectUrl) ??
              prodUrl;
          }
        }

        if (statusValue || prodUrl) {
          await updateOwnedProjectInDb(client, projectId, user.id, {
            ...(statusValue ? { deployment_status: statusValue } : {}),
            ...(prodUrl ? { production_url: prodUrl } : {}),
            ...(errorMessage ? { last_build_error: errorMessage } : {}),
            ...(statusValue === 'success' ? { last_build_error: null } : {}),
          });
        }

        res.json({
          errors: null,
          data: {
            ...data,
            ...(errorMessage ? { errorMessage } : {}),
            ...(prodUrl ? { productionProjectUrl: prodUrl } : {}),
          },
        });
      } catch (err) {
        if (sendProjectWriteFailure(res, err, 'deployment status save failed')) {
          return;
        }
        console.error('[totalum] deployment status failed:', {
          error: err instanceof Error ? err.message : String(err),
        });
        sendError(
          res,
          500,
          'DEPLOY_STATUS_FAILED',
          'Unable to check the deployment status. Please try again.'
        );
      }
    }
  );

  return router;
}
