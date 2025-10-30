// lms-mern-app/backend/config/imagekit.js

const ImageKit = require('imagekit');

// Initialize ImageKit instance using credentials from .env
const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // The private key is crucial for generating auth parameters
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

module.exports = imagekit;