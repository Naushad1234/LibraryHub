// lms-mern-app/backend/controllers/imageController.js

const asyncHandler = require('express-async-handler');
const imagekit = require('../config/imagekit'); // Import the configured ImageKit instance

// @desc    Get ImageKit authentication parameters for client-side direct upload
// @route   GET /api/images/auth
// @access  Private/Admin (Only Admins need to upload book covers)
const getImageKitAuth = asyncHandler(async (req, res) => {
    // 1. Get current timestamp
    const timeStamp = Math.floor(Date.now() / 1000);

    // 2. Generate the authentication parameters
    // ImageKit's SDK function generates the required token and signature
    const authenticationParameters = imagekit.getAuthenticationParameters(
        // The token needs to be different every time. We use the timestamp.
        timeStamp
    );

    // 3. Respond with the parameters
    res.json({
        ...authenticationParameters,
        urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
        publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
        folder: process.env.IMAGEKIT_FOLDER_NAME,
    });
});

// @desc    Publicly expose the non-sensitive ImageKit client config (publicKey + urlEndpoint)
// @route   GET /api/images/config
// @access  Public (only returns publicKey and urlEndpoint — privateKey is never exposed)
const getImageKitConfig = asyncHandler(async (req, res) => {
    res.json({
        publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
        urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
        folder: process.env.IMAGEKIT_FOLDER_NAME,
    });
});

// @desc    Server-side test upload to ImageKit to verify credentials
// @route   GET /api/images/test-upload
// @access  Private/Admin
const uploadTestImage = asyncHandler(async (req, res) => {
    // Use a small public placeholder image URL for testing; ImageKit accepts URL uploads
    const testImageUrl = 'https://via.placeholder.com/150x200.png?text=libraryhub-test';
    const fileName = `test_upload_${Date.now()}.png`;

    try {
        const result = await imagekit.upload({
            file: testImageUrl,
            fileName,
            folder: process.env.IMAGEKIT_FOLDER_NAME || '/',
        });

        // Return the ImageKit upload response so developer can inspect it
        res.json({ success: true, uploaded: result });
    } catch (err) {
        console.error('ImageKit server upload error:', err);
        res.status(500).json({ success: false, message: 'Server upload failed', error: err?.message || err });
    }
});

// @desc    Upload image server-side (fallback) - accepts multipart/form-data
// @route   POST /api/images/upload
// @access  Private/Admin
const uploadImage = asyncHandler(async (req, res) => {
    // Expect multer to populate req.file
    const file = req.file;
    if (!file) {
        return res.status(400).json({ success: false, message: 'No file provided' });
    }

    try {
        // Convert buffer to base64 data URL so ImageKit can accept it
        const base64 = file.buffer.toString('base64');
        const dataUrl = `data:${file.mimetype};base64,${base64}`;

        const result = await imagekit.upload({
            file: dataUrl,
            fileName: file.originalname || `upload_${Date.now()}`,
            folder: process.env.IMAGEKIT_FOLDER_NAME || '/',
        });

        res.json({ success: true, uploaded: result });
    } catch (err) {
        console.error('ImageKit server upload error:', err);
        res.status(500).json({ success: false, message: 'Server upload failed', error: err?.message || err });
    }
});

module.exports = {
    getImageKitAuth,
    getImageKitConfig,
    uploadTestImage,
    uploadImage,
};