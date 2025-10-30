// lms-mern-app/frontend/src/components/shared/PrivateRoute.jsx

import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = () => {
    // Check for user info in Redux state (which pulls from localStorage)
    const { userInfo } = useSelector((state) => state.auth);

    // If userInfo exists (user is logged in), render the nested routes (<Outlet />).
    // Otherwise, redirect them to the login page.
    return userInfo ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;