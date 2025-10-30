// lms-mern-app/frontend/src/pages/public/RegisterPage.jsx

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
    InputGroup,
    InputRightElement,
    HStack,
    Text,
    Container,
    Badge,
} from '@chakra-ui/react';
import { FaUserPlus, FaEye, FaEyeSlash, FaBook, FaShieldAlt, FaFire } from 'react-icons/fa';
import { useRegisterMutation } from '../../api/userApi';
import { setCredentials } from '../../slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Loader from '../../components/shared/Loader';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const toast = useToast();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { userInfo } = useSelector((state) => state.auth);
    const [register, { isLoading, error }] = useRegisterMutation();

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

        if (password !== confirmPassword) {
            toast({
                title: 'Error',
                description: 'Passwords do not match.',
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
            return;
        }

        try {
            const res = await register({ name, email, password }).unwrap();
            dispatch(setCredentials(res));
            
            toast({
                title: 'Registration Successful',
                description: `Welcome aboard, ${res.name}. You are now a member.`,
                status: 'success',
                duration: 3000,
                isClosable: true,
            });

            navigate('/member/dashboard');

        } catch (err) {
            toast({
                title: 'Registration Failed',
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
                @keyframes gradientShift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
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
                .slide-in {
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
                bgGradient="linear(135deg, #00C9FF 0%, #92FE9D 100%)"
                p={12}
                flexDirection="column"
                justifyContent="space-between"
                position="relative"
                overflow="hidden"
            >
                {/* Animated Background */}
                <Box
                    position="absolute"
                    top="-50%"
                    left="-50%"
                    width="200%"
                    height="200%"
                    bg="radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)"
                    pointerEvents="none"
                />

                <VStack spacing={8} position="relative" zIndex={2} align="start">
                    {/* Logo Section */}
                    <Box
                        className="float-icon"
                    >
                        <HStack spacing={3}>
                            <Box
                                as={FaBook}
                                fontSize="3xl"
                                color="white"
                                filter="drop-shadow(0 4px 15px rgba(0, 0, 0, 0.2))"
                            />
                            <Heading as="h1" size="lg" color="white">
                                LibraryHub
                            </Heading>
                        </HStack>
                    </Box>

                    {/* Features */}
                    <VStack spacing={8} align="start">
                        <Box className="feature-item">
                            <HStack spacing={4} mb={2}>
                                <Box
                                    as={FaBook}
                                    fontSize="2xl"
                                    color="white"
                                    bg="rgba(255, 255, 255, 0.2)"
                                    p={3}
                                    borderRadius="lg"
                                />
                                <Box>
                                    <Heading as="h3" size="md" color="white">
                                        Vast Library
                                    </Heading>
                                    <Text color="rgba(255, 255, 255, 0.9)" fontSize="sm">
                                        Access thousands of books digitally
                                    </Text>
                                </Box>
                            </HStack>
                        </Box>

                        <Box className="feature-item">
                            <HStack spacing={4} mb={2}>
                                <Box
                                    as={FaShieldAlt}
                                    fontSize="2xl"
                                    color="white"
                                    bg="rgba(255, 255, 255, 0.2)"
                                    p={3}
                                    borderRadius="lg"
                                />
                                <Box>
                                    <Heading as="h3" size="md" color="white">
                                        Secure Platform
                                    </Heading>
                                    <Text color="rgba(255, 255, 255, 0.9)" fontSize="sm">
                                        Your data is encrypted and protected
                                    </Text>
                                </Box>
                            </HStack>
                        </Box>

                        <Box className="feature-item">
                            <HStack spacing={4} mb={2}>
                                <Box
                                    as={FaFire}
                                    fontSize="2xl"
                                    color="white"
                                    bg="rgba(255, 255, 255, 0.2)"
                                    p={3}
                                    borderRadius="lg"
                                />
                                <Box>
                                    <Heading as="h3" size="md" color="white">
                                        Easy Management
                                    </Heading>
                                    <Text color="rgba(255, 255, 255, 0.9)" fontSize="sm">
                                        Track borrowed books with one click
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
                            50K+
                        </Heading>
                        <Text color="rgba(255, 255, 255, 0.9)" fontSize="sm">
                            Books
                        </Text>
                    </Box>
                    <Box>
                        <Heading as="h4" size="lg" color="white">
                            10K+
                        </Heading>
                        <Text color="rgba(255, 255, 255, 0.9)" fontSize="sm">
                            Members
                        </Text>
                    </Box>
                    <Box>
                        <Heading as="h4" size="lg" color="white">
                            24/7
                        </Heading>
                        <Text color="rgba(255, 255, 255, 0.9)" fontSize="sm">
                            Support
                        </Text>
                    </Box>
                </HStack>
            </Box>

            {/* Right Side - Registration Form */}
            <Box
                flex={1}
                display="flex"
                alignItems="center"
                justifyContent="center"
                p={{ base: 6, md: 12 }}
                bg="gray.50"
            >
                <Box
                    w="full"
                    maxW="500px"
                    className="slide-in"
                >
                    {/* Form Card */}
                    <Box
                        bg="white"
                        borderRadius="3xl"
                        p={10}
                        boxShadow="0 20px 60px rgba(0, 0, 0, 0.08)"
                        border="1px solid rgba(0, 201, 255, 0.1)"
                        position="relative"
                        overflow="hidden"
                        _before={{
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: '4px',
                            bgGradient: 'linear(90deg, #00C9FF, #92FE9D)',
                        }}
                    >
                        <VStack spacing={8}>
                            {/* Icon */}
                            <Box className="float-icon">
                                <Box
                                    as={FaUserPlus}
                                    fontSize="4xl"
                                    bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                    backgroundClip="text"
                                    style={{
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                    filter="drop-shadow(0 4px 10px rgba(0, 201, 255, 0.3))"
                                />
                            </Box>

                            {/* Badge */}
                            <Badge
                                bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                color="white"
                                px={3}
                                py={1.5}
                                fontSize="xs"
                                fontWeight="bold"
                                borderRadius="full"
                            >
                                JOIN OUR LIBRARY COMMUNITY
                            </Badge>

                            {/* Heading */}
                            <Heading
                                as="h2"
                                size="xl"
                                bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                Create Your Account
                            </Heading>

                            {/* Subtitle */}
                            <Text
                                fontSize="sm"
                                color="gray.600"
                                textAlign="center"
                            >
                                Join thousands of book lovers and start exploring
                            </Text>

                            {/* Display API Error */}
                            {error && (
                                <Alert
                                    status="error"
                                    borderRadius="lg"
                                    bg="rgba(245, 67, 54, 0.1)"
                                    border="1px solid rgba(245, 67, 54, 0.3)"
                                >
                                    <AlertIcon color="red.600" />
                                    <Box color="red.700" fontWeight="500">
                                        {error?.data?.message || error.error}
                                    </Box>
                                </Alert>
                            )}

                            <form onSubmit={submitHandler} style={{ width: '100%' }}>
                                <VStack spacing={5}>
                                    {/* Name Field */}
                                    <FormControl id="name">
                                        <FormLabel
                                            fontWeight="bold"
                                            color="gray.700"
                                        >
                                            Full Name
                                        </FormLabel>
                                        <Input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter your full name"
                                            required
                                            borderWidth="2px"
                                            borderColor="gray.300"
                                            borderRadius="xl"
                                            py={6}
                                            px={4}
                                            fontSize="md"
                                            transition="all 0.3s"
                                            _focus={{
                                                borderColor: "#00C9FF",
                                                boxShadow: "0 0 0 3px rgba(0, 201, 255, 0.1)",
                                            }}
                                            _placeholder={{
                                                color: 'gray.400',
                                            }}
                                        />
                                    </FormControl>

                                    {/* Email Field */}
                                    <FormControl id="email">
                                        <FormLabel
                                            fontWeight="bold"
                                            color="gray.700"
                                        >
                                            Email Address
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
                                                borderColor: "#00C9FF",
                                                boxShadow: "0 0 0 3px rgba(0, 201, 255, 0.1)",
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
                                        >
                                            Password
                                        </FormLabel>
                                        <InputGroup>
                                            <Input
                                                type={showPassword ? 'text' : 'password'}
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="Enter password"
                                                required
                                                borderWidth="2px"
                                                borderColor="gray.300"
                                                borderRadius="xl"
                                                py={6}
                                                px={4}
                                                fontSize="md"
                                                transition="all 0.3s"
                                                _focus={{
                                                    borderColor: "#00C9FF",
                                                    boxShadow: "0 0 0 3px rgba(0, 201, 255, 0.1)",
                                                }}
                                                _placeholder={{
                                                    color: 'gray.400',
                                                }}
                                            />
                                            <InputRightElement h="100%">
                                                <Button
                                                    h="full"
                                                    size="sm"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    bg="transparent"
                                                    color="gray.600"
                                                    _hover={{ bg: 'transparent' }}
                                                >
                                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                                </Button>
                                            </InputRightElement>
                                        </InputGroup>
                                    </FormControl>

                                    {/* Confirm Password Field */}
                                    <FormControl id="confirmPassword">
                                        <FormLabel
                                            fontWeight="bold"
                                            color="gray.700"
                                        >
                                            Confirm Password
                                        </FormLabel>
                                        <Input
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Confirm your password"
                                            required
                                            borderWidth="2px"
                                            borderColor="gray.300"
                                            borderRadius="xl"
                                            py={6}
                                            px={4}
                                            fontSize="md"
                                            transition="all 0.3s"
                                            _focus={{
                                                borderColor: "#92FE9D",
                                                boxShadow: "0 0 0 3px rgba(146, 254, 157, 0.1)",
                                            }}
                                            _placeholder={{
                                                color: 'gray.400',
                                            }}
                                        />
                                    </FormControl>

                                    {/* Register Button */}
                                    <Button
                                        type="submit"
                                        width="full"
                                        mt={6}
                                        py={6}
                                        fontSize="md"
                                        fontWeight="bold"
                                        borderRadius="xl"
                                        bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                        color="white"
                                        transition="all 0.3s"
                                        _hover={{
                                            transform: 'translateY(-3px)',
                                            boxShadow: '0 15px 40px rgba(0, 201, 255, 0.3)',
                                        }}
                                        _active={{
                                            transform: 'translateY(-1px)',
                                        }}
                                        isLoading={isLoading}
                                        loadingText="Registering..."
                                        rightIcon={<FaUserPlus />}
                                    >
                                        Create Account
                                    </Button>
                                </VStack>
                            </form>

                            {/* Loader */}
                            {isLoading && <Loader />}

                            {/* Footer Message */}
                            <Box
                                width="full"
                                p={4}
                                bg="rgba(0, 201, 255, 0.08)"
                                borderRadius="lg"
                                border="1px solid rgba(0, 201, 255, 0.2)"
                                textAlign="center"
                            >
                                <Text
                                    fontSize="xs"
                                    color="gray.600"
                                    fontWeight="500"
                                >
                                    By registering, you agree to our Terms of Service
                                </Text>
                            </Box>
                        </VStack>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default RegisterPage;