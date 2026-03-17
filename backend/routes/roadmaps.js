const express = require('express');
const router = express.Router();
const {
  generateRoadmap,
  getUserRoadmaps,
  getRoadmap,
  updateStatus,
} = require('../controllers/roadmapController');
const auth = require('../middleware/auth');

router.post('/generate', auth, generateRoadmap);
router.get('/', auth, getUserRoadmaps);
router.get('/:id', auth, getRoadmap);
router.put('/:id/status', auth, updateStatus);

module.exports = router;
