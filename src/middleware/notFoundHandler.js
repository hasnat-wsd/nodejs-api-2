// Converts unmatched routes into a 404 handled by the central error handler.
module.exports = function notFoundHandler(req, res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
};
