const mongoose = require('mongoose');

const TestScoreSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true,
    },
    test: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Test',
        required: true,
    },
    marksScored: {
        type: Number,
        required: true,
    },
    dateTaken: {
        type: Date,
        default: Date.now,
    },
}, {
    timestamps: true
});

// Ensure a student can only have one score per test
TestScoreSchema.index({ student: 1, test: 1 }, { unique: true });

module.exports = mongoose.model('TestScore', TestScoreSchema);