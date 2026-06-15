const { Router } = require('express');
const healthRoutes = require('./health.routes');

// Aggregates feature routers. Mount new resource routers here, e.g.
//   router.use('/orders', require('./orders.routes'));
const router = Router();

router.use('/', healthRoutes);

module.exports = router;
