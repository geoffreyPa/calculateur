import { initApp } from './vercel-handler';

export { initApp };

// Only start the HTTP server when running locally (not on Vercel)
if (!process.env['VERCEL']) {
  (async () => {
    const app = await initApp();
    const port = parseInt(process.env['API_PORT'] ?? '3001', 10);
    await app.listen(port);
    console.log(`🚀 API running on http://localhost:${port}/api`);
  })();
}
