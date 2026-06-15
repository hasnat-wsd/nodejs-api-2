// Start the APM agent first so it can instrument everything required below it.
require('./config/apm');

const createApp = require('./app');
const config = require('./config');
const logger = require('./lib/logger');

const app = createApp();

const server = app.listen(config.port, () => {
  logger.info('nodejs-api-2 listening', { port: config.port, env: config.env });
});

// Graceful shutdown on container stop / Ctrl-C.
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    logger.info(`received ${signal}, shutting down`);
    server.close(() => process.exit(0));
  });
}

module.exports = server;
