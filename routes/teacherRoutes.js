const express = require('express');
const router = express.Router();
const { createTeacher, updateTeacher } = require('../controllers/teacherController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Create route (Teacher only, or admin if you implement it)
router.post('/', protect, authorize('teacher'), createTeacher);

// Update route (Teacher can update 'me', or others if authorized)
router.patch('/:id', protect, updateTeacher);

module.exports = router;