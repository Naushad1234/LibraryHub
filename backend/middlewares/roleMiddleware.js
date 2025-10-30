// lms-mern-app/backend/middlewares/roleMiddleware.js

// Middleware to restrict access based on user role
const authorizeRole = (role) => (req, res, next) => {
    // req.user is populated by the 'protect' middleware (authMiddleware)
    if (!req.user) {
        // This scenario should theoretically be caught by 'protect', but it's a good fail-safe
        res.status(401);
        throw new Error('Not authenticated.'); 
    }

    if (req.user.role === role) {
        next(); // User has the required role, proceed
    } else {
        res.status(403); // Forbidden
        throw new Error(`Access denied. Role '${req.user.role}' does not have permission.`);
    }
};

// --- Specific Role Middleware Exports ---

// Requires the user to be an 'admin'
const admin = authorizeRole('admin'); 

// Requires the user to be a 'member'
const member = authorizeRole('member'); 
// NOTE: We might use `member` less frequently, as 'protect' handles general user access, 
// but it's available for specific member-only features if needed.

module.exports = { admin, member, authorizeRole };