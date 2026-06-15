const config = require('../config');

// Central Express error handler. Keeps responses consistent and never leaks
// stack traces in production. Must be registered last (4-arg signature).
// eslint-disable-next-line no-unused-vars
module.exports = function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  (req.log || console).error(err.message, { status, stack: err.stack });
  res.status(status).json({
    error: {
      message: status >= 500 && config.isProduction ? 'Internal Server Error' : err.message,
      status,
      requestId: req.id,
    },
  });
};
