// lms-mern-app/frontend/src/pages/public/HomePage.jsx

import { Box, Heading, Text, Container, VStack, Button, Link as ChakraLink, HStack, Badge, SimpleGrid, Icon } from '@chakra-ui/react';
import { FaBook, FaLaptopCode, FaUsers, FaClock, FaGlobe, FaLock } from 'react-icons/fa';
import { Link as RouterLink } from 'react-router-dom';

const HomePage = () => {
    return (
        <Box bg="white">
            <style>{`
                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(40px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .hero-section {
                    animation: slideUp 0.8s ease-out;
                }
                .feature-card {
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .feature-card:hover {
                    transform: translateY(-12px);
                    box-shadow: 0 20px 40px rgba(102, 126, 234, 0.15);
                }
            `}</style>

            {/* Hero Section */}
            <Box
                bgGradient="linear(180deg, #f8f9ff 0%, #f0f1ff 100%)"
                py={{ base: 16, md: 24 }}
                px={{ base: 4, md: 8 }}
                position="relative"
                overflow="hidden"
                className="hero-section"
            >
                {/* Decorative elements */}
                <Box
                    position="absolute"
                    top={-40}
                    right={-40}
                    width="300px"
                    height="300px"
                    borderRadius="full"
                    bg="rgba(102, 126, 234, 0.08)"
                    pointerEvents="none"
                />
                <Box
                    position="absolute"
                    bottom={-60}
                    left={-60}
                    width="280px"
                    height="280px"
                    borderRadius="full"
                    bg="rgba(131, 56, 236, 0.08)"
                    pointerEvents="none"
                />

                <Container maxW="5xl" position="relative" zIndex={2}>
                    <VStack spacing={8} align="center" textAlign="center">
                        {/* Icon */}
                        <Box
                            p={6}
                            bg="linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(131, 56, 236, 0.1))"
                            borderRadius="2xl"
                            border="2px solid rgba(102, 126, 234, 0.2)"
                        >
                            <Icon
                                as={FaBook}
                                fontSize="4xl"
                                bgGradient="linear(135deg, #667eea, #764ba2)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            />
                        </Box>

                        {/* Heading */}
                        <VStack spacing={3}>
                            <Heading
                                as="h1"
                                size="2xl"
                                bgGradient="linear(135deg, #1a1a2e, #667eea)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                                fontSize={{ base: '2.5xl', md: '4xl' }}
                                fontWeight="900"
                                lineHeight="1.2"
                            >
                                Welcome to LibraryHub
                            </Heading>
                            <Text
                                fontSize={{ base: 'md', md: 'lg' }}
                                color="gray.600"
                                maxW="2xl"
                                fontWeight="500"
                            >
                                Your gateway to unlimited knowledge and literary exploration. Discover, borrow, and manage your reading journey with ease.
                            </Text>
                        </VStack>

                        {/* CTA Buttons */}
                        <HStack spacing={4} justify="center" pt={4} flexWrap="wrap">
                            <ChakraLink as={RouterLink} to="/register">
                                <Button
                                    size="lg"
                                    bgGradient="linear(135deg, #667eea, #764ba2)"
                                    color="white"
                                    fontWeight="bold"
                                    py={7}
                                    px={10}
                                    borderRadius="xl"
                                    transition="all 0.3s"
                                    rightIcon={<FaLaptopCode />}
                                    _hover={{
                                        transform: 'translateY(-3px)',
                                        boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)',
                                    }}
                                >
                                    Get Started
                                </Button>
                            </ChakraLink>

                            <ChakraLink as={RouterLink} to="/login">
                                <Button
                                    size="lg"
                                    variant="outline"
                                    borderColor="rgba(102, 126, 234, 0.6)"
                                    borderWidth="2px"
                                    color="rgba(102, 126, 234, 0.8)"
                                    fontWeight="bold"
                                    py={7}
                                    px={10}
                                    borderRadius="xl"
                                    transition="all 0.3s"
                                    _hover={{
                                        bg: 'rgba(102, 126, 234, 0.08)',
                                        borderColor: '#667eea',
                                        transform: 'translateY(-3px)',
                                    }}
                                >
                                    Sign In
                                </Button>
                            </ChakraLink>
                        </HStack>
                    </VStack>
                </Container>
            </Box>

            {/* Features Section */}
            <Box py={{ base: 16, md: 24 }} px={{ base: 4, md: 8 }} bg="white">
                <Container maxW="6xl">
                    <VStack spacing={16} align="stretch">
                        {/* Section Header */}
                        <VStack spacing={4} align="center" textAlign="center">
                            <Badge
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(131, 56, 236, 0.1))"
                                color="rgba(102, 126, 234, 0.9)"
                                px={4}
                                py={2}
                                borderRadius="full"
                                fontSize="sm"
                                fontWeight="bold"
                            >
                                ✨ Why Choose LibraryHub
                            </Badge>
                            <Heading
                                as="h2"
                                size="2xl"
                                bgGradient="linear(135deg, #1a1a2e, #667eea)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                                fontSize={{ base: '2xl', md: '3xl' }}
                            >
                                Everything You Need for Better Reading
                            </Heading>
                        </VStack>

                        {/* Features Grid */}
                        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
                            {/* Feature 1 */}
                            <Box
                                className="feature-card"
                                p={8}
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(131, 56, 236, 0.05))"
                                borderRadius="2xl"
                                border="1px solid rgba(102, 126, 234, 0.1)"
                                textAlign="center"
                            >
                                <Box
                                    mb={4}
                                    display="flex"
                                    justifyContent="center"
                                    p={4}
                                    bg="white"
                                    borderRadius="xl"
                                    width="fit-content"
                                    mx="auto"
                                >
                                    <Icon
                                        as={FaBook}
                                        fontSize="2xl"
                                        color="rgba(102, 126, 234, 0.8)"
                                    />
                                </Box>
                                <Heading as="h3" size="md" mb={3} color="gray.800">
                                    Vast Digital Catalog
                                </Heading>
                                <Text color="gray.600" fontSize="sm" lineHeight="1.7">
                                    Access thousands of books across multiple genres. From classics to contemporary works, find your next favorite read.
                                </Text>
                            </Box>

                            {/* Feature 2 */}
                            <Box
                                className="feature-card"
                                p={8}
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(131, 56, 236, 0.05))"
                                borderRadius="2xl"
                                border="1px solid rgba(102, 126, 234, 0.1)"
                                textAlign="center"
                            >
                                <Box
                                    mb={4}
                                    display="flex"
                                    justifyContent="center"
                                    p={4}
                                    bg="white"
                                    borderRadius="xl"
                                    width="fit-content"
                                    mx="auto"
                                >
                                    <Icon
                                        as={FaClock}
                                        fontSize="2xl"
                                        color="rgba(102, 126, 234, 0.8)"
                                    />
                                </Box>
                                <Heading as="h3" size="md" mb={3} color="gray.800">
                                    Smart Tracking
                                </Heading>
                                <Text color="gray.600" fontSize="sm" lineHeight="1.7">
                                    Keep track of your borrowed books, due dates, and borrowing history all in one place. Never miss a deadline.
                                </Text>
                            </Box>

                            {/* Feature 3 */}
                            <Box
                                className="feature-card"
                                p={8}
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(131, 56, 236, 0.05))"
                                borderRadius="2xl"
                                border="1px solid rgba(102, 126, 234, 0.1)"
                                textAlign="center"
                            >
                                <Box
                                    mb={4}
                                    display="flex"
                                    justifyContent="center"
                                    p={4}
                                    bg="white"
                                    borderRadius="xl"
                                    width="fit-content"
                                    mx="auto"
                                >
                                    <Icon
                                        as={FaLock}
                                        fontSize="2xl"
                                        color="rgba(102, 126, 234, 0.8)"
                                    />
                                </Box>
                                <Heading as="h3" size="md" mb={3} color="gray.800">
                                    Secure & Safe
                                </Heading>
                                <Text color="gray.600" fontSize="sm" lineHeight="1.7">
                                    Your account and personal data are protected with enterprise-grade security. Borrow with confidence.
                                </Text>
                            </Box>
                        </SimpleGrid>
                    </VStack>
                </Container>
            </Box>

            {/* Stats Section */}
            <Box
                py={{ base: 12, md: 16 }}
                px={{ base: 4, md: 8 }}
                bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                position="relative"
                overflow="hidden"
            >
                <Box
                    position="absolute"
                    top={-100}
                    right={-100}
                    width="300px"
                    height="300px"
                    borderRadius="full"
                    bg="rgba(255, 255, 255, 0.05)"
                    pointerEvents="none"
                />

                <Container maxW="5xl" position="relative" zIndex={2}>
                    <SimpleGrid columns={{ base: 2, md: 4 }} spacing={8}>
                        <VStack align="center" spacing={2}>
                            <Heading as="h4" size="2xl" color="white" fontWeight="900">
                                50K+
                            </Heading>
                            <Text color="rgba(255, 255, 255, 0.85)" fontSize="sm" fontWeight="600">
                                Books Available
                            </Text>
                        </VStack>

                        <VStack align="center" spacing={2}>
                            <Heading as="h4" size="2xl" color="white" fontWeight="900">
                                25K+
                            </Heading>
                            <Text color="rgba(255, 255, 255, 0.85)" fontSize="sm" fontWeight="600">
                                Active Members
                            </Text>
                        </VStack>

                        <VStack align="center" spacing={2}>
                            <Heading as="h4" size="2xl" color="white" fontWeight="900">
                                100K+
                            </Heading>
                            <Text color="rgba(255, 255, 255, 0.85)" fontSize="sm" fontWeight="600">
                                Books Borrowed
                            </Text>
                        </VStack>

                        <VStack align="center" spacing={2}>
                            <Heading as="h4" size="2xl" color="white" fontWeight="900">
                                4.9★
                            </Heading>
                            <Text color="rgba(255, 255, 255, 0.85)" fontSize="sm" fontWeight="600">
                                User Rating
                            </Text>
                        </VStack>
                    </SimpleGrid>
                </Container>
            </Box>

            {/* CTA Section */}
            <Box py={{ base: 16, md: 20 }} px={{ base: 4, md: 8 }} bg="white">
                <Container maxW="3xl">
                    <VStack
                        spacing={8}
                        align="center"
                        textAlign="center"
                        p={12}
                        bg="linear-gradient(135deg, rgba(102, 126, 234, 0.08), rgba(131, 56, 236, 0.08))"
                        borderRadius="3xl"
                        border="2px solid rgba(102, 126, 234, 0.15)"
                    >
                        <VStack spacing={3}>
                            <Heading as="h3" size="xl" color="gray.800">
                                Ready to Explore?
                            </Heading>
                            <Text color="gray.600" fontSize="md">
                                Join our community of book lovers and start your reading adventure today. Registration is quick and easy!
                            </Text>
                        </VStack>

                        <HStack spacing={4} pt={4} flexWrap="wrap" justify="center">
                            <ChakraLink as={RouterLink} to="/register">
                                <Button
                                    size="lg"
                                    bgGradient="linear(135deg, #667eea, #764ba2)"
                                    color="white"
                                    fontWeight="bold"
                                    py={6}
                                    px={10}
                                    borderRadius="xl"
                                    rightIcon={<FaLaptopCode />}
                                    _hover={{
                                        transform: 'translateY(-3px)',
                                        boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)',
                                    }}
                                >
                                    Create Account
                                </Button>
                            </ChakraLink>

                            <ChakraLink as={RouterLink} to="/login">
                                <Button
                                    size="lg"
                                    variant="outline"
                                    borderColor="rgba(102, 126, 234, 0.6)"
                                    borderWidth="2px"
                                    color="rgba(102, 126, 234, 0.8)"
                                    fontWeight="bold"
                                    py={6}
                                    px={10}
                                    borderRadius="xl"
                                    _hover={{
                                        bg: 'rgba(102, 126, 234, 0.08)',
                                        borderColor: '#667eea',
                                        transform: 'translateY(-3px)',
                                    }}
                                >
                                    Sign In
                                </Button>
                            </ChakraLink>
                        </HStack>
                    </VStack>
                </Container>
            </Box>

            {/* Footer Info */}
            <Box py={8} px={{ base: 4, md: 8 }} bg="linear-gradient(135deg, #f8f9ff, #f0f1ff)" borderTop="1px solid rgba(102, 126, 234, 0.1)">
                <Container maxW="5xl">
                    <Text
                        fontSize="sm"
                        color="gray.600"
                        textAlign="center"
                        fontWeight="500"
                    >
                        📚 <strong>Note:</strong> Public users can browse our catalog. To borrow books and access member features, please register or sign in.
                    </Text>
                </Container>
            </Box>
        </Box>
    );
};

export default HomePage;