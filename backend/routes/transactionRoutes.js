// lms-mern-app/backend/routes/transactionRoutes.js

const express = require('express');
const {
    borrowBook,
    returnBook,
    getMyHistory,
    getAllTransactions,
    markOverdue,
} = require('../controllers/transactionController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/roleMiddleware');

const router = express.Router();

// Member Routes (Requires protection but no specific role check, as standard users can borrow/return)
router.post('/borrow', protect, borrowBook);
router.post('/return', protect, returnBook);
router.get('/myhistory', protect, getMyHistory);

// Admin: mark a transaction overdue
router.put('/:id/overdue', protect, admin, markOverdue);

// Admin Route
router.get('/', protect, admin, getAllTransactions); // Only Admin can view all transactions

module.exports = router;