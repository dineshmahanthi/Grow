const express = require('express');
const router = express.Router();
const {
  analyzeJob,
  getUserJobs,
  getJob,
  deleteJob,
  getSkillGap,
} = require('../controllers/jobController');
const auth = require('../middleware/auth');

router.post('/analyze', auth, analyzeJob);
router.get('/', auth, getUserJobs);
router.get('/:id', auth, getJob);
router.delete('/:id', auth, deleteJob);
router.get('/:id/skill-gap', auth, getSkillGap);

module.exports = router;
