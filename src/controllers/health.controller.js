// Health/readiness handlers. Controllers hold request/response logic only;
// business logic belongs in a services/ layer as the app grows.
exports.liveness = (req, res) => {
  res.json({ status: 'ok' });
};

exports.root = (req, res) => {
  res.json({ service: 'nodejs-api-2', message: 'Hello from nodejs-api-2!' });
};
