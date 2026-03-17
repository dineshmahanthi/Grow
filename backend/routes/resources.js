const express = require('express');
const router = express.Router();
const {
  getResources,
  getResourcesBySkill,
  seedResources,
} = require('../controllers/resourceController');
const auth = require('../middleware/auth');

router.get('/', auth, getResources);
router.post('/seed', seedResources);
router.get('/skill/:skill', auth, getResourcesBySkill);

module.exports = router;
