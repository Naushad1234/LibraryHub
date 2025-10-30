// lms-mern-app/backend/controllers/authController.js

const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc    Register a new user (default role is 'member')
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    // 1. Check if user already exists
    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400); // Bad Request
        throw new Error('User already exists');
    }

    // 2. Create the user (password is hashed by the pre-save middleware in the User model)
    const user = await User.create({
        name,
        email,
        password,
        role: 'member', // Default role for registration is 'member'
    });

    if (user) {
        // 3. Generate JWT and set cookie
        generateToken(res, user._id);

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(res, user._id), // Optionally return token in body for testing/state management
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});


// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // 1. Find user by email
    const user = await User.findOne({ email });

    // 2. Check user existence and password match
    // matchPassword is an instance method defined in User model using bcrypt
    if (user && (await user.matchPassword(password))) {
        // 3. Generate JWT and set cookie
        generateToken(res, user._id);

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        });
    } else {
        res.status(401); // Unauthorized
        throw new Error('Invalid email or password');
    }
});

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
// @access  Public
const logoutUser = asyncHandler(async (req, res) => {
    // Clear the jwt cookie by setting it to null with an immediate expiry
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0), // Expire immediately
    });

    res.status(200).json({ message: 'User logged out' });
});

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
    // req.user is set by the authentication middleware (B4)
    const user = await User.findById(req.user._id).select('-password'); 

    if (user) {
        res.json(user);
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// lms-mern-app/backend/controllers/authController.js

// ... existing imports (asyncHandler, User, generateToken) ...
// ... existing registerUser, loginUser, logoutUser, getUserProfile functions ...

// @desc    Get all users (Admin Only)
// @route   GET /api/auth/users
// @access  Private/Admin
const getUsers = asyncHandler(async (req, res) => {
    // Exclude the password field
    const users = await User.find({}).select('-password'); 
    res.json(users);
});

// @desc    Update user role (Admin Only)
// @route   PUT /api/auth/users/:id/role
// @access  Private/Admin
const updateUserRole = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    const { role } = req.body;

    if (user) {
        // Prevent an admin from changing their own role via this endpoint (a safety check)
        if (user._id.toString() === req.user._id.toString()) {
            res.status(400);
            throw new Error('You cannot update your own role via this endpoint.');
        }

        // Validate the incoming role
        if (!['admin', 'member'].includes(role)) {
            res.status(400);
            throw new Error('Invalid role specified. Role must be "admin" or "member".');
        }

        user.role = role;
        
        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getUserProfile,
    getUsers, // <-- NEW EXPORT
    updateUserRole, // <-- NEW EXPORT
};


