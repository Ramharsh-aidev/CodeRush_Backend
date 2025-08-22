const asyncHandler = require('express-async-handler');
const Student = require('../models/Student');
const TestScore = require('../models/TestScore');

// @desc    Get detailed student information for teachers
// @route   GET /api/details/students
// @access  Private/Teacher
const getTeacherStudentDetails = asyncHandler(async (req, res) => {
    // Fetch all students
    const students = await Student.find({}).select('name studentClass simulationsViewed').sort({ name: 1 });

    const detailedStudents = [];

    for (const student of students) {
        // Find all test scores for the current student
        const testScores = await TestScore.find({ student: student._id })
            .populate('test', 'name subject') // Populate test details
            .select('test marksScored dateTaken'); // Select specific fields

        detailedStudents.push({
            studentId: student._id,
            studentName: student.name,
            studentClass: student.studentClass,
            simulationsViewed: student.simulationsViewed,
            testScores: testScores.map(score => ({
                testScoreId: score._id,
                testName: score.test.name,
                testSubject: score.test.subject,
                marksScored: score.marksScored,
                dateTaken: score.dateTaken,
            })),
        });
    }

    res.json(detailedStudents);
});

module.exports = {
    getTeacherStudentDetails,
};