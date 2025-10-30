// lms-mern-app/backend/models/Transaction.js

const mongoose = require('mongoose');

const transactionSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book',
        required: true,
    },
    borrowedAt: {
        type: Date,
        required: true,
        default: Date.now,
    },
    // We'll enforce a 14-day borrowing period
    dueDate: {
        type: Date,
        required: true,
        // Default to 14 days from borrowedAt
        default: () => new Date(+new Date() + 14 * 24 * 60 * 60 * 1000) 
    },
    returnedAt: {
        type: Date,
        required: false, // Null until the book is returned
    },
    // Audit entries for administrative actions like forced returns
    returnAudit: [
        {
            by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
            reason: { type: String },
            at: { type: Date, default: Date.now },
        }
    ],
    // The book's availability status is primarily driven by the 'returnedAt' field
    status: {
        type: String,
        enum: ['borrowed', 'returned', 'overdue'],
        default: 'borrowed',
    }
}, {
    timestamps: true,
});

const Transaction = mongoose.model('Transaction', transactionSchema);

module.exports = Transaction;