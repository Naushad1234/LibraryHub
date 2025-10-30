// lms-mern-app/backend/routes/imageRoutes.js

const express = require('express');
const { getImageKitAuth, getImageKitConfig, uploadTestImage, uploadImage } = require('../controllers/imageController');
const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({ storage });
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/roleMiddleware');

const router = express.Router();

// Public route to get safe client-side ImageKit config (publicKey + urlEndpoint)
router.route('/config').get(getImageKitConfig);

// Admin-only: generate signed auth parameters (requires protect + admin)
router.route('/auth').get(protect, admin, getImageKitAuth);

// Admin-only test upload (server-side) to validate private key and upload flow
router.route('/test-upload').get(protect, admin, uploadTestImage);

// Admin-only server-side upload endpoint (fallback) - accepts multipart/form-data
router.route('/upload').post(protect, admin, upload.single('file'), uploadImage);

module.exports = router;