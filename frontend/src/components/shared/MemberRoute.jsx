// lms-mern-app/frontend/src/components/shared/MemberRoute.jsx

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Alert, AlertIcon } from '@chakra-ui/react';

// MemberRoute takes the component to render as a prop (element)
const MemberRoute = ({ element: Component, ...rest }) => {
    const { userInfo } = useSelector((state) => state.auth);

    if (userInfo && userInfo.role === 'member') {
        // User is authenticated and is a member
        return <Component {...rest} />;
    }
    
    // User is logged in but NOT a member (e.g., an admin)
    if (userInfo && userInfo.role !== 'member') {
        return (
            <>
                <Alert status="error" mb={4}>
                    <AlertIcon />
                    Access Denied. You are logged in as an administrator.
                </Alert>
                {/* Redirect unauthorized users (Admins trying to view member dashboard) to the Admin dashboard */}
                <Navigate to="/admin/dashboard" replace />
            </>
        );
    }
    
    // User is not logged in at all
    return <Navigate to="/login" replace />;
};

export default MemberRoute;