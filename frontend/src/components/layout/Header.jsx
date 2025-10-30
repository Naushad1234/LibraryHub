// lms-mern-app/frontend/src/components/layout/Header.jsx

import { 
    Box, 
    Flex, 
    Text, 
    Button, 
    Link as ChakraLink, 
    Menu,
    MenuButton,     
    MenuList,       
    MenuItem,
    MenuDivider,
    useToast,
    Badge,
    HStack,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FaUser, FaSignOutAlt, FaBookOpen, FaUsers, FaHome, FaChevronDown } from 'react-icons/fa';
import { useLogoutMutation } from '../../api/userApi';
import { logout } from '../../slices/authSlice';

const Header = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const toast = useToast();

    // Get the RTK Query hook for logout
    const [logoutApiCall] = useLogoutMutation();

    const logoutHandler = async () => {
        try {
            await logoutApiCall().unwrap();
            dispatch(logout()); // Clear state and local storage
            toast({
                title: 'Success',
                description: 'Logged out successfully.',
                status: 'success',
                duration: 3000,
                isClosable: true,
            });
            navigate('/login');
        } catch (err) {
            console.error(err);
        }
    };

    const getDashboardLink = () => {
        if (!userInfo) return '/login';
        if (userInfo.role === 'admin') {
            return '/admin/dashboard';
        }
        return '/member/dashboard';
    };

    return (
        <Box 
            bgGradient="linear(90deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)"
            color="white" 
            px={{ base: 4, md: 8 }}
            boxShadow="0 10px 30px rgba(0, 0, 0, 0.3)"
            position="sticky"
            top={0}
            zIndex={50}
        >
            <style>{`
                @keyframes fadeInDown {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .header-content {
                    animation: fadeInDown 0.6s ease-out;
                }
            `}</style>

            <Flex 
                h={20} 
                alignItems="center" 
                justifyContent="space-between"
                className="header-content"
            >
                {/* Logo/App Name */}
                <ChakraLink 
                    as={RouterLink} 
                    to="/" 
                    _hover={{ textDecoration: 'none' }}
                >
                    <Flex alignItems="center" gap={2}>
                        <Box
                            as={FaBookOpen}
                            fontSize="2xl"
                            bgGradient="linear(135deg, #667eea, #764ba2, #f093fb)"
                            backgroundClip="text"
                            style={{
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        />
                        <Text 
                            fontSize="2xl"
                            fontWeight="extrabold"
                            bgGradient="linear(135deg, #667eea, #764ba2)"
                            backgroundClip="text"
                            style={{
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            LibraryHub
                        </Text>
                        <Badge
                            ml={2}
                            bgGradient="linear(135deg, #667eea, #764ba2)"
                            color="white"
                            px={2}
                            py={1}
                            fontSize="xs"
                            fontWeight="bold"
                            borderRadius="full"
                            display={{ base: 'none', md: 'flex' }}
                        >
                            LMS
                        </Badge>
                    </Flex>
                </ChakraLink>

                {/* Navigation Links */}
                <Flex alignItems="center" gap={{ base: 2, md: 6 }}>
                    {/* Public Home Link */}
                    <ChakraLink 
                        as={RouterLink} 
                        to="/" 
                        display={{ base: 'none', md: 'block' }}
                        p={2}
                        rounded="lg"
                        transition="all 0.3s"
                        _hover={{
                            bg: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(131, 56, 236, 0.2))',
                            textDecoration: 'none',
                        }}
                    >
                        <Flex alignItems="center" gap={1} fontWeight="semibold">
                            <FaHome /> Home
                        </Flex>
                    </ChakraLink>

                    {/* Quick Admin Link: visible only to admins — navigates to Manage Books */}
                    {userInfo?.role === 'admin' && (
                        <ChakraLink as={RouterLink} to="/admin/books" display={{ base: 'none', md: 'inline-flex' }} p={2} rounded={'md'} _hover={{ bg: 'gray.700' }}>
                            <Button colorScheme="yellow" size="sm">Add Book</Button>
                        </ChakraLink>
                    )}

                    {userInfo ? (
                        /* Logged-in User Menu */
                        <Menu>
                            <MenuButton 
                                as={Button}
                                rounded="full"
                                variant="ghost"
                                cursor="pointer"
                                minW={0}
                                px={4}
                                py={6}
                                transition="all 0.3s"
                                bg="rgba(102, 126, 234, 0.1)"
                                border="2px solid rgba(102, 126, 234, 0.2)"
                                _hover={{
                                    bg: 'rgba(102, 126, 234, 0.2)',
                                    borderColor: 'rgba(102, 126, 234, 0.4)',
                                }}
                            >
                                <Flex alignItems="center" gap={2}>
                                    <Box
                                        as={FaUser}
                                        color="rgba(102, 126, 234, 0.9)"
                                    />
                                    <Text fontWeight="bold" fontSize="sm" color="white">
                                        {userInfo.name}
                                    </Text>
                                    <Box
                                        as={FaChevronDown}
                                        fontSize="xs"
                                        color="rgba(255, 255, 255, 0.6)"
                                    />
                                </Flex>
                            </MenuButton>

                            <MenuList 
                                bg="linear-gradient(135deg, #0f172a, #1e1b4b)"
                                borderColor="rgba(102, 126, 234, 0.3)"
                                boxShadow="0 10px 30px rgba(0, 0, 0, 0.5)"
                                borderWidth="1px"
                            >
                                {/* Role Badge */}
                                <MenuItem
                                    isDisabled
                                    bg="transparent"
                                    _hover={{ bg: 'transparent' }}
                                    py={3}
                                >
                                    <Badge
                                        bgGradient="linear(135deg, #667eea, #764ba2)"
                                        color="white"
                                        px={3}
                                        py={1.5}
                                        fontSize="xs"
                                        fontWeight="bold"
                                        borderRadius="full"
                                        textTransform="uppercase"
                                    >
                                        {userInfo.role === 'admin' ? '🛡️ Administrator' : '👤 Member'}
                                    </Badge>
                                </MenuItem>

                                <MenuDivider borderColor="rgba(102, 126, 234, 0.2)" my={2} />

                                {/* Dashboard Link based on Role */}
                                <MenuItem 
                                    as={RouterLink} 
                                    to={getDashboardLink()}
                                    bg="transparent"
                                    icon={
                                        <Box
                                            as={FaBookOpen}
                                            color="rgba(102, 126, 234, 0.8)"
                                        />
                                    }
                                    _hover={{
                                        bg: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15), rgba(131, 56, 236, 0.15))',
                                    }}
                                    fontWeight="500"
                                    color="rgba(255, 255, 255, 0.9)"
                                >
                                    Dashboard ({userInfo.role.toUpperCase()})
                                </MenuItem>
                                
                                {/* Admin Specific Links */}
                                {userInfo.role === 'admin' && (
                                    <>
                                        <MenuItem 
                                            as={RouterLink} 
                                            to="/admin/users"
                                            bg="transparent"
                                            icon={
                                                <Box
                                                    as={FaUsers}
                                                    color="rgba(102, 126, 234, 0.8)"
                                                />
                                            }
                                            _hover={{
                                                bg: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15), rgba(131, 56, 236, 0.15))',
                                            }}
                                            fontWeight="500"
                                            color="rgba(255, 255, 255, 0.9)"
                                        >
                                            Manage Users
                                        </MenuItem>

                                        <MenuItem 
                                            as={RouterLink} 
                                            to="/admin/books"
                                            bg="transparent"
                                            icon={
                                                <Box
                                                    as={FaBookOpen}
                                                    color="rgba(102, 126, 234, 0.8)"
                                                />
                                            }
                                            _hover={{
                                                bg: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15), rgba(131, 56, 236, 0.15))',
                                            }}
                                            fontWeight="500"
                                            color="rgba(255, 255, 255, 0.9)"
                                        >
                                            Manage Books
                                        </MenuItem>
                                    </>
                                )}

                                <MenuDivider borderColor="rgba(102, 126, 234, 0.2)" my={2} />

                                <MenuItem 
                                    onClick={logoutHandler}
                                    bg="transparent"
                                    icon={
                                        <Box
                                            as={FaSignOutAlt}
                                            color="red.400"
                                        />
                                    }
                                    _hover={{
                                        bg: 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(220, 38, 38, 0.2))',
                                    }}
                                    fontWeight="bold"
                                    color="red.300"
                                >
                                    Logout
                                </MenuItem>
                            </MenuList>
                        </Menu>
                    ) : (
                        /* Public Links */
                        <HStack gap={3}>
                            <ChakraLink as={RouterLink} to="/login">
                                <Button 
                                    bgGradient="linear(135deg, #667eea, #764ba2)"
                                    color="white"
                                    size="sm"
                                    fontWeight="bold"
                                    borderRadius="lg"
                                    transition="all 0.3s"
                                    _hover={{
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)',
                                    }}
                                >
                                    Login
                                </Button>
                            </ChakraLink>

                            <ChakraLink 
                                as={RouterLink} 
                                to="/register"
                                display={{ base: 'none', sm: 'block' }}
                            >
                                <Button 
                                    variant="outline"
                                    borderColor="rgba(102, 126, 234, 0.5)"
                                    borderWidth="2px"
                                    color="rgba(102, 126, 234, 0.9)"
                                    size="sm"
                                    fontWeight="bold"
                                    borderRadius="lg"
                                    transition="all 0.3s"
                                    _hover={{
                                        borderColor: 'rgba(102, 126, 234, 0.9)',
                                        bg: 'rgba(102, 126, 234, 0.1)',
                                        transform: 'translateY(-2px)',
                                    }}
                                >
                                    Sign Up
                                </Button>
                            </ChakraLink>
                        </HStack>
                    )}
                </Flex>
            </Flex>
        </Box>
    );
};

export default Header;
