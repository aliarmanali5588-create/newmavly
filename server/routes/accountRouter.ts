import { Router, type Response } from 'express';
import type { ServerConfig } from '../config.ts';
import { readAccountStatus } from '../accountStatus.ts';
import { verifySupabaseRequestUser } from '../supabaseAdmin.ts';

function sendAccountError(
  res: Response,
  status: number,
  errorCode: string,
  errorMessage: string
): void {
  if (status === 401) {
    res.setHeader('WWW-Authenticate', 'Bearer');
  }
  res.status(status).json({
    errors: { errorCode, errorMessage },
    data: null,
  });
}

/**
 * Small authenticated surface used by the app shell to render the suspension
 * screen and to revalidate status when Realtime is unavailable. It deliberately
 * does not perform protected work, so a suspended account may still call it.
 */
export function createAccountRouter(config: ServerConfig): Router {
  const router = Router();

  router.get('/status', async (req, res) => {
    try {
      const auth = await verifySupabaseRequestUser(req, config);
      if (!auth.ok) {
        sendAccountError(res, auth.status, auth.code, auth.message);
        return;
      }

      const snapshot = await readAccountStatus(auth.client, auth.user.id);
      if (!snapshot.available) {
        sendAccountError(
          res,
          503,
          'ACCOUNT_STATUS_UNAVAILABLE',
          'Your account status could not be verified. Please try again.'
        );
        return;
      }

      res.setHeader('Cache-Control', 'no-store');
      res.json({
        errors: null,
        data: {
          status: snapshot.status,
          reason: snapshot.reason,
          suspendedAt: snapshot.suspendedAt,
          available: snapshot.available,
        },
      });
    } catch (err) {
      console.error('[account] status lookup failed', {
        error: err instanceof Error ? err.message : String(err),
      });
      sendAccountError(
        res,
        503,
        'ACCOUNT_STATUS_UNAVAILABLE',
        'Your account status could not be verified. Please try again.'
      );
    }
  });

  return router;
}
