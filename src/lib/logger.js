// Common Winston logger.
//
// Logs structured JSON in production (easy to ship to ELK/Datadog) and a
// human-readable, colourised format in development. Import this everywhere
// instead of using console.log.
const winston = require('winston');
const config = require('../config');

const logger = winston.createLogger({
  level: config.logLevel || (config.isProduction ? 'info' : 'debug'),
  defaultMeta: { service: config.serviceName },
  format: config.isProduction
    ? winston.format.combine(winston.format.timestamp(), winston.format.json())
    : winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp({ format: 'HH:mm:ss' }),
        winston.format.printf(
          ({ timestamp, level, message, ...meta }) =>
            `${timestamp} ${level}: ${message}${
              Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : ''
            }`,
        ),
      ),
  transports: [new winston.transports.Console()],
});

module.exports = logger;
