// lms-mern-app/backend/models/Book.js

const mongoose = require('mongoose');

const bookSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true, // Book titles should ideally be unique for inventory purposes
    },
    author: {
        type: String,
        required: true,
    },
    isbn: {
        type: String,
        required: true,
        unique: true,
    },
    publicationYear: {
        type: Number,
        required: true,
    },
    genre: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: false,
    },
    coverImageUrl: {
        type: String,
        required: false, // Optional for now, but good to have
    },
    totalQuantity: {
        type: Number,
        required: true,
        default: 1,
        min: 0,
    },
    // availableQuantity will be calculated/managed dynamically by transactions, 
    // but for simplicity, we'll start by making it equal to totalQuantity
    // and adjust the logic in the transaction step (B7)
    availableQuantity: {
        type: Number,
        required: true,
        default: 1,
        min: 0,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    }
}, {
    timestamps: true,
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;