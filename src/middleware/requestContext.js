const { randomUUID } = require('crypto');
const logger = require('../lib/logger');

// Attaches a correlation id and a child logger to every request. Downstream
// handlers use `req.log` so all logs for one request share the same requestId.
module.exports = function requestContext(req, res, next) {
  const requestId = req.headers['x-request-id'] || randomUUID();
  req.id = requestId;
  req.log = logger.child({ requestId });
  res.setHeader('X-Request-Id', requestId);
  next();
};
