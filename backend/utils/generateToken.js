// lms-mern-app/backend/utils/generateToken.js

const jwt = require('jsonwebtoken');

const generateToken = (res, userId) => {
    // 1. Create the JWT
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: '30d', // Token expires in 30 days
    });

    // 2. Set the token as an HTTP-Only cookie
    res.cookie('jwt', token, {
        httpOnly: true, // Prevents client-side JS from reading the cookie
        secure: process.env.NODE_ENV !== 'development', // Use secure cookies in production
        sameSite: 'strict', // Prevents CSRF attacks
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days in milliseconds
    });

    return token;
};

module.exports = generateToken;