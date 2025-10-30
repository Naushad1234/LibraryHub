// lms-mern-app/frontend/src/components/layout/Footer.jsx

import { Box, Text, Flex, VStack, HStack, Link as ChakraLink, Icon, Divider, Container, SimpleGrid } from '@chakra-ui/react';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart, FaBook } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <Box 
            bg="linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #2d1b4e 100%)"
            color="gray.300"
            py={{ base: 12, md: 16 }}
            mt={20}
            position="relative"
            overflow="hidden"
        >
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .footer-content {
                    animation: fadeIn 0.8s ease-out;
                }
                .social-icon {
                    transition: all 0.3s ease;
                }
                .social-icon:hover {
                    transform: translateY(-3px);
                    color: rgba(102, 126, 234, 0.9);
                }
            `}</style>

            {/* Decorative elements */}
            <Box
                position="absolute"
                top={0}
                right={0}
                width="300px"
                height="300px"
                borderRadius="full"
                bg="rgba(102, 126, 234, 0.05)"
                pointerEvents="none"
            />

            <Container maxW="6xl" position="relative" zIndex={2}>
                <VStack spacing={8} className="footer-content">
                    {/* Main Footer Content */}
                    <SimpleGrid 
                        columns={{ base: 1, md: 3 }} 
                        spacing={10}
                        w="full"
                        py={8}
                    >
                        {/* About Section */}
                        <VStack align={{ base: 'center', md: 'start' }} spacing={3}>
                            <HStack spacing={2} mb={2}>
                                <Icon
                                    as={FaBook}
                                    fontSize="xl"
                                    bgGradient="linear(135deg, #667eea, #764ba2)"
                                    backgroundClip="text"
                                    style={{
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                />
                                <Text 
                                    fontWeight="bold" 
                                    fontSize="lg"
                                    bgGradient="linear(135deg, #667eea, #764ba2)"
                                    backgroundClip="text"
                                    style={{
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                >
                                    LibraryHub
                                </Text>
                            </HStack>
                            <Text fontSize="sm" color="gray.400" textAlign={{ base: 'center', md: 'start' }}>
                                Your gateway to unlimited knowledge. A modern library management system built with passion and technology.
                            </Text>
                        </VStack>

                        {/* Quick Links */}
                        <VStack align={{ base: 'center', md: 'start' }} spacing={3}>
                            <Text fontWeight="bold" fontSize="md" color="white" textTransform="uppercase" letterSpacing="0.5px">
                                Quick Links
                            </Text>
                            <VStack align={{ base: 'center', md: 'start' }} spacing={2} fontSize="sm">
                                <ChakraLink 
                                    href="/"
                                    _hover={{ color: 'rgba(102, 126, 234, 0.9)' }}
                                    transition="all 0.3s"
                                >
                                    Home
                                </ChakraLink>
                                <ChakraLink 
                                    href="/login"
                                    _hover={{ color: 'rgba(102, 126, 234, 0.9)' }}
                                    transition="all 0.3s"
                                >
                                    Sign In
                                </ChakraLink>
                                <ChakraLink 
                                    href="/register"
                                    _hover={{ color: 'rgba(102, 126, 234, 0.9)' }}
                                    transition="all 0.3s"
                                >
                                    Register
                                </ChakraLink>
                                <ChakraLink 
                                    href="/"
                                    _hover={{ color: 'rgba(102, 126, 234, 0.9)' }}
                                    transition="all 0.3s"
                                >
                                    Browse Books
                                </ChakraLink>
                            </VStack>
                        </VStack>

                        {/* Connect Section */}
                        <VStack align={{ base: 'center', md: 'start' }} spacing={3}>
                            <Text fontWeight="bold" fontSize="md" color="white" textTransform="uppercase" letterSpacing="0.5px">
                                Connect With Us
                            </Text>
                            <HStack spacing={4} justify={{ base: 'center', md: 'start' }}>
                                <ChakraLink 
                                    href="https://github.com"
                                    isExternal
                                    className="social-icon"
                                >
                                    <Icon as={FaGithub} fontSize="lg" />
                                </ChakraLink>
                                <ChakraLink 
                                    href="https://linkedin.com"
                                    isExternal
                                    className="social-icon"
                                >
                                    <Icon as={FaLinkedin} fontSize="lg" />
                                </ChakraLink>
                                <ChakraLink 
                                    href="https://twitter.com"
                                    isExternal
                                    className="social-icon"
                                >
                                    <Icon as={FaTwitter} fontSize="lg" />
                                </ChakraLink>
                            </HStack>
                        </VStack>
                    </SimpleGrid>

                    {/* Divider */}
                    <Divider borderColor="rgba(102, 126, 234, 0.2)" />

                    {/* Bottom Section */}
                    <VStack spacing={3} w="full" textAlign="center" py={4}>
                        {/* Made With Love */}
                        <Flex align="center" justify="center" gap={2} fontSize="sm" color="gray.400">
                            <Text>
                                Made with
                            </Text>
                            <Icon 
                                as={FaHeart} 
                                fontSize="xs"
                                color="red.400"
                            />
                            <Text>
                                for book lovers
                            </Text>
                        </Flex>

                        {/* Copyright & Tech Stack */}
                        <VStack spacing={1} fontSize="xs" color="gray.500">
                            <Text>
                                &copy; {currentYear} LibraryHub - Library Management System. All rights reserved.
                            </Text>
                            <Text color="gray.600" fontWeight="500">
                                Built with <Text as="span" bgGradient="linear(135deg, #667eea, #764ba2)" backgroundClip="text" style={{WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>React</Text>, 
                                <Text as="span" mx={1}>Node.js, MongoDB & Chakra UI</Text>
                            </Text>
                        </VStack>

                        {/* Additional Info */}
                        <HStack spacing={4} fontSize="xs" color="gray.600" justify="center" flexWrap="wrap">
                            <ChakraLink 
                                href="/"
                                _hover={{ color: 'rgba(102, 126, 234, 0.9)' }}
                            >
                                Privacy Policy
                            </ChakraLink>
                            <Text>•</Text>
                            <ChakraLink 
                                href="/"
                                _hover={{ color: 'rgba(102, 126, 234, 0.9)' }}
                            >
                                Terms of Service
                            </ChakraLink>
                            <Text>•</Text>
                            <ChakraLink 
                                href="/"
                                _hover={{ color: 'rgba(102, 126, 234, 0.9)' }}
                            >
                                Contact Us
                            </ChakraLink>
                        </HStack>
                    </VStack>
                </VStack>
            </Container>
        </Box>
    );
};

export default Footer;