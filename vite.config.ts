import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleApi } from './server/api';

/**
 * Serves the contact / newsletter endpoints from the same origin as the app
 * during development, so the forms are real without a second process.
 */
function apiRoutes(): Plugin {
  return {
    name: 'riverbend-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next();
        handleApi(req, res).catch((error) => {
          console.error('[api]', error);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('content-type', 'application/json');
          }
          res.end(JSON.stringify({ error: 'Something went wrong. Please try again.' }));
        });
      });
    },
  };
}

/** Hosts the preview proxy may use. Unset flag keeps Vite's default protection. */
function previewAllowedHosts(): string[] {
  const hosts = ['localhost', '127.0.0.1'];
  if (process.env.BASE44_PREVIEW_MODE === '1') {
    const suffix = process.env.BASE44_PUBLIC_HOST_SUFFIX;
    const domain = process.env.BASE44_SANDBOX_HOST_DOMAIN;
    if (suffix) hosts.push(`3000-${suffix}`, `.${suffix}`);
    if (domain) hosts.push(`.${domain}`);
  }
  return hosts;
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiRoutes()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: previewAllowedHosts(),
  },
});
