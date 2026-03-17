const express = require('express');
const router = express.Router();
const { getDrives, getDrive, getUpcoming } = require('../controllers/placementController');
const auth = require('../middleware/auth');

router.get('/', auth, getDrives);
router.get('/upcoming', auth, getUpcoming);
router.get('/:id', auth, getDrive);

module.exports = router;
