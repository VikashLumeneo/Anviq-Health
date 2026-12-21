/* Loads .env (KEY=value lines) into process.env without extra packages */
const fs = require('fs');
const path = require('path');

module.exports = function loadEnv(dir = path.join(__dirname, '..')) {
  try {
    fs.readFileSync(path.join(dir, '.env'), 'utf8').split(/\r?\n/).forEach((line) => {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    });
  } catch (_) { /* no .env yet */ }
};
