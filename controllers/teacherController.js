const asyncHandler = require('express-async-handler');
const Teacher = require('../models/Teacher');
const User = require('../models/User');

// @desc    Create a teacher profile
// @route   POST /api/teachers
// @access  Private/Teacher (e.g., admin or another teacher for new teacher)
const createTeacher = asyncHandler(async (req, res) => {
    const { userId, name, subject } = req.body;

    if (!userId || !name || !subject) {
        res.status(400);
        throw new Error('Please provide user ID, name, and subject.');
    }

    const user = await User.findById(userId);
    if (!user) {
        res.status(404);
        throw new Error('User not found.');
    }
    if (user.userType !== 'teacher') {
        res.status(400);
        throw new Error('User is not of type "teacher".');
    }

    // Check if teacher profile already exists for this user
    const existingTeacher = await Teacher.findOne({ user: userId });
    if (existingTeacher) {
        res.status(400);
        throw new Error('A teacher profile already exists for this user.');
    }

    const teacher = await Teacher.create({
        user: userId,
        name,
        subject,
    });

    res.status(201).json(teacher);
});

// @desc    Update teacher profile
// @route   PATCH /api/teachers/:id
// @access  Private/Teacher (own profile) or Teacher/Admin (any profile)
const updateTeacher = asyncHandler(async (req, res) => {
    let teacherId = req.params.id;

    // Allow teacher to update their own profile using 'me'
    if (teacherId === 'me') {
        const teacherProfile = await Teacher.findOne({ user: req.user._id });
        if (!teacherProfile) {
            res.status(404);
            throw new Error('Teacher profile not found for current user.');
        }
        teacherId = teacherProfile._id;
    }

    let teacher = await Teacher.findById(teacherId);

    if (!teacher) {
        res.status(404);
        throw new Error('Teacher not found');
    }

    // Authorization: A teacher can only update their own profile
    // Other teachers/admins might be allowed (depends on your `authorize` middleware,
    // here we'll assume `authorize(['teacher', 'admin'])` handles it)
    if (req.user.userType === 'teacher' && teacher.user.toString() !== req.user._id.toString()) {
         // For this example, only the teacher themselves can update their profile unless admin
        if (req.user.userType !== 'admin') { // If you have an admin role
            res.status(403);
            throw new Error('Not authorized to update this teacher profile.');
        }
    }

    // Prevent updating the 'user' field
    if (req.body.userId) {
        res.status(400);
        throw new Error('Changing the associated user is not allowed.');
    }

    const updatedTeacher = await Teacher.findByIdAndUpdate(
        teacherId,
        req.body,
        { new: true, runValidators: true }
    );

    res.json(updatedTeacher);
});

module.exports = {
    createTeacher,
    updateTeacher,
};