const express = require('express');
const router = express.Router();
const { getTeacherStudentDetails } = require('../controllers/detailsController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Teachers only can access this detailed student information
router.get('/students', protect, authorize('teacher'), getTeacherStudentDetails);

module.exports = router;