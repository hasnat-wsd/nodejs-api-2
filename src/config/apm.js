// Elastic APM agent.
//
// IMPORTANT: this module must be required before any other module (including
// express) so the agent can instrument them. `src/index.js` requires it on its
// very first line.
//
// Config is read from the environment so the same image runs everywhere. See
// https://www.elastic.co/guide/en/apm/agent/nodejs/current/configuration.html
const apm = require('elastic-apm-node').start({
  serviceName: process.env.ELASTIC_APM_SERVICE_NAME || 'nodejs-api-2',
  serverUrl: process.env.ELASTIC_APM_SERVER_URL,
  secretToken: process.env.ELASTIC_APM_SECRET_TOKEN,
  environment: process.env.NODE_ENV || 'development',
  // Disable the agent entirely when no server URL is configured (e.g. local
  // dev) so the app boots without an APM server.
  active: Boolean(process.env.ELASTIC_APM_SERVER_URL),
});

module.exports = apm;
