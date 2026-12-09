import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { assertServerConfig } from './server/config.ts';
import { createTotalumRouter } from './server/routes/totalumRouter.ts';

async function startServer() {
  const config = assertServerConfig();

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

  app.use('/api', (_req, res) => {
    res.status(404).json({
      errors: {
        errorCode: 'NOT_FOUND',
        errorMessage: 'API endpoint not found.',
      },
      data: null,
    });
  });

  if (!config.isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');

    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir, { index: false }));
    }

    app.get('*', (_req, res) => {
      if (fs.existsSync(indexHtmlPath)) {
        res.sendFile(indexHtmlPath);
      } else {
        res
          .status(500)
          .send('Production build missing. Run `npm run build` before starting.');
      }
    });
  }

  app.listen(config.port, '0.0.0.0', () => {
    console.log(
      `[mavly-server] Listening on http://0.0.0.0:${config.port} (${
        config.isProd ? 'production' : 'development'
      })`
    );
  });
}

startServer().catch((err) => {
  console.error('[mavly-server] Failed to start:', err);
  process.exit(1);
});
