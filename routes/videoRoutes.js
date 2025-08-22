const express = require('express');
const router = express.Router();
const {
    createVideo,
    getVideos,
    getVideoById,
    updateVideo,
    deleteVideo
} = require('../controllers/videoController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Teachers can create, update, delete videos. All authenticated users can view.
router.route('/')
    .post(protect, authorize('teacher'), createVideo)
    .get(protect, getVideos); // All authenticated can view

router.route('/:id')
    .get(protect, getVideoById) // All authenticated can view
    .patch(protect, authorize('teacher'), updateVideo)
    .delete(protect, authorize('teacher'), deleteVideo);

module.exports = router;