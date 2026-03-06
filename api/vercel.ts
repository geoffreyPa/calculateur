import * as path from 'path';

// Cached Express handler for warm Lambda invocations
let handlerPromise: Promise<any> | null = null;

// Dynamic require using path.resolve prevents esbuild from statically
// bundling the pre-compiled NestJS webpack output
function loadNestApp() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const distMain = require(path.resolve(__dirname, 'dist', 'main'));
  return distMain.initApp().then((app: any) => app.getHttpAdapter().getInstance());
}

export default async function handler(req: any, res: any) {
  if (!handlerPromise) {
    handlerPromise = loadNestApp();
  }
  const expressApp = await handlerPromise;
  expressApp(req, res);
}
