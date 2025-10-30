// lms-mern-app/frontend/src/pages/member/MemberDashboard.jsx

import { 
    Box, 
    Heading, 
    Text, 
    SimpleGrid, 
    Container, 
    Alert, 
    AlertIcon,
    Button,
    Flex,
    VStack,
    HStack,
    Badge,
    useMediaQuery,
} from '@chakra-ui/react';
import { useSelector } from 'react-redux';
import { FaBookOpen, FaHistory, FaFire, FaGraduationCap, FaStar, FaUser } from 'react-icons/fa';
import { Link as RouterLink } from 'react-router-dom';

import BookCard from '../../components/shared/BookCard'; 
import Loader from '../../components/shared/Loader';
import { useGetBooksQuery } from '../../api/bookApi'; 

const MemberDashboard = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const { data: books, isLoading, error } = useGetBooksQuery();
    const [isLargerThan768] = useMediaQuery("(min-width: 768px)");

    return (
        <Box 
            minH="100vh"
            bgGradient="linear(180deg, #f8f9ff 0%, #f0f1ff 100%)"
            py={8}
        >
            <style>{`
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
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
                .header-section {
                    animation: slideDown 0.6s ease-out;
                }
                .content-section {
                    animation: fadeIn 0.8s ease-out;
                }
                .book-grid {
                    animation: fadeIn 1s ease-out;
                }
                .stat-card:hover {
                    transform: translateY(-5px);
                    transition: all 0.3s ease;
                }
            `}</style>

            <Container maxW="7xl">
                {/* Header Section */}
                <Box className="header-section" mb={12}>
                    {/* Welcome Card */}
                    <Box
                        bg="linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"
                        borderRadius="2xl"
                        p={8}
                        mb={8}
                        boxShadow="0 20px 50px rgba(102, 126, 234, 0.3)"
                        border="1px solid rgba(255, 255, 255, 0.2)"
                        position="relative"
                        overflow="hidden"
                        _before={{
                            content: '""',
                            position: 'absolute',
                            top: '-50%',
                            right: '-50%',
                            width: '300px',
                            height: '300px',
                            bg: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
                            borderRadius: '50%',
                        }}
                    >
                        <VStack align="start" spacing={4} position="relative" zIndex={2}>
                            <HStack spacing={3}>
                                <Box
                                    as={FaGraduationCap}
                                    fontSize="2xl"
                                    color="white"
                                    filter="drop-shadow(0 2px 8px rgba(0, 0, 0, 0.2))"
                                />
                                <Heading 
                                    as="h1" 
                                    size="2xl" 
                                    color="white"
                                    fontWeight="extrabold"
                                >
                                    Welcome, {userInfo.name}! 👋
                                </Heading>
                            </HStack>
                            <Text 
                                fontSize="lg" 
                                color="rgba(255, 255, 255, 0.95)"
                                fontWeight="500"
                            >
                                Browse available books and manage your loans effortlessly.
                            </Text>
                            <Badge 
                                bg="rgba(255, 255, 255, 0.25)"
                                color="white"
                                px={4}
                                py={2}
                                fontSize="sm"
                                fontWeight="bold"
                                borderRadius="full"
                            >
                                📚 {books?.length || 0} Books Available
                            </Badge>
                        </VStack>
                    </Box>

                    {/* Action Buttons */}
                    <Flex 
                        justify="space-between" 
                        gap={4}
                        flexDirection={{ base: 'column', md: 'row' }}
                        align={{ base: 'stretch', md: 'center' }}
                    >
                        <Button 
                            as={RouterLink} 
                            to="/member/history" 
                            bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                            color="white"
                            fontWeight="bold"
                            py={6}
                            fontSize="md"
                            borderRadius="xl"
                            leftIcon={<FaHistory />}
                            _hover={{
                                transform: 'translateY(-3px)',
                                boxShadow: '0 10px 30px rgba(0, 201, 255, 0.3)',
                            }}
                            transition="all 0.3s"
                        >
                            My Borrowing History
                        </Button>
                        <Button 
                            as={RouterLink} 
                            to="/member/profile" 
                            bgGradient="linear(135deg, #667eea, #764ba2)"
                            color="white"
                            fontWeight="bold"
                            py={6}
                            fontSize="md"
                            borderRadius="xl"
                            leftIcon={<FaUser />}
                            _hover={{
                                transform: 'translateY(-3px)',
                                boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
                            }}
                            transition="all 0.3s"
                        >
                            View My Profile
                        </Button>
                    </Flex>
                </Box>

                {/* Stats Section */}
                <SimpleGrid 
                    columns={{ base: 1, sm: 3 }} 
                    spacing={6}
                    mb={12}
                >
                    <Box
                        bg="white"
                        borderRadius="xl"
                        p={6}
                        boxShadow="0 4px 15px rgba(0, 0, 0, 0.08)"
                        border="1px solid rgba(0, 201, 255, 0.1)"
                        className="stat-card"
                    >
                        <HStack spacing={4} justify="space-between">
                            <VStack align="start" spacing={2}>
                                <Text color="gray.600" fontSize="sm" fontWeight="bold" textTransform="uppercase">
                                    Available Books
                                </Text>
                                <Heading 
                                    as="h3" 
                                    size="xl"
                                    bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                    backgroundClip="text"
                                    style={{
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                >
                                    {books?.length || 0}
                                </Heading>
                            </VStack>
                            <Box
                                as={FaBookOpen}
                                fontSize="3xl"
                                color="cyan.400"
                            />
                        </HStack>
                    </Box>

                    <Box
                        bg="white"
                        borderRadius="xl"
                        p={6}
                        boxShadow="0 4px 15px rgba(0, 0, 0, 0.08)"
                        border="1px solid rgba(255, 0, 110, 0.1)"
                        className="stat-card"
                    >
                        <HStack spacing={4} justify="space-between">
                            <VStack align="start" spacing={2}>
                                <Text color="gray.600" fontSize="sm" fontWeight="bold" textTransform="uppercase">
                                    Quick Access
                                </Text>
                                <Heading 
                                    as="h3" 
                                    size="lg"
                                    color="gray.800"
                                >
                                    Instant
                                </Heading>
                            </VStack>
                            <Box
                                as={FaFire}
                                fontSize="3xl"
                                color="orange.400"
                            />
                        </HStack>
                    </Box>

                    <Box
                        bg="white"
                        borderRadius="xl"
                        p={6}
                        boxShadow="0 4px 15px rgba(0, 0, 0, 0.08)"
                        border="1px solid rgba(251, 86, 7, 0.1)"
                        className="stat-card"
                    >
                        <HStack spacing={4} justify="space-between">
                            <VStack align="start" spacing={2}>
                                <Text color="gray.600" fontSize="sm" fontWeight="bold" textTransform="uppercase">
                                    Member Status
                                </Text>
                                <HStack spacing={1}>
                                    {[...Array(5)].map((_, i) => (
                                        <Box
                                            key={i}
                                            as={FaStar}
                                            fontSize="lg"
                                            color="gold"
                                        />
                                    ))}
                                </HStack>
                            </VStack>
                            <Box
                                as={FaGraduationCap}
                                fontSize="3xl"
                                color="purple.400"
                            />
                        </HStack>
                    </Box>
                </SimpleGrid>

                {/* Catalog Section */}
                <Box className="content-section">
                    <Box mb={8}>
                        <Box
                            display="flex"
                            alignItems="center"
                            gap={3}
                            mb={2}
                        >
                            <Box
                                as={FaBookOpen}
                                fontSize="2xl"
                                bgGradient="linear(135deg, #667eea, #764ba2)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            />
                            <Heading 
                                as="h2" 
                                size="xl"
                                bgGradient="linear(135deg, #1a1a2e, #667eea)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                Available Library Catalog
                            </Heading>
                        </Box>
                        <Box
                            height="4px"
                            bgGradient="linear(90deg, #667eea, #764ba2, #f093fb)"
                            borderRadius="full"
                            maxW="300px"
                        />
                    </Box>

                    {isLoading && (
                        <Box 
                            display="flex" 
                            justifyContent="center" 
                            alignItems="center" 
                            py={12}
                        >
                            <Loader />
                        </Box>
                    )}
                    
                    {error && (
                        <Alert 
                            status="error" 
                            mt={4}
                            borderRadius="xl"
                            bg="rgba(245, 67, 54, 0.1)"
                            border="1px solid rgba(245, 67, 54, 0.3)"
                        >
                            <AlertIcon color="red.600" />
                            <Box color="red.700" fontWeight="500">
                                Error fetching books: {error?.data?.message || error.error}
                            </Box>
                        </Alert>
                    )}

                    {/* Book Grid */}
                    {books && books.length > 0 ? (
                        <Box className="book-grid">
                            <SimpleGrid 
                                columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 5 }} 
                                spacing={6}
                                mt={8}
                            >
                                {books.map((book) => (
                                    <BookCard key={book._id} book={book} />
                                ))}
                            </SimpleGrid>
                        </Box>
                    ) : (
                        !isLoading && !error && (
                            <Alert 
                                status="info" 
                                mt={8}
                                borderRadius="xl"
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.08), rgba(146, 254, 157, 0.08))"
                                border="2px solid rgba(102, 126, 234, 0.2)"
                            >
                                <AlertIcon color="blue.600" />
                                <Box color="gray.700" fontWeight="500">
                                    No books are currently available in the catalog. Check back soon!
                                </Box>
                            </Alert>
                        )
                    )}
                </Box>
            </Container>
        </Box>
    );
};

export default MemberDashboard;