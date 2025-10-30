// lms-mern-app/frontend/src/components/admin/AdminLayout.jsx

import { Box, Flex, VStack, Text, Link as ChakraLink, Heading, Divider, HStack, Badge } from '@chakra-ui/react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { FaBook, FaUsers, FaExchangeAlt, FaChartLine, FaShieldAlt } from 'react-icons/fa';
import { Outlet } from 'react-router-dom';

// Sidebar Navigation Items
const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: FaChartLine },
    { name: 'Manage Books', path: '/admin/books', icon: FaBook },
    { name: 'Manage Users', path: '/admin/users', icon: FaUsers },
    { name: 'Transactions', path: '/admin/transactions', icon: FaExchangeAlt },
];

const AdminLayout = () => {
    const location = useLocation();

    return (
        <Flex minH="100vh">
            <style>{`
                @keyframes slideInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-50px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-8px); }
                }
                .sidebar {
                    animation: slideInLeft 0.6s ease-out;
                }
                .nav-item {
                    transition: all 0.3s ease;
                }
                .nav-item:hover {
                    transform: translateX(8px);
                }
                .nav-item.active {
                    background: linear-gradient(135deg, rgba(102, 126, 234, 0.4), rgba(131, 56, 236, 0.4));
                    border-left: 4px solid #667eea;
                    border-radius: 0.5rem;
                }
                .content-area {
                    animation: fadeIn 0.8s ease-out;
                }
                .float-icon {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>

            {/* Sidebar (Fixed Width) */}
            <Box 
                w={{ base: '0', md: '280px' }}
                className="sidebar"
                bgGradient="linear(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)"
                color="white"
                boxShadow="0 10px 40px rgba(0, 0, 0, 0.5)"
                position="sticky"
                top={0}
                maxH="100vh"
                overflowY="auto"
                display={{ base: 'none', md: 'flex' }}
                flexDirection="column"
            >
                <VStack align="stretch" spacing={6} p={8}>
                    {/* Logo Section */}
                    <VStack align="start" spacing={3} mb={4}>
                        <HStack spacing={3}>
                            <Box
                                as={FaShieldAlt}
                                fontSize="2xl"
                                bgGradient="linear(135deg, #667eea, #764ba2, #f093fb)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                                className="float-icon"
                            />
                            <Heading 
                                size="md"
                                bgGradient="linear(135deg, #667eea, #764ba2)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                                fontWeight="extrabold"
                            >
                                Admin Panel
                            </Heading>
                        </HStack>
                        <Badge
                            bgGradient="linear(135deg, #667eea, #764ba2)"
                            color="white"
                            px={3}
                            py={1.5}
                            fontSize="xs"
                            fontWeight="bold"
                            borderRadius="full"
                        >
                            🔐 Administrator
                        </Badge>
                    </VStack>

                    <Divider 
                        borderColor="rgba(102, 126, 234, 0.2)"
                        my={2}
                    />

                    {/* Navigation Items */}
                    <VStack align="stretch" spacing={2} flex={1}>
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <ChakraLink
                                    key={item.name}
                                    as={RouterLink}
                                    to={item.path}
                                    p={4}
                                    rounded="lg"
                                    className={`nav-item ${isActive ? 'active' : ''}`}
                                    _hover={{
                                        bg: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(131, 56, 236, 0.2))',
                                        textDecoration: 'none',
                                    }}
                                    bg={isActive ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.4), rgba(131, 56, 236, 0.4))' : 'transparent'}
                                    borderLeft={isActive ? '4px' : 'none'}
                                    borderColor={isActive ? '#667eea' : 'transparent'}
                                    pl={isActive ? 3 : 4}
                                >
                                    <Flex align="center" gap={4} w="full">
                                        <Box
                                            as={item.icon}
                                            fontSize="xl"
                                            bgGradient={isActive ? 'linear(135deg, #667eea, #764ba2)' : 'linear(135deg, rgba(102, 126, 234, 0.6), rgba(131, 56, 236, 0.6))'}
                                            backgroundClip="text"
                                            style={{
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                            }}
                                            flexShrink={0}
                                        />
                                        <Text 
                                            fontWeight={isActive ? 'bold' : 'semibold'}
                                            color={isActive ? 'rgba(102, 126, 234, 1)' : 'rgba(255, 255, 255, 0.75)'}
                                            fontSize="md"
                                            transition="all 0.3s ease"
                                        >
                                            {item.name}
                                        </Text>
                                    </Flex>
                                </ChakraLink>
                            );
                        })}
                    </VStack>

                    <Divider 
                        borderColor="rgba(102, 126, 234, 0.2)"
                        my={4}
                    />

                    {/* Quick Status */}
                    <VStack align="stretch" spacing={3}>
                        <Box
                            p={4}
                            bg="rgba(102, 126, 234, 0.08)"
                            borderRadius="lg"
                            border="1.5px solid rgba(102, 126, 234, 0.2)"
                            textAlign="center"
                        >
                            <Text fontSize="xs" color="rgba(255, 255, 255, 0.6)" fontWeight="600" mb={2} textTransform="uppercase" letterSpacing="0.5px">
                                System Status
                            </Text>
                            <Text fontSize="lg" fontWeight="bold" color="rgba(102, 126, 234, 0.9)">
                                ● Online
                            </Text>
                        </Box>

                        <Box
                            p={4}
                            bg="rgba(131, 56, 236, 0.08)"
                            borderRadius="lg"
                            border="1.5px solid rgba(131, 56, 236, 0.2)"
                            textAlign="center"
                        >
                            <Text fontSize="xs" color="rgba(255, 255, 255, 0.6)" fontWeight="600" mb={2} textTransform="uppercase" letterSpacing="0.5px">
                                Activity
                            </Text>
                            <Text fontSize="lg" fontWeight="bold" color="rgba(240, 147, 251, 0.8)">
                                Real-time
                            </Text>
                        </Box>
                    </VStack>

                    <Divider 
                        borderColor="rgba(102, 126, 234, 0.2)"
                        my={4}
                    />

                    {/* Footer Info */}
                    <Box
                        p={4}
                        bg="rgba(102, 126, 234, 0.1)"
                        borderRadius="lg"
                        border="1.5px solid rgba(102, 126, 234, 0.15)"
                        textAlign="center"
                    >
                        <Text fontSize="sm" fontWeight="bold" color="rgba(102, 126, 234, 0.9)">
                            LibraryHub
                        </Text>
                        <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)" mt={1}>
                            LMS v1.0
                        </Text>
                        <Text fontSize="xs" color="rgba(255, 255, 255, 0.4)" mt={0.5}>
                            Admin Suite
                        </Text>
                    </Box>
                </VStack>
            </Box>

            {/* Main Content Area */}
            <Box 
                flex="1"
                className="content-area"
                bg="white"
                minH="100vh"
            >
                <Outlet /> {/* Renders the specific Admin sub-route component here */}
            </Box>
        </Flex>
    );
};

export default AdminLayout;