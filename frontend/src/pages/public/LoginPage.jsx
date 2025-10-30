// lms-mern-app/frontend/src/pages/public/LoginPage.jsx

import { useState, useEffect } from 'react';
import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Input,
    Heading,
    VStack,
    Alert,
    AlertIcon,
    useToast,
    Text,
    HStack,
    Badge,
    Container,
} from '@chakra-ui/react';
import { FaSignInAlt, FaBook, FaLock, FaEnvelope, FaRocket, FaCheckCircle, FaMobileAlt } from 'react-icons/fa';
import { useLoginMutation } from '../../api/userApi';
import { setCredentials } from '../../slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Loader from '../../components/shared/Loader';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const toast = useToast();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { userInfo } = useSelector((state) => state.auth);
    const [login, { isLoading, error }] = useLoginMutation();

    useEffect(() => {
        if (userInfo) {
            if (userInfo.role === 'admin') {
                navigate('/admin/dashboard');
            } else if (userInfo.role === 'member') {
                navigate('/member/dashboard');
            }
        }
    }, [userInfo, navigate]);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const res = await login({ email, password }).unwrap();
            dispatch(setCredentials(res));
            
            toast({
                title: 'Login Successful',
                description: `Welcome, ${res.name}.`,
                status: 'success',
                duration: 3000,
                isClosable: true,
            });

            if (res.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/member/dashboard');
            }

        } catch (err) {
            toast({
                title: 'Login Failed',
                description: err?.data?.message || err.error,
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
        }
    };

    return (
        <Box minH="100vh" display="flex" bg="white">
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                @keyframes slideInLeft {
                    from { 
                        opacity: 0;
                        transform: translateX(-100px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                @keyframes slideInRight {
                    from { 
                        opacity: 0;
                        transform: translateX(100px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                .float-icon {
                    animation: float 3s ease-in-out infinite;
                }
                .slide-left {
                    animation: slideInLeft 0.8s ease-out;
                }
                .slide-right {
                    animation: slideInRight 0.8s ease-out;
                }
                .feature-item {
                    transition: all 0.3s ease;
                }
                .feature-item:hover {
                    transform: translateX(10px);
                }
            `}</style>

            {/* Left Side - Branding & Features */}
            <Box
                flex={1}
                display={{ base: 'none', lg: 'flex' }}
                bgGradient="linear(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"
                p={12}
                flexDirection="column"
                justifyContent="space-between"
                position="relative"
                overflow="hidden"
                className="slide-left"
            >
                {/* Animated Background */}
                <Box
                    position="absolute"
                    top="-50%"
                    left="-50%"
                    width="200%"
                    height="200%"
                    bg="radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.08) 0%, transparent 50%)"
                    pointerEvents="none"
                />

                <VStack spacing={12} position="relative" zIndex={2} align="start">
                    {/* Logo Section */}
                    <Box className="float-icon">
                        <HStack spacing={3}>
                            <Box
                                as={FaBook}
                                fontSize="3xl"
                                color="white"
                                filter="drop-shadow(0 4px 15px rgba(0, 0, 0, 0.3))"
                            />
                            <Heading as="h1" size="lg" color="white">
                                LibraryHub
                            </Heading>
                        </HStack>
                    </Box>

                    {/* Welcome Text */}
                    <VStack align="start" spacing={4}>
                        <Heading as="h2" size="2xl" color="white" lineHeight="1.3">
                            Welcome Back to Your Library
                        </Heading>
                        <Text color="rgba(255, 255, 255, 0.9)" fontSize="md">
                            Access your curated collection, manage borrowed books, and explore new titles instantly.
                        </Text>
                    </VStack>

                    {/* Features */}
                    <VStack spacing={6} align="start" w="full">
                        <Box className="feature-item">
                            <HStack spacing={4}>
                                <Box
                                    as={FaRocket}
                                    fontSize="2xl"
                                    color="white"
                                    bg="rgba(255, 255, 255, 0.15)"
                                    p={3}
                                    borderRadius="lg"
                                />
                                <Box>
                                    <Heading as="h3" size="md" color="white">
                                        Lightning Fast
                                    </Heading>
                                    <Text color="rgba(255, 255, 255, 0.85)" fontSize="sm">
                                        Instant access to millions of books
                                    </Text>
                                </Box>
                            </HStack>
                        </Box>

                        <Box className="feature-item">
                            <HStack spacing={4}>
                                <Box
                                    as={FaCheckCircle}
                                    fontSize="2xl"
                                    color="white"
                                    bg="rgba(255, 255, 255, 0.15)"
                                    p={3}
                                    borderRadius="lg"
                                />
                                <Box>
                                    <Heading as="h3" size="md" color="white">
                                        Easy Management
                                    </Heading>
                                    <Text color="rgba(255, 255, 255, 0.85)" fontSize="sm">
                                        Track and organize your collection
                                    </Text>
                                </Box>
                            </HStack>
                        </Box>

                        <Box className="feature-item">
                            <HStack spacing={4}>
                                <Box
                                    as={FaMobileAlt}
                                    fontSize="2xl"
                                    color="white"
                                    bg="rgba(255, 255, 255, 0.15)"
                                    p={3}
                                    borderRadius="lg"
                                />
                                <Box>
                                    <Heading as="h3" size="md" color="white">
                                        Available Anywhere
                                    </Heading>
                                    <Text color="rgba(255, 255, 255, 0.85)" fontSize="sm">
                                        Access anytime, anywhere, on any device
                                    </Text>
                                </Box>
                            </HStack>
                        </Box>
                    </VStack>
                </VStack>

                {/* Bottom Stats */}
                <HStack spacing={8} position="relative" zIndex={2}>
                    <Box>
                        <Heading as="h4" size="lg" color="white">
                            100K+
                        </Heading>
                        <Text color="rgba(255, 255, 255, 0.85)" fontSize="sm">
                            Books Available
                        </Text>
                    </Box>
                    <Box>
                        <Heading as="h4" size="lg" color="white">
                            50K+
                        </Heading>
                        <Text color="rgba(255, 255, 255, 0.85)" fontSize="sm">
                            Active Members
                        </Text>
                    </Box>
                    <Box>
                        <Heading as="h4" size="lg" color="white">
                            4.9★
                        </Heading>
                        <Text color="rgba(255, 255, 255, 0.85)" fontSize="sm">
                            User Rating
                        </Text>
                    </Box>
                </HStack>
            </Box>

            {/* Right Side - Login Form */}
            <Box
                flex={1}
                display="flex"
                alignItems="center"
                justifyContent="center"
                p={{ base: 6, md: 12 }}
                bg="gray.50"
                className="slide-right"
            >
                <Box w="full" maxW="500px">
                    {/* Form Card */}
                    <Box
                        bg="white"
                        borderRadius="3xl"
                        p={10}
                        boxShadow="0 20px 60px rgba(0, 0, 0, 0.08)"
                        border="1px solid rgba(102, 126, 234, 0.1)"
                        position="relative"
                        overflow="hidden"
                        _before={{
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: '4px',
                            bgGradient: 'linear(90deg, #FF006E, #FB5607, #FFBE0B, #8338EC)',
                        }}
                    >
                        <VStack spacing={8}>
                            {/* Icons */}
                            <HStack spacing={4} className="float-icon">
                                <Box
                                    as={FaBook}
                                    fontSize="3xl"
                                    bgGradient="linear(135deg, #FF006E, #FB5607)"
                                    backgroundClip="text"
                                    style={{
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                    filter="drop-shadow(0 4px 10px rgba(255, 0, 110, 0.3))"
                                />
                                <Box
                                    as={FaSignInAlt}
                                    fontSize="3xl"
                                    bgGradient="linear(135deg, #8338EC, #FFBE0B)"
                                    backgroundClip="text"
                                    style={{
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                    filter="drop-shadow(0 4px 10px rgba(131, 56, 236, 0.3))"
                                />
                            </HStack>

                            {/* Badge */}
                            <Badge
                                bgGradient="linear(135deg, #FF006E, #FB5607)"
                                color="white"
                                px={3}
                                py={1.5}
                                fontSize="xs"
                                fontWeight="bold"
                                borderRadius="full"
                            >
                                SECURE MEMBER PORTAL
                            </Badge>

                            {/* Heading */}
                            <Heading
                                as="h2"
                                size="xl"
                                bgGradient="linear(135deg, #FF006E, #8338EC)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                Sign In to LMS
                            </Heading>

                            {/* Subtitle */}
                            <Text
                                fontSize="sm"
                                color="gray.600"
                                textAlign="center"
                            >
                                Access your personal library dashboard and manage your books
                            </Text>

                            {/* Display API Error */}
                            {error && (
                                <Alert
                                    status="error"
                                    borderRadius="lg"
                                    bg="rgba(255, 71, 87, 0.1)"
                                    border="1px solid rgba(255, 71, 87, 0.3)"
                                >
                                    <AlertIcon color="red.600" />
                                    <Box color="red.700" fontWeight="500">
                                        {error?.data?.message || error.error}
                                    </Box>
                                </Alert>
                            )}

                            <form onSubmit={submitHandler} style={{ width: '100%' }}>
                                <VStack spacing={5}>
                                    {/* Email Field */}
                                    <FormControl id="email">
                                        <FormLabel
                                            fontWeight="bold"
                                            color="gray.700"
                                            display="flex"
                                            alignItems="center"
                                            gap={2}
                                        >
                                            <Box as={FaEnvelope} color="orange.500" /> Email address
                                        </FormLabel>
                                        <Input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email"
                                            required
                                            borderWidth="2px"
                                            borderColor="gray.300"
                                            borderRadius="xl"
                                            py={6}
                                            px={4}
                                            fontSize="md"
                                            transition="all 0.3s"
                                            _focus={{
                                                borderColor: "#FF006E",
                                                boxShadow: "0 0 0 3px rgba(255, 0, 110, 0.1)",
                                            }}
                                            _placeholder={{
                                                color: 'gray.400',
                                            }}
                                        />
                                    </FormControl>

                                    {/* Password Field */}
                                    <FormControl id="password">
                                        <FormLabel
                                            fontWeight="bold"
                                            color="gray.700"
                                            display="flex"
                                            alignItems="center"
                                            gap={2}
                                        >
                                            <Box as={FaLock} color="purple.500" /> Password
                                        </FormLabel>
                                        <Input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter your password"
                                            required
                                            borderWidth="2px"
                                            borderColor="gray.300"
                                            borderRadius="xl"
                                            py={6}
                                            px={4}
                                            fontSize="md"
                                            transition="all 0.3s"
                                            _focus={{
                                                borderColor: "#8338EC",
                                                boxShadow: "0 0 0 3px rgba(131, 56, 236, 0.1)",
                                            }}
                                            _placeholder={{
                                                color: 'gray.400',
                                            }}
                                        />
                                    </FormControl>

                                    {/* Sign In Button */}
                                    <Button
                                        type="submit"
                                        width="full"
                                        mt={6}
                                        py={6}
                                        fontSize="md"
                                        fontWeight="bold"
                                        borderRadius="xl"
                                        bgGradient="linear(135deg, #FF006E, #FB5607, #FFBE0B)"
                                        color="white"
                                        transition="all 0.3s"
                                        _hover={{
                                            transform: 'translateY(-3px)',
                                            boxShadow: '0 15px 40px rgba(255, 0, 110, 0.4)',
                                        }}
                                        _active={{
                                            transform: 'translateY(-1px)',
                                        }}
                                        isLoading={isLoading}
                                        loadingText="Signing In..."
                                        rightIcon={<FaSignInAlt />}
                                    >
                                        Sign In
                                    </Button>
                                </VStack>
                            </form>

                            {/* Loader */}
                            {isLoading && <Loader />}

                            {/* Footer Security Message */}
                            <Box
                                width="full"
                                p={4}
                                bg="rgba(131, 56, 236, 0.08)"
                                borderRadius="lg"
                                border="1px solid rgba(131, 56, 236, 0.2)"
                                textAlign="center"
                            >
                                <HStack spacing={2} justify="center" fontSize="xs" color="gray.600">
                                    <Box as={FaLock} />
                                    <Text fontWeight="500">Your data is encrypted and secure</Text>
                                </HStack>
                            </Box>
                        </VStack>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default LoginPage;