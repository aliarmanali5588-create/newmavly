import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Request } from 'express';
import {
  verifyOwnershipHmac,
  type AgentTier,
  type CreditLimits,
  type ServerConfig,
} from './config.ts';

export interface VerifiedSupabaseUser {
  id: string;
  email: string;
}

export interface TotalumProjectRecord {
  id: string;
  project_id: string;
  requested_project_id: string | null;
  owner_id: string;
  owner_email: string;
  ownership_hmac: string;
  label: string;
  description: string | null;
  default_tier: AgentTier;
  credit_limits: CreditLimits;
  agent_status: string;
  preview_url: string | null;
  production_url: string | null;
  deployment_status: string;
  last_build_error: string | null;
  created_at: string;
  updated_at: string;
}

let cachedClient: SupabaseClient | null = null;
let cachedKeySignature = '';

export function getSupabaseAdminClient(config: ServerConfig): {
  client: SupabaseClient | null;
  missing: string[];
} {
  const missing: string[] = [];
  if (!config.supabaseUrl) missing.push('SUPABASE_URL');
  if (!config.supabaseServiceRoleKey) missing.push('SUPABASE_SERVICE_ROLE_KEY');

  if (missing.length > 0) {
    return { client: null, missing };
  }

  const nextSig = `${config.supabaseUrl}::${config.supabaseServiceRoleKey}`;
  if (!cachedClient || cachedKeySignature !== nextSig) {
    cachedClient = createClient(
      config.supabaseUrl,
      config.supabaseServiceRoleKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      }
    );
    cachedKeySignature = nextSig;
  }

  return { client: cachedClient, missing: [] };
}

export async function verifySupabaseRequestUser(
  req: Request,
  config: ServerConfig
): Promise<
  | { ok: true; user: VerifiedSupabaseUser; client: SupabaseClient }
  | { ok: false; status: number; code: string; message: string }
> {
  const { client, missing } = getSupabaseAdminClient(config);
  if (!client) {
    return {
      ok: false,
      status: 503,
      code: 'SUPABASE_UNCONFIGURED',
      message: `Server authentication is not configured (missing ${missing.join(', ')}).`,
    };
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      ok: false,
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'Sign in with your Mavly account to access live projects.',
    };
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return {
      ok: false,
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'Authentication token is empty.',
    };
  }

  const { data, error } = await client.auth.getUser(token);
  if (error || !data?.user) {
    return {
      ok: false,
      status: 401,
      code: 'INVALID_SESSION',
      message: 'Your session is invalid or expired. Please sign in again.',
    };
  }

  const email = data.user.email?.trim() ?? '';
  if (!email) {
    return {
      ok: false,
      status: 403,
      code: 'EMAIL_REQUIRED',
      message:
        'An account email address is required to launch and own Totalum projects.',
    };
  }

  return {
    ok: true,
    user: { id: data.user.id, email },
    client,
  };
}

/**
 * Explicitly filter every service-role query by owner_id because the service-role key bypasses RLS.
 */
export async function listOwnedProjectsFromDb(
  client: SupabaseClient,
  ownerId: string,
  hmacSecret: string
): Promise<TotalumProjectRecord[]> {
  const { data, error } = await client
    .from('totalum_projects')
    .select('*')
    .eq('owner_id', ownerId)
    .order('updated_at', { ascending: false });

  if (error) {
    throw new Error(`Supabase project list failed: ${error.message}`);
  }

  const rows = (data ?? []) as TotalumProjectRecord[];
  return rows.filter((row) =>
    verifyOwnershipHmac(
      row.project_id,
      ownerId,
      row.ownership_hmac,
      hmacSecret
    )
  );
}

/**
 * Explicit owner_id lookup + HMAC verification for single-project operations.
 */
export async function getOwnedProjectFromDb(
  client: SupabaseClient,
  projectId: string,
  ownerId: string,
  hmacSecret: string
): Promise<TotalumProjectRecord | null> {
  const { data, error } = await client
    .from('totalum_projects')
    .select('*')
    .eq('project_id', projectId)
    .eq('owner_id', ownerId)
    .maybeSingle();

  if (error) {
    throw new Error(`Supabase ownership lookup failed: ${error.message}`);
  }

  if (!data) return null;

  const row = data as TotalumProjectRecord;
  if (
    !verifyOwnershipHmac(
      row.project_id,
      ownerId,
      row.ownership_hmac,
      hmacSecret
    )
  ) {
    return null;
  }

  return row;
}

export async function insertOwnedProjectToDb(
  client: SupabaseClient,
  record: {
    project_id: string;
    requested_project_id: string | null;
    owner_id: string;
    owner_email: string;
    ownership_hmac: string;
    label: string;
    description: string | null;
    default_tier: AgentTier;
    credit_limits: CreditLimits;
    agent_status: string;
    preview_url: string | null;
    production_url: string | null;
    deployment_status: string;
    last_build_error: string | null;
  }
): Promise<TotalumProjectRecord> {
  const { data, error } = await client
    .from('totalum_projects')
    .insert(record)
    .select('*')
    .single();

  if (error) {
    throw new Error(`Supabase project insert failed: ${error.message}`);
  }

  return data as TotalumProjectRecord;
}

export async function updateOwnedProjectInDb(
  client: SupabaseClient,
  projectId: string,
  ownerId: string,
  patch: Partial<{
    label: string;
    description: string | null;
    default_tier: AgentTier;
    agent_status: string;
    preview_url: string | null;
    production_url: string | null;
    deployment_status: string;
    last_build_error: string | null;
  }>
): Promise<TotalumProjectRecord | null> {
  const { data, error } = await client
    .from('totalum_projects')
    .update(patch)
    .eq('project_id', projectId)
    .eq('owner_id', ownerId)
    .select('*')
    .maybeSingle();

  if (error) {
    throw new Error(`Supabase project update failed: ${error.message}`);
  }

  return (data as TotalumProjectRecord | null) ?? null;
}
