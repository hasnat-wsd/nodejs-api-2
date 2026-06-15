// Centralised, environment-driven configuration. Import this instead of reading
// process.env throughout the codebase, so every setting has one definition and
// one default.
const config = {
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3000,
  logLevel: process.env.LOG_LEVEL,
  serviceName: process.env.ELASTIC_APM_SERVICE_NAME || 'nodejs-api-2',
};

config.isProduction = config.env === 'production';

module.exports = config;
