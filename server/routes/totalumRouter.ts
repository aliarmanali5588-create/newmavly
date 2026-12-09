import { Router, type NextFunction, type Request, type Response } from 'express';
import {
  clampCreditLimits,
  computeOwnershipHmac,
  isValidTotalumProjectId,
  normalizeAgentTier,
  sanitizeExternalHttpsUrl,
  type ServerConfig,
} from '../config.ts';
import {
  getOwnedProjectFromDb,
  insertOwnedProjectToDb,
  listOwnedProjectsFromDb,
  updateOwnedProjectInDb,
  verifySupabaseRequestUser,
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

function normalizeRemoteProjectSnapshot(
  raw: Record<string, unknown> | null,
  dbRow: TotalumProjectRecord
) {
  const r = raw ?? {};
  const previewUrl =
    sanitizeExternalHttpsUrl(r.temporalDevelopmentProjectUrl) ??
    sanitizeExternalHttpsUrl(r.previewUrl) ??
    sanitizeExternalHttpsUrl(dbRow.preview_url);
  const productionUrl =
    sanitizeExternalHttpsUrl(r.productionProjectUrl) ??
    sanitizeExternalHttpsUrl(r.productionUrl) ??
    sanitizeExternalHttpsUrl(dbRow.production_url);

  return {
    ...sanitizeDbProjectRow(dbRow),
    temporalDevelopmentProjectUrl: previewUrl,
    productionProjectUrl: productionUrl,
    previewUrl,
    productionUrl,
    agentStatus:
      typeof r.agentStatus === 'string'
        ? r.agentStatus
        : typeof r.status === 'string'
          ? r.status
          : dbRow.agent_status,
    deploymentStatus:
      typeof r.deploymentStatus === 'string'
        ? r.deploymentStatus
        : dbRow.deployment_status,
    creditLimits: dbRow.credit_limits,
    remoteMeta: {
      createdAt: typeof r.createdAt === 'string' ? r.createdAt : dbRow.created_at,
      updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : dbRow.updated_at,
    },
  };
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
          config.supabaseUrl && config.supabaseServiceRoleKey
        ),
        ready: Boolean(
          config.hmacSecret &&
            config.totalumApiKey &&
            config.supabaseUrl &&
            config.supabaseServiceRoleKey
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
      const msg =
        err instanceof Error ? err.message : 'Authentication check failed.';
      sendError(res, 500, 'AUTH_CHECK_FAILED', msg);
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
      const msg =
        err instanceof Error ? err.message : 'Ownership verification failed.';
      sendError(res, 500, 'OWNERSHIP_CHECK_FAILED', msg);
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
      const msg =
        err instanceof Error ? err.message : 'Unable to list projects.';
      sendError(res, 500, 'LIST_PROJECTS_FAILED', msg);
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
      if (prompt.length > 12000) {
        sendError(
          res,
          400,
          'PROMPT_TOO_LONG',
          'Prompt must be 12,000 characters or fewer.'
        );
        return;
      }

      const tier = normalizeAgentTier(body.tier ?? body.modelTier);
      const creditLimits = clampCreditLimits(body.creditLimits);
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

      const totalumRes = await callTotalumApi<Record<string, unknown>>(
        config,
        '/projects/launch',
        {
          method: 'POST',
          body: {
            prompt,
            ownerEmail: user.email,
            label,
            ...(description ? { description } : {}),
            ...(requestedProjectId ? { projectId: requestedProjectId } : {}),
            model: { tier },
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
        typeof returnedData.projectId === 'string'
          ? returnedData.projectId
          : typeof (returnedData.project as Record<string, unknown> | undefined)
                ?.projectId === 'string'
            ? ((returnedData.project as Record<string, unknown>)
                .projectId as string)
            : '';

      if (!authorativeProjectId) {
        sendError(
          res,
          502,
          'INVALID_TOTALUM_RESPONSE',
          'Totalum did not return a valid projectId on launch.'
        );
        return;
      }

      const ownershipHmac = computeOwnershipHmac(
        authorativeProjectId,
        user.id,
        config.hmacSecret
      );

      const agentRunId =
        typeof returnedData.agentRunId === 'string'
          ? returnedData.agentRunId
          : typeof returnedData.runId === 'string'
            ? returnedData.runId
            : null;

      const previewUrl = sanitizeExternalHttpsUrl(
        returnedData.temporalDevelopmentProjectUrl
      );

      const savedRow = await insertOwnedProjectToDb(client, {
        project_id: authorativeProjectId,
        requested_project_id: requestedProjectId ?? null,
        owner_id: user.id,
        owner_email: user.email,
        ownership_hmac: ownershipHmac,
        label,
        description,
        default_tier: tier,
        credit_limits: creditLimits,
        agent_status:
          typeof returnedData.status === 'string'
            ? returnedData.status
            : 'queued',
        preview_url: previewUrl,
        production_url: null,
        deployment_status: 'not_deployed',
        last_build_error: null,
      });

      res.status(201).json({
        errors: null,
        data: {
          project: normalizeRemoteProjectSnapshot(returnedData, savedRow),
          projectId: authorativeProjectId,
          agentRunId,
          tier,
          creditLimits,
        },
      });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to launch project.';
      sendError(res, 500, 'LAUNCH_PROJECT_FAILED', msg);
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
        const nextPreviewUrl = sanitizeExternalHttpsUrl(
          remoteData.temporalDevelopmentProjectUrl
        );
        const nextProductionUrl = sanitizeExternalHttpsUrl(
          remoteData.productionProjectUrl
        );

        const updatedRow =
          (await updateOwnedProjectInDb(client, projectId, user.id, {
            ...(nextPreviewUrl !== null ? { preview_url: nextPreviewUrl } : {}),
            ...(nextProductionUrl !== null
              ? { production_url: nextProductionUrl }
              : {}),
            ...(typeof remoteData.agentStatus === 'string'
              ? { agent_status: remoteData.agentStatus }
              : {}),
            ...(typeof remoteData.deploymentStatus === 'string'
              ? { deployment_status: remoteData.deploymentStatus }
              : {}),
          })) ?? req.ownedProject!;

        res.json({
          errors: null,
          data: normalizeRemoteProjectSnapshot(remoteData, updatedRow),
        });
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'Failed to load project.';
        sendError(res, 500, 'GET_PROJECT_FAILED', msg);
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
        const msg =
          err instanceof Error ? err.message : 'Failed to update project.';
        sendError(res, 500, 'UPDATE_PROJECT_FAILED', msg);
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
        if (prompt.length > 12000) {
          sendError(
            res,
            400,
            'PROMPT_TOO_LONG',
            'Prompt must be 12,000 characters or fewer.'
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
            body: {
              prompt,
              model: { tier },
            },
            timeoutMs: 25000,
          }
        );

        if (!remoteRes.ok) {
          forwardTotalumFailure(res, remoteRes);
          return;
        }

        await updateOwnedProjectInDb(client, projectId, user.id, {
          default_tier: tier,
          agent_status: 'queued',
          last_build_error: null,
        });

        res.json({
          errors: null,
          data: {
            ...(remoteRes.data ?? {}),
            tier,
          },
        });
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'Failed to start agent run.';
        sendError(res, 500, 'AGENT_START_FAILED', msg);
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
        const runId =
          typeof req.query.runId === 'string' ? req.query.runId.trim() : '';
        const querySuffix = runId
          ? `?runId=${encodeURIComponent(runId)}`
          : '';

        const remoteRes = await callTotalumApi<Record<string, unknown>>(
          config,
          `/projects/${encodeURIComponent(projectId)}/agent/status${querySuffix}`,
          { method: 'GET', timeoutMs: 15000 }
        );

        if (!remoteRes.ok) {
          forwardTotalumFailure(res, remoteRes);
          return;
        }

        const data = remoteRes.data ?? {};
        const statusValue =
          typeof data.status === 'string' ? data.status : undefined;
        const buildObj =
          data.buildResult && typeof data.buildResult === 'object'
            ? (data.buildResult as Record<string, unknown>)
            : null;
        const errorText =
          typeof data.errorMessage === 'string'
            ? data.errorMessage
            : buildObj && typeof buildObj.error === 'string'
              ? buildObj.error
              : null;

        if (statusValue || errorText !== null) {
          await updateOwnedProjectInDb(client, projectId, user.id, {
            ...(statusValue ? { agent_status: statusValue } : {}),
            ...(errorText !== null ? { last_build_error: errorText } : {}),
          });
        }

        res.json({ errors: null, data });
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'Failed to check agent status.';
        sendError(res, 500, 'AGENT_STATUS_FAILED', msg);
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
        const runId =
          typeof req.query.runId === 'string' ? req.query.runId.trim() : '';
        const querySuffix = runId
          ? `?runId=${encodeURIComponent(runId)}`
          : '';

        const remoteRes = await callTotalumApi<Record<string, unknown>>(
          config,
          `/projects/${encodeURIComponent(projectId)}/agent/progress${querySuffix}`,
          { method: 'GET', timeoutMs: 15000 }
        );

        if (!remoteRes.ok) {
          forwardTotalumFailure(res, remoteRes);
          return;
        }

        res.json({ errors: null, data: remoteRes.data ?? {} });
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Failed to check agent progress.';
        sendError(res, 500, 'AGENT_PROGRESS_FAILED', msg);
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
        const msg =
          err instanceof Error ? err.message : 'Preview status probe failed.';
        sendError(res, 500, 'PREVIEW_PROBE_FAILED', msg);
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
        const confirmDestructiveMigration = Boolean(
          body.confirmDestructiveMigration
        );

        const remoteRes = await callTotalumApi<Record<string, unknown>>(
          config,
          `/projects/${encodeURIComponent(projectId)}/deployments/deploy`,
          {
            method: 'POST',
            body: confirmDestructiveMigration
              ? { confirmDestructiveMigration: true }
              : {},
            timeoutMs: 30000,
          }
        );

        if (!remoteRes.ok) {
          forwardTotalumFailure(res, remoteRes);
          return;
        }

        await updateOwnedProjectInDb(client, projectId, user.id, {
          deployment_status: 'queued',
        });

        res.json({ errors: null, data: remoteRes.data ?? {} });
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'Failed to start deployment.';
        sendError(res, 500, 'DEPLOY_START_FAILED', msg);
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
        const statusValue =
          typeof data.status === 'string' ? data.status : undefined;
        const prodUrl = sanitizeExternalHttpsUrl(data.productionProjectUrl);

        if (statusValue || prodUrl) {
          await updateOwnedProjectInDb(client, projectId, user.id, {
            ...(statusValue ? { deployment_status: statusValue } : {}),
            ...(prodUrl ? { production_url: prodUrl } : {}),
          });
        }

        res.json({
          errors: null,
          data: {
            ...data,
            ...(prodUrl ? { productionProjectUrl: prodUrl } : {}),
          },
        });
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Failed to check deployment status.';
        sendError(res, 500, 'DEPLOY_STATUS_FAILED', msg);
      }
    }
  );

  return router;
}
