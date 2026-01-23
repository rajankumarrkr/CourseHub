const express = require('express');
const router = express.Router();
const { getAIResponse } = require('../controllers/aiController');

// @desc    Get AI completion
// @route   POST /api/ai/chat
// @access  Public (or Private if you want to restrict)
router.post('/chat', getAIResponse);

module.exports = router;
