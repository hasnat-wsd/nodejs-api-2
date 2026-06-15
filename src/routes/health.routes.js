const { Router } = require('express');
const health = require('../controllers/health.controller');

const router = Router();

router.get('/healthz', health.liveness);
router.get('/', health.root);

module.exports = router;
