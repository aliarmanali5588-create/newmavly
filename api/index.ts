import type { Request, Response } from 'express';
import type { Express } from 'express';
import { assertServerConfig } from '../server/config.ts';
import { createApiApp } from '../server/app.ts';

/**
 * Vercel serverless entrypoint.
 *
 * `vercel.json` rewrites `/api/*` here, so the original request path is
 * preserved and the Express router sees `/api/...` exactly as it does when
 * running `server.ts` locally.
 */
let cachedApp: Express | null = null;

function getApp(): Express {
  if (!cachedApp) {
    cachedApp = createApiApp(assertServerConfig());
  }
  return cachedApp;
}

export default function handler(req: Request, res: Response): void {
  try {
    getApp()(req, res);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Server configuration error.';
    console.error('[vercel] API bootstrap failed:', error);
    if (res.headersSent) {
      res.end();
      return;
    }
    res.statusCode = 500;
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.end(
      JSON.stringify({
        errors: {
          errorCode: 'SERVER_MISCONFIGURED',
          errorMessage: message,
        },
        data: null,
      })
    );
  }
}
