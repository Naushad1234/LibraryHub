// lms-mern-app/backend/routes/authRoutes.js

const express = require('express');
const { 
    registerUser, 
    loginUser, 
    logoutUser,
    getUserProfile,
    getUsers, // <-- NEW IMPORT
    updateUserRole, // <-- NEW IMPORT
} = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware'); 
const { admin } = require('../middlewares/roleMiddleware'); // Ensure this is imported

const router = express.Router();

// Public Routes
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

// Private Routes (User)
router.route('/profile').get(protect, getUserProfile);

// Admin-Only Routes
router.route('/users')
    .get(protect, admin, getUsers); // GET all users

router.route('/users/:id/role')
    .put(protect, admin, updateUserRole); // UPDATE user role

module.exports = router;