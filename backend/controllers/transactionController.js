// lms-mern-app/backend/controllers/transactionController.js

const asyncHandler = require('express-async-handler');
const Transaction = require('../models/Transaction');
const Book = require('../models/Book');
const User = require('../models/User');

// --- Helper Functions ---
// Calculates overdue status (returns lowercase values for storage; UI will be sent uppercase)
const calculateStatus = (returnedAt, dueDate) => {
    if (returnedAt) {
        return 'returned';
    }
    if (new Date() > new Date(dueDate)) {
        return 'overdue';
    }
    return 'borrowed';
};

// Map a Transaction mongoose document to the API shape expected by the frontend
const mapTransaction = (t) => {
    const base = t._doc ? { ...t._doc } : { ...t };
    // Harden user and book shapes so frontend always receives objects
    const userObj = (base.user && typeof base.user === 'object') ? base.user : { _id: base.user, name: 'Unknown User', email: '' };
    const bookObj = (base.book && typeof base.book === 'object') ? base.book : { _id: base.book, title: 'Unknown Title', author: '', coverImageUrl: '' };

    return {
        _id: base._id,
        user: userObj,
        book: bookObj,
        loanDate: base.borrowedAt || base.loanDate,
        dueDate: base.dueDate,
        returnDate: base.returnedAt || base.returnDate,
        // Return status in UPPERCASE to keep frontend expectations
        status: (calculateStatus(base.returnedAt, base.dueDate) || '').toUpperCase(),
        returnAudit: base.returnAudit || [],
        createdAt: base.createdAt,
        updatedAt: base.updatedAt,
    };
};

// @desc    Borrow a book
// @route   POST /api/transactions/borrow
// @access  Private/Member
const borrowBook = asyncHandler(async (req, res) => {
    const { bookId } = req.body;
    const userId = req.user._id; // Current logged-in user (Member)

    const book = await Book.findById(bookId);
    
    if (!book) {
        res.status(404);
        throw new Error('Book not found.');
    }

    // 1. Check book availability
    if (book.availableQuantity <= 0) {
        res.status(400);
        throw new Error('Book is currently out of stock.');
    }
    
    // 2. Check if user already borrowed this specific book and hasn't returned it
    const existingBorrowed = await Transaction.findOne({
        user: userId,
        book: bookId,
        returnedAt: { $exists: false } // Check for transactions without a returned date
    });

    if (existingBorrowed) {
        res.status(400);
        throw new Error('You have already borrowed this book and have not returned it yet.');
    }

    // 3. Create the new transaction
    const transaction = new Transaction({
        user: userId,
        book: bookId,
    });

    // 4. Update book availability (DECREMENT)
    book.availableQuantity -= 1;
    await book.save();
    
    const createdTransaction = await transaction.save();
    
    // Respond with populated book and user details
    const result = await Transaction.findById(createdTransaction._id)
        .populate('user', 'name email')
        .populate('book', 'title author isbn coverImageUrl');

    res.status(201).json(mapTransaction(result));
});

// @desc    Return a book
// @route   POST /api/transactions/return
// @access  Private/Member
const returnBook = asyncHandler(async (req, res) => {
    const { transactionId } = req.body;
    const userId = req.user._id;

    // 1. Find the active transaction
    const transaction = await Transaction.findById(transactionId).populate('book');

    if (!transaction) {
        res.status(404);
        throw new Error('Transaction not found.');
    }
    
    // 2. Security checks
    // Allow admins to return any transaction; members can only return their own transactions
    const isAdmin = req.user && req.user.role === 'admin';
    if (!isAdmin && transaction.user.toString() !== userId.toString()) {
        res.status(403);
        throw new Error('Not authorized to return this transaction.');
    }
    if (transaction.returnedAt) {
        res.status(400);
        throw new Error('This book has already been returned.');
    }

    // 3. Update the transaction
    transaction.returnedAt = Date.now();
    // Store status in lowercase (model enum expects lowercase)
    transaction.status = calculateStatus(transaction.returnedAt, transaction.dueDate);

    // If an admin is performing this return, optionally record an audit entry
    // The client may pass { reason } in the body when admins mark returns.
    const { reason } = req.body || {};
    if (isAdmin) {
        transaction.returnAudit = transaction.returnAudit || [];
        transaction.returnAudit.push({ by: req.user._id, reason: reason || 'admin-return', at: new Date() });
    }

    await transaction.save();
    
    // 4. Update book availability (INCREMENT)
    const book = transaction.book;
    book.availableQuantity += 1;
    await book.save();

    // 5. Respond with the updated transaction
    const populated = await Transaction.findById(transaction._id)
        .populate('user', 'name email')
        .populate('book', 'title author isbn coverImageUrl');
    res.json(mapTransaction(populated));
});

// @desc    Get user's transaction history
// @route   GET /api/transactions/myhistory
// @access  Private/Member
const getMyHistory = asyncHandler(async (req, res) => {
    const history = await Transaction.find({ user: req.user._id })
        .populate('book', 'title author isbn coverImageUrl')
        .sort({ borrowedAt: -1 });

    res.json(history.map(mapTransaction));
});

// @desc    Get ALL transactions (Admin Only)
// @route   GET /api/transactions
// @access  Private/Admin
const getAllTransactions = asyncHandler(async (req, res) => {
    // Optionally calculate overdue status for display
    const transactions = await Transaction.find({})
        .populate('user', 'name email role')
        .populate('book', 'title author isbn coverImageUrl')
        .sort({ borrowedAt: -1 });

    res.json(transactions.map(mapTransaction));
});

// @desc    Mark a transaction as overdue (Admin action)
// @route   PUT /api/transactions/:id/overdue
// @access  Private/Admin
const markOverdue = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const transaction = await Transaction.findById(id).populate('book');

    if (!transaction) {
        res.status(404);
        throw new Error('Transaction not found.');
    }

    // Mark as overdue
    transaction.status = 'overdue';
    // Optionally set returnedAt to null to indicate not returned
    transaction.returnedAt = transaction.returnedAt || undefined;
    await transaction.save();

    const populated = await Transaction.findById(transaction._id)
        .populate('user', 'name email role')
        .populate('book', 'title author isbn coverImageUrl');
    res.json(mapTransaction(populated));
});

module.exports = {
    borrowBook,
    returnBook,
    getMyHistory,
    getAllTransactions,
    markOverdue,
    // exported for unit testing
    calculateStatus,
    mapTransaction,
};