const mongoose = require('mongoose');

const VideoSchema = new mongoose.Schema({
    subject: {
        type: String,
        required: true,
    },
    path: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
}, {
    timestamps: true
});

module.exports = mongoose.model('Video', VideoSchema);