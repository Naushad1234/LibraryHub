// lms-mern-app/backend/routes/bookRoutes.js

const express = require('express');
const { 
    createBook, 
    getBooks, 
    getBookById, 
    updateBook, 
    deleteBook 
} = require('../controllers/bookController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/roleMiddleware');

const router = express.Router();

// Public/Member Routes: Anyone can view the book list
router.route('/').get(getBooks);
router.route('/:id').get(getBookById);

// Admin-Only Routes: Book Management
router
    .route('/')
    .post(protect, admin, createBook); // CREATE: Must be logged in and Admin
router
    .route('/:id')
    .put(protect, admin, updateBook)    // UPDATE: Must be logged in and Admin
    .delete(protect, admin, deleteBook); // DELETE: Must be logged in and Admin

module.exports = router;