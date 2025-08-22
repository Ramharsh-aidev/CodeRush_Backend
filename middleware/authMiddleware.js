const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler'); // npm install express-async-handler
const User = require('../models/User');
const jwtConfig = require('../config/jwt');

// To handle async errors without multiple try-catch blocks
// npm install express-async-handler
// Or you can manually wrap your async functions in try-catch

const protect = asyncHandler(async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, jwtConfig.jwtSecret);

            // Get user from the token
            req.user = await User.findById(decoded.id).select('-password'); // Exclude password
            if (!req.user) {
                res.status(401);
                throw new Error('Not authorized, user not found');
            }
            next();
        } catch (error) {
            console.error(error);
            res.status(401);
            throw new Error('Not authorized, token failed');
        }
    }

    if (!token) {
        res.status(401);
        throw new Error('Not authorized, no token');
    }
});

module.exports = { protect };