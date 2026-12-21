import { createRequire } from 'node:module';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const require = createRequire(import.meta.url);

/**
 * Runs the form backend (/api/early-access, /api/notify, /api/contact) inside the Vite dev server,
 * so `npm run dev` is all you need while developing. In production `npm start` (server.js) serves them.
 */
function formApi() {
  return {
    name: 'anviq-form-api',
    configureServer(server) {
      require('./lib/env.js')();
      const routes = require('./lib/api-routes.js');
      const { smtpConfigured, TO_EMAIL } = require('./lib/mailer.js');
      server.config.logger.info(
        `  Forms → ${TO_EMAIL}${smtpConfigured() ? '' : ' (SMTP_PASS missing in .env: emails are printed here, not sent)'}`,
      );
      server.middlewares.use((req, res, next) => {
        const route = routes[(req.url || '').split('?')[0]];
        if (!route) return next();
        Promise.resolve(route(req, res)).catch((err) => {
          server.config.logger.error(err.stack || String(err));
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: 'Server error. Please try again.' }));
        });
      });
    },
  };
}

// `npm run dev` → website + forms on http://localhost:5173
export default defineConfig({
  plugins: [react(), formApi()],
});
