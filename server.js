const express = require('express');
const dotenv = require('dotenv').config(); // Load environment variables
const connectDB = require('./config/db');

// Route imports
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const videoRoutes = require('./routes/videoRoutes');
const testScoreRoutes = require('./routes/testScoreRoutes');
const detailsRoutes = require('./routes/detailsRoutes'); // New details route

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware to parse JSON bodies
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/test-scores', testScoreRoutes);
app.use('/api/details', detailsRoutes); // Use the new details route

// Basic route for testing
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Error handling middleware (optional, but good practice for express-async-handler)
// Define after routes
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(res.statusCode || 500).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));