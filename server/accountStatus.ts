import type { SupabaseClient } from '@supabase/supabase-js';

export type AccountStatusValue = 'active' | 'suspended';

export interface AccountStatusSnapshot {
  status: AccountStatusValue;
  reason: string | null;
  suspendedAt: string | null;
  /**
   * False when the account-status migration has not been applied yet. Callers
   * must treat the account as active in that case so unrelated product
   * features keep working while the gap is visible in logs.
   */
  available: boolean;
}

interface AccountStatusRow {
  account_status: string | null;
  suspension_reason: string | null;
  suspended_at: string | null;
}

function isMissingStatusTable(error: { code?: string; message?: string }): boolean {
  if (error.code === 'PGRST205' || error.code === '42P01') return true;
  const message = (error.message ?? '').toLowerCase();
  return (
    message.includes('could not find the table') ||
    message.includes('relation "public.mavly_account_status" does not exist') ||
    message.includes('relation "mavly_account_status" does not exist')
  );
}

let warnedMissingStatusTable = false;

/**
 * Reads one account's authoritative status using the supplied Supabase client.
 * The admin server passes a user-scoped client, so RLS only permits the row
 * whose user_id matches the verified JWT. No client-supplied user id is used.
 */
export async function readAccountStatus(
  client: SupabaseClient,
  userId: string
): Promise<AccountStatusSnapshot> {
  const { data, error } = await client
    .from('mavly_account_status')
    .select('account_status, suspension_reason, suspended_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    if (isMissingStatusTable(error)) {
      if (!warnedMissingStatusTable) {
        warnedMissingStatusTable = true;
        console.warn(
          '[account-status] mavly_account_status is missing; treating accounts as active until 005_account_suspension.sql is applied'
        );
      }
      return {
        status: 'active',
        reason: null,
        suspendedAt: null,
        available: false,
      };
    }
    throw new Error(`Account status lookup failed: ${error.message}`);
  }

  if (!data) {
    return {
      status: 'active',
      reason: null,
      suspendedAt: null,
      available: true,
    };
  }

  const row = data as AccountStatusRow;
  if (row.account_status !== 'active' && row.account_status !== 'suspended') {
    throw new Error('Account status row contains an unsupported status value.');
  }
  const status = row.account_status;

  return {
    status,
    reason:
      status === 'suspended' && typeof row.suspension_reason === 'string'
        ? row.suspension_reason
        : null,
    suspendedAt:
      status === 'suspended' && typeof row.suspended_at === 'string'
        ? row.suspended_at
        : null,
    available: true,
  };
}
