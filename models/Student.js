const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true, // OneToOne relationship with User
    },
    name: {
        type: String,
        required: true,
    },
    studentClass: { // Changed from 'class' to avoid JS keyword conflict
        type: String,
        required: true,
    },
    simulationsViewed: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true
});

module.exports = mongoose.model('Student', StudentSchema);