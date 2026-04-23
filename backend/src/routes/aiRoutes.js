const express = require('express');
const { generateContent } = require('../controllers/aiController');
// const { protect } = require('../middleware/auth'); // Optional: protect this route

const router = express.Router();

// POST /api/ai/generate
router.post('/generate', generateContent);

module.exports = router;
