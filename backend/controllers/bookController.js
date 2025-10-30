// lms-mern-app/backend/controllers/bookController.js

const asyncHandler = require('express-async-handler');
const Book = require('../models/Book');

// @desc    Add a new book (Admin Only)
// @route   POST /api/books
// @access  Private/Admin
const createBook = asyncHandler(async (req, res) => {
    const { title, author, isbn, publicationYear, genre, description, coverImageUrl, totalQuantity } = req.body;

    // Check if book with same ISBN already exists
    const bookExists = await Book.findOne({ isbn });

    if (bookExists) {
        res.status(400);
        throw new Error('Book with this ISBN already exists.');
    }

    const book = new Book({
        title,
        author,
        isbn,
        publicationYear,
        genre,
        description,
        coverImageUrl,
        totalQuantity,
        availableQuantity: totalQuantity, // Initially, all books are available
        createdBy: req.user._id, // Set by the 'protect' middleware
    });

    const createdBook = await book.save();
    res.status(201).json(createdBook);
});

// @desc    Get all books (Public/Member/Admin)
// @route   GET /api/books
// @access  Public
const getBooks = asyncHandler(async (req, res) => {
    // We can add filtering/searching logic here later, but for now, fetch all.
    const books = await Book.find({});
    res.json(books);
});

// @desc    Get single book by ID
// @route   GET /api/books/:id
// @access  Public
const getBookById = asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);

    if (book) {
        res.json(book);
    } else {
        res.status(404);
        throw new Error('Book not found');
    }
});

// @desc    Update a book (Admin Only)
// @route   PUT /api/books/:id
// @access  Private/Admin
const updateBook = asyncHandler(async (req, res) => {
    const { title, author, isbn, publicationYear, genre, description, coverImageUrl, totalQuantity } = req.body;

    const book = await Book.findById(req.params.id);

    if (book) {
        const oldTotalQuantity = book.totalQuantity;
        const quantityChange = totalQuantity - oldTotalQuantity;
        
        // Update basic fields
        book.title = title || book.title;
        book.author = author || book.author;
        book.isbn = isbn || book.isbn;
        book.publicationYear = publicationYear || book.publicationYear;
        book.genre = genre || book.genre;
        book.description = description || book.description;
        book.coverImageUrl = coverImageUrl || book.coverImageUrl;
        book.totalQuantity = totalQuantity;
        
        // IMPORTANT: Adjust available quantity based on the change in total quantity
        // If the admin increases the total, increase the available count.
        // If the admin decreases the total, ensure available quantity doesn't drop below 0.
        book.availableQuantity = Math.max(0, book.availableQuantity + quantityChange);
        
        const updatedBook = await book.save();
        res.json(updatedBook);
    } else {
        res.status(404);
        throw new Error('Book not found');
    }
});

// @desc    Delete a book (Admin Only)
// @route   DELETE /api/books/:id
// @access  Private/Admin
const deleteBook = asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);

    if (book) {
        // NOTE: In a real system, you should check for active transactions 
        // before deleting a book. We will refine this later if needed.
        await Book.deleteOne({ _id: req.params.id }); 
        res.json({ message: 'Book removed' });
    } else {
        res.status(404);
        throw new Error('Book not found');
    }
});

module.exports = {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook,
};