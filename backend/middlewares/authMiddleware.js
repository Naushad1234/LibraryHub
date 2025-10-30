// lms-mern-app/backend/middlewares/authMiddleware.js

const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// Middleware to protect routes by checking for a valid JWT
const protect = asyncHandler(async (req, res, next) => {
    let token;

    // 1. Get token from cookies
    token = req.cookies.jwt; 

    if (token) {
        try {
            // 2. Verify the token using the secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 3. Find the user by ID from the decoded payload and attach it to the request object (excluding password)
            req.user = await User.findById(decoded.userId).select('-password');

            // 4. Proceed to the next middleware or controller
            next();
        } catch (error) {
            console.error(error);
            res.status(401);
            throw new Error('Not authorized, token failed');
        }
    } else {
        res.status(401);
        throw new Error('Not authorized, no token');
    }
});

module.exports = { protect };