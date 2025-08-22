const asyncHandler = require('express-async-handler');
const TestScore = require('../models/TestScore');
const Student = require('../models/Student');
const Test = require('../models/Test');

// @desc    Create a new test score
// @route   POST /api/test-scores
// @access  Private/Teacher
const createTestScore = asyncHandler(async (req, res) => {
    const { studentId, testId, marksScored } = req.body;

    if (!studentId || !testId || marksScored === undefined) {
        res.status(400);
        throw new Error('Please provide student ID, test ID, and marks scored.');
    }

    const student = await Student.findById(studentId);
    const test = await Test.findById(testId);

    if (!student || !test) {
        res.status(404);
        throw new Error('Student or Test not found.');
    }

    // Check for unique constraint (student + test)
    const existingScore = await TestScore.findOne({ student: studentId, test: testId });
    if (existingScore) {
        res.status(400);
        throw new Error('A test score already exists for this student and test.');
    }

    const testScore = await TestScore.create({
        student: studentId,
        test: testId,
        marksScored,
    });

    res.status(201).json(testScore);
});

// @desc    Get all test scores (could be filtered by student/test)
// @route   GET /api/test-scores
// @access  Private/Teacher
const getTestScores = asyncHandler(async (req, res) => {
    const { studentId, testId } = req.query;
    let filter = {};
    if (studentId) filter.student = studentId;
    if (testId) filter.test = testId;

    const testScores = await TestScore.find(filter)
        .populate('student', 'name studentClass') // Populate student name and class
        .populate('test', 'name subject'); // Populate test name and subject

    res.json(testScores);
});

module.exports = {
    createTestScore,
    getTestScores,
};