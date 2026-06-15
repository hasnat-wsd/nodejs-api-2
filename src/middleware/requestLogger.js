// Logs one structured line per completed request, including latency. Relies on
// `req.log` set by requestContext so the line carries the correlation id.
module.exports = function requestLogger(req, res, next) {
  const startedAt = process.hrtime.bigint();
  res.on('finish', () => {
    const durationMs = Number(process.hrtime.bigint() - startedAt) / 1e6;
    (req.log || console).info('request handled', {
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      durationMs: Math.round(durationMs),
    });
  });
  next();
};
