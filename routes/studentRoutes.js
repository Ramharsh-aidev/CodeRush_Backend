const express = require('express');
const router = express.Router();
const { createStudent, updateStudent } = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Create route (Teacher only)
router.post('/', protect, authorize('teacher'), createStudent);

// Update route (Student can update 'me', Teacher can update any)
router.patch('/:id', protect, updateStudent);

module.exports = router;