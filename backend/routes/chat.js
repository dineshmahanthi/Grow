const express = require('express');
const router = express.Router();
const { sendMessage, getHistory, clearHistory } = require('../controllers/chatController');
const auth = require('../middleware/auth');

router.post('/send', auth, sendMessage);
router.get('/history/:sessionId', auth, getHistory);
router.delete('/history/:sessionId', auth, clearHistory);

module.exports = router;
