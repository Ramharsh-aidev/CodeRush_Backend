const express = require('express');
const router = express.Router();
const { createTestScore, getTestScores } = require('../controllers/testScoreController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Teachers can create and view test scores
router.route('/')
    .post(protect, authorize('teacher'), createTestScore)
    .get(protect, authorize('teacher'), getTestScores);

module.exports = router;