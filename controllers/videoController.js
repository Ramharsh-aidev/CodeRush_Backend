const asyncHandler = require('express-async-handler');
const Video = require('../models/Video');

// @desc    Create a new video
// @route   POST /api/videos
// @access  Private/Teacher
const createVideo = asyncHandler(async (req, res) => {
    const { subject, path, name } = req.body;

    if (!subject || !path || !name) {
        res.status(400);
        throw new Error('Please include all fields: subject, path, and name.');
    }

    const video = await Video.create({ subject, path, name });
    res.status(201).json(video);
});

// @desc    Get all videos
// @route   GET /api/videos
// @access  Private/Authenticated
const getVideos = asyncHandler(async (req, res) => {
    const videos = await Video.find({});
    res.json(videos);
});

// @desc    Get a single video by ID
// @route   GET /api/videos/:id
// @access  Private/Authenticated
const getVideoById = asyncHandler(async (req, res) => {
    const video = await Video.findById(req.params.id);

    if (video) {
        res.json(video);
    } else {
        res.status(404);
        throw new Error('Video not found');
    }
});

// @desc    Update a video
// @route   PATCH /api/videos/:id
// @access  Private/Teacher
const updateVideo = asyncHandler(async (req, res) => {
    const video = await Video.findById(req.params.id);

    if (!video) {
        res.status(404);
        throw new Error('Video not found');
    }

    const updatedVideo = await Video.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );

    res.json(updatedVideo);
});

// @desc    Delete a video
// @route   DELETE /api/videos/:id
// @access  Private/Teacher
const deleteVideo = asyncHandler(async (req, res) => {
    const video = await Video.findById(req.params.id);

    if (!video) {
        res.status(404);
        throw new Error('Video not found');
    }

    await video.deleteOne(); // Use deleteOne() or remove()
    res.json({ message: 'Video removed' });
});

module.exports = {
    createVideo,
    getVideos,
    getVideoById,
    updateVideo,
    deleteVideo,
};