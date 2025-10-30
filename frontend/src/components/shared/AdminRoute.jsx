// lms-mern-app/frontend/src/components/shared/AdminRoute.jsx

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Alert, AlertIcon } from '@chakra-ui/react';

// AdminRoute takes the component to render as a prop (element)
const AdminRoute = ({ element: Component, ...rest }) => {
    const { userInfo } = useSelector((state) => state.auth);

    if (userInfo && userInfo.role === 'admin') {
        // User is authenticated and is an admin
        return <Component {...rest} />;
    }

    // User is logged in but NOT an admin (e.g., a member)
    if (userInfo && userInfo.role !== 'admin') {
        return (
            <>
                <Alert status="error" mb={4}>
                    <AlertIcon />
                    Access Denied. You do not have administrator privileges.
                </Alert>
                {/* Redirect unauthorized users to the public home page */}
                <Navigate to="/" replace />
            </>
        );
    }
    
    // User is not logged in at all (though PrivateRoute should handle this first)
    return <Navigate to="/login" replace />;
};

export default AdminRoute;