const express = require('express');
const router = express.Router();
const { getTips, getTip, seedTips } = require('../controllers/tipController');
const auth = require('../middleware/auth');

router.get('/', auth, getTips);
router.post('/seed', seedTips);
router.get('/:id', auth, getTip);

module.exports = router;
