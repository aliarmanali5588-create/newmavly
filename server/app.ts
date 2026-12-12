import express, { type Express } from 'express';
import { createAccountRouter } from './routes/accountRouter.ts';
import { createAdminRouter } from './routes/adminRouter.ts';
import { createTotalumRouter } from './routes/totalumRouter.ts';
import type { ServerConfig } from './config.ts';

/**
 * Builds the JSON API (no static assets).
 *
 * Used by `server.ts` for local development/production and by
 * `api/index.ts` when the app runs as a Vercel serverless function.
 */
export function createApiApp(config: ServerConfig): Express {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '512kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      mode: config.isProd ? 'production' : 'development',
    });
  });

  app.use('/api/totalum', createTotalumRouter(config));
  app.use('/api/account', createAccountRouter(config));
  app.use('/api/admin', createAdminRouter(config));

  app.use('/api', (_req, res) => {
    res.status(404).json({
      errors: {
        errorCode: 'NOT_FOUND',
        errorMessage: 'API endpoint not found.',
      },
      data: null,
    });
  });

  return app;
}
