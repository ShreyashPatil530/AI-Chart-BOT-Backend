const express = require('express');
const router = express.Router();
const { processMessage, getChatHistory } = require('../controllers/chatController');

// @route   POST api/chat
// @desc    Process chat message and get AI response
router.post('/', processMessage);

// @route   GET api/chat/history/:sessionId
// @desc    Get chat history for a session
router.get('/history/:sessionId', getChatHistory);

module.exports = router;
