import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';

const rootDir = import.meta.dirname;
const distDir = path.resolve(rootDir, 'dist');
const isProd = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
const port = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();

  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ ok: true });
  });

  if (isProd) {
    if (!fs.existsSync(path.join(distDir, 'index.html'))) {
      throw new Error('Production build not found in dist/. Run "npm run build" first.');
    }
    app.use(express.static(distDir, { index: 'index.html' }));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port} (${isProd ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
