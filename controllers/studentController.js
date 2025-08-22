const asyncHandler = require('express-async-handler');
const Student = require('../models/Student');
const User = require('../models/User');

// @desc    Create a student profile
// @route   POST /api/students
// @access  Private/Teacher
const createStudent = asyncHandler(async (req, res) => {
    const { userId, name, studentClass, simulationsViewed } = req.body;

    if (!userId || !name || !studentClass) {
        res.status(400);
        throw new Error('Please provide user ID, name, and student class.');
    }

    const user = await User.findById(userId);
    if (!user) {
        res.status(404);
        throw new Error('User not found.');
    }
    if (user.userType !== 'student') {
        res.status(400);
        throw new Error('User is not of type "student".');
    }

    // Check if student profile already exists for this user
    const existingStudent = await Student.findOne({ user: userId });
    if (existingStudent) {
        res.status(400);
        throw new Error('A student profile already exists for this user.');
    }

    const student = await Student.create({
        user: userId,
        name,
        studentClass,
        simulationsViewed: simulationsViewed || 0,
    });

    res.status(201).json(student);
});

// @desc    Update student profile
// @route   PATCH /api/students/:id
// @access  Private/Student (own profile) or Teacher (any profile)
const updateStudent = asyncHandler(async (req, res) => {
    let studentId = req.params.id;

    // Allow student to update their own profile using 'me'
    if (studentId === 'me') {
        const studentProfile = await Student.findOne({ user: req.user._id });
        if (!studentProfile) {
            res.status(404);
            throw new Error('Student profile not found for current user.');
        }
        studentId = studentProfile._id;
    }

    let student = await Student.findById(studentId);

    if (!student) {
        res.status(404);
        throw new Error('Student not found');
    }

    // Authorization: A student can only update their own profile
    // A teacher can update any student's profile
    if (req.user.userType === 'student' && student.user.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to update this student profile.');
    }

    // Prevent updating the 'user' field
    if (req.body.userId) {
        res.status(400);
        throw new Error('Changing the associated user is not allowed.');
    }

    const updatedStudent = await Student.findByIdAndUpdate(
        studentId,
        req.body,
        { new: true, runValidators: true }
    );

    res.json(updatedStudent);
});

module.exports = {
    createStudent,
    updateStudent,
};