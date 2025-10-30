// lms-mern-app/backend/seeder.js

// Load environment variables and connect to DB
require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User'); // Import the User Model

// Connect to Database
connectDB();

// Admin User Data (This will be the only seeded user for now)
const adminUser = {
    name: 'Admin',
    email: 'admin@library.com',
    // IMPORTANT: The User Model pre-save middleware will hash this password
    password: 'password123', 
    role: 'admin',
};

const seedData = async () => {
    try {
        // Clear all existing data to prevent duplicates on re-runs (Optional but good practice)
        await User.deleteMany(); 
        
        // Insert the admin user
        const createdAdmin = await User.create(adminUser);

        console.log('Data Seeded!');
        // console.log('Admin User Details:', createdAdmin); // Optional: view details
        process.exit();
    } catch (error) {
        console.error(`Error with data seeding: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await User.deleteMany();
        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`Error with data destruction: ${error.message}`);
        process.exit(1);
    }
};

// Check command line arguments to decide action
if (process.argv[2] === '-d') {
    destroyData(); // Run with 'node seeder -d'
} else {
    seedData(); // Run with 'node seeder'
}