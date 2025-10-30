// lms-mern-app/frontend/src/App.jsx (COMPLETE CODE)

import { Routes, Route } from 'react-router-dom';
import { Box } from '@chakra-ui/react';
import Header from './components/layout/Header'; 
import Footer from './components/layout/Footer'; 
import HomePage from './pages/public/Home';
import LoginPage from './pages/public/LoginPage'; 
import RegisterPage from './pages/public/RegisterPage'; 

// Member Pages
import MemberDashboard from './pages/member/MemberDashboard'; 
import MemberHistoryPage from './pages/member/MemberHistoryPage'; 
import BookDetailsPage from './pages/member/BookDetailsPage'; // <-- NEW IMPORT
import ProfilePage from './pages/member/ProfilePage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard'; 
import ManageBooksPage from './pages/admin/ManageBooksPage'; 
import ManageUsersPage from './pages/admin/ManageUsersPage'; 
import ManageTransactionsPage from './pages/admin/ManageTransactionsPage'; 

// Shared Routing Components
import AdminRoute from './components/shared/AdminRoute'; 
import MemberRoute from './components/shared/MemberRoute'; 
import PrivateRoute from './components/shared/PrivateRoute'; 
import AdminLayout from './components/admin/AdminLayout'; 

function App() {
    return (
        <Box className="flex flex-col min-h-screen">
            <Header /> 
            
            <Box as="main" className="flex-grow bg-gray-50"> 
                <Routes>
                    {/* --- Public Routes --- */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    
                    {/* --- Protected Routes (Must be logged in) --- */}
                    <Route path="" element={<PrivateRoute />}>
                        
                        {/* Member Routes (Wrapped in MemberRoute for role check) */}
                        <Route path="/member/dashboard" element={<MemberRoute element={MemberDashboard} />} />
                        <Route path="/member/history" element={<MemberRoute element={MemberHistoryPage} />} />
                        <Route path="/member/profile" element={<MemberRoute element={ProfilePage} />} />
                        <Route path="/book/:id" element={<MemberRoute element={BookDetailsPage} />} /> {/* <-- NEW ROUTE */}

                        {/* Admin Routes (Nested under AdminRoute & AdminLayout for role check and layout) */}
                        <Route path="/admin" element={<AdminRoute element={AdminLayout} />}>
                            <Route index element={<AdminDashboard />} /> 
                            <Route path="dashboard" element={<AdminDashboard />} /> 
                            <Route path="books" element={<ManageBooksPage />} />      
                            <Route path="users" element={<ManageUsersPage />} />      
                            <Route path="transactions" element={<ManageTransactionsPage />} /> 
                        </Route>

                    </Route>
                </Routes>
            </Box>

            <Footer />
        </Box>
    );
}

export default App;