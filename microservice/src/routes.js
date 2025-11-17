const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => res.json({ status: 'ok' }));
router.get('/', (req, res) => res.send('Hello from microservice'));

module.exports = router;
