/* The form endpoints, shared by server.js (production) and vite.config.mjs (npm run dev) */
module.exports = {
  '/api/early-access': require('../api/early-access'),
  '/api/notify': require('../api/notify'),
  '/api/contact': require('../api/contact'),
};
