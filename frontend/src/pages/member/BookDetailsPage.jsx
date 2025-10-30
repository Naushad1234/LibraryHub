// lms-mern-app/frontend/src/pages/member/BookDetailsPage.jsx

import { 
    Box, 
    Heading, 
    Text, 
    Image, 
    VStack, 
    HStack, 
    Badge, 
    Button, 
    Container, 
    Alert, 
    AlertIcon, 
    useToast,
    Flex,
    Divider,
    Tag,
    SimpleGrid,
    Icon,
} from '@chakra-ui/react';
import { FaBook, FaCalendarAlt, FaUser, FaHourglassHalf, FaChevronLeft, FaBarcode, FaCheckCircle, FaClock } from 'react-icons/fa';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGetBookDetailsQuery } from '../../api/bookApi';
import { useBorrowBookMutation } from '../../api/transactionApi';
import Loader from '../../components/shared/Loader';

const BookDetailsPage = () => {
    const { id: bookId } = useParams();
    const { userInfo } = useSelector((state) => state.auth);
    const toast = useToast();
    const navigate = useNavigate();

    // Fetch book details
    const { data: book, isLoading, error } = useGetBookDetailsQuery(bookId);
    
    // Mutation hook for borrowing
    const [borrowBook, { isLoading: isBorrowing }] = useBorrowBookMutation();

    const defaultImage = 'https://ik.imagekit.io/lms-mern/default-book-cover.png'; 

    const handleBorrow = async () => {
        if (!userInfo || userInfo.role !== 'member') {
            toast({ title: 'Error', description: 'You must be logged in as a member to borrow.', status: 'error' });
            return;
        }

        try {
            await borrowBook({ bookId }).unwrap();
            
            toast({
                title: 'Borrow Successful',
                description: `You have successfully borrowed "${book.title}". Check your history for the due date.`,
                status: 'success',
                duration: 5000,
                isClosable: true,
            });
            navigate('/member/history'); 

        } catch (err) {
            toast({
                title: 'Borrow Failed',
                description: err?.data?.message || 'Could not process loan request.',
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
        }
    };

    if (isLoading) return <Loader />;
    
    if (error) {
        return (
            <Alert status="error" maxW="lg" mx="auto" mt={10}>
                <AlertIcon />
                Error loading book details: {error?.data?.message || error.error}
            </Alert>
        );
    }
    
    if (!book) return <Alert status="info" maxW="lg" mx="auto" mt={10}><AlertIcon />Book not found.</Alert>;
    
    const isAvailable = book.availableQuantity > 0;

    return (
        <Box bg="linear-gradient(180deg, #f8f9ff 0%, #f0f1ff 100%)" minH="100vh" py={8}>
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
                .book-detail-container {
                    animation: slideUp 0.6s ease-out;
                }
                .cover-image {
                    transition: all 0.3s ease;
                    box-shadow: 0 20px 40px rgba(102, 126, 234, 0.2);
                }
                .cover-image:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 30px 60px rgba(102, 126, 234, 0.3);
                }
            `}</style>

            <Container maxW="6xl">
                {/* Back Button */}
                <Button 
                    as={RouterLink} 
                    to="/member/dashboard" 
                    variant="ghost"
                    color="rgba(102, 126, 234, 0.8)"
                    fontWeight="bold"
                    leftIcon={<FaChevronLeft />}
                    mb={8}
                    _hover={{
                        bg: 'rgba(102, 126, 234, 0.1)',
                    }}
                >
                    Back to Catalog
                </Button>
                
                {/* Main Content */}
                <Flex 
                    direction={{ base: 'column', lg: 'row' }} 
                    gap={12}
                    className="book-detail-container"
                >
                    {/* Left: Book Cover & Action */}
                    <VStack 
                        spacing={6} 
                        w={{ base: 'full', lg: '320px' }} 
                        flexShrink={0}
                        align="stretch"
                    >
                        {/* Cover Image Container */}
                        <Box
                            bg="white"
                            p={4}
                            borderRadius="2xl"
                            boxShadow="0 10px 30px rgba(102, 126, 234, 0.1)"
                            overflow="hidden"
                        >
                            <Image 
                                src={book.coverImageUrl || defaultImage} 
                                alt={`Cover of ${book.title}`}
                                width="100%"
                                height="420px"
                                objectFit="cover"
                                borderRadius="xl"
                                className="cover-image"
                            />
                        </Box>

                        {/* Availability Badge */}
                        <Box
                            p={4}
                            bg={isAvailable ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(16, 185, 129, 0.1))' : 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1))'}
                            borderRadius="xl"
                            border={`2px solid ${isAvailable ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`}
                            textAlign="center"
                        >
                            <HStack justify="center" mb={2}>
                                <Icon 
                                    as={isAvailable ? FaCheckCircle : FaClock}
                                    color={isAvailable ? 'green.500' : 'red.500'}
                                    fontSize="lg"
                                />
                                <Text fontWeight="bold" color={isAvailable ? 'green.700' : 'red.700'}>
                                    {isAvailable ? 'Available' : 'Out of Stock'}
                                </Text>
                            </HStack>
                            <Text fontSize="sm" color="gray.600" fontWeight="500">
                                {book.availableQuantity} of {book.totalQuantity} copies available
                            </Text>
                        </Box>

                        {/* Borrow Button */}
                        <Button
                            width="full"
                            size="lg"
                            bgGradient={isAvailable ? 'linear(135deg, #667eea, #764ba2)' : 'linear(135deg, #cbd5e1, #94a3b8)'}
                            color="white"
                            fontWeight="bold"
                            py={7}
                            leftIcon={<FaBook />}
                            isDisabled={!isAvailable || isBorrowing}
                            isLoading={isBorrowing}
                            loadingText="Processing..."
                            onClick={handleBorrow}
                            borderRadius="xl"
                            transition="all 0.3s"
                            _hover={isAvailable ? {
                                transform: 'translateY(-2px)',
                                boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)',
                            } : {}}
                        >
                            {isAvailable ? 'Borrow This Book' : 'Currently Out of Stock'}
                        </Button>

                        {/* Loan Info */}
                        <Box
                            p={4}
                            bg="linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(131, 56, 236, 0.05))"
                            borderRadius="xl"
                            border="1px solid rgba(102, 126, 234, 0.1)"
                            textAlign="center"
                        >
                            <HStack justify="center" mb={2}>
                                <Icon as={FaHourglassHalf} color="rgba(102, 126, 234, 0.7)" />
                                <Text fontWeight="bold" color="gray.700">Loan Period</Text>
                            </HStack>
                            <Text fontSize="2xl" fontWeight="bold" bgGradient="linear(135deg, #667eea, #764ba2)" backgroundClip="text" style={{WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
                                14 Days
                            </Text>
                        </Box>
                    </VStack>

                    {/* Right: Book Details */}
                    <VStack align="start" spacing={8} flex={1}>
                        {/* Header */}
                        <VStack align="start" spacing={4} w="full">
                            <Heading 
                                as="h1" 
                                size="2xl" 
                                bgGradient="linear(135deg, #1a1a2e, #667eea)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                                lineHeight="1.3"
                            >
                                {book.title}
                            </Heading>

                            <HStack spacing={3} wrap="wrap">
                                <Badge
                                    bg="linear-gradient(135deg, rgba(102, 126, 234, 0.15), rgba(131, 56, 236, 0.15))"
                                    color="rgba(102, 126, 234, 0.9)"
                                    px={4}
                                    py={2}
                                    fontSize="sm"
                                    fontWeight="bold"
                                    borderRadius="full"
                                >
                                    {book.genre}
                                </Badge>
                                <Badge
                                    bg={isAvailable ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(16, 185, 129, 0.15))' : 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.15))'}
                                    color={isAvailable ? 'green.700' : 'red.700'}
                                    px={4}
                                    py={2}
                                    fontSize="sm"
                                    fontWeight="bold"
                                    borderRadius="full"
                                >
                                    {isAvailable ? '✓ In Stock' : '✗ Out of Stock'}
                                </Badge>
                            </HStack>
                        </VStack>

                        <Divider />

                        {/* Book Info Grid */}
                        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} w="full">
                            {/* Author */}
                            <Box
                                p={4}
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(131, 56, 236, 0.05))"
                                borderRadius="xl"
                                border="1px solid rgba(102, 126, 234, 0.1)"
                            >
                                <HStack mb={2} color="rgba(102, 126, 234, 0.7)">
                                    <Icon as={FaUser} />
                                    <Text fontWeight="bold" fontSize="sm">Author</Text>
                                </HStack>
                                <Text fontSize="lg" fontWeight="600" color="gray.800">
                                    {book.author}
                                </Text>
                            </Box>

                            {/* Publication Year */}
                            <Box
                                p={4}
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(131, 56, 236, 0.05))"
                                borderRadius="xl"
                                border="1px solid rgba(102, 126, 234, 0.1)"
                            >
                                <HStack mb={2} color="rgba(102, 126, 234, 0.7)">
                                    <Icon as={FaCalendarAlt} />
                                    <Text fontWeight="bold" fontSize="sm">Published</Text>
                                </HStack>
                                <Text fontSize="lg" fontWeight="600" color="gray.800">
                                    {book.publicationYear}
                                </Text>
                            </Box>

                            {/* ISBN */}
                            <Box
                                p={4}
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(131, 56, 236, 0.05))"
                                borderRadius="xl"
                                border="1px solid rgba(102, 126, 234, 0.1)"
                            >
                                <HStack mb={2} color="rgba(102, 126, 234, 0.7)">
                                    <Icon as={FaBarcode} />
                                    <Text fontWeight="bold" fontSize="sm">ISBN</Text>
                                </HStack>
                                <Text fontSize="lg" fontWeight="600" color="gray.800" fontFamily="monospace">
                                    {book.isbn}
                                </Text>
                            </Box>

                            {/* Genre */}
                            <Box
                                p={4}
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(131, 56, 236, 0.05))"
                                borderRadius="xl"
                                border="1px solid rgba(102, 126, 234, 0.1)"
                            >
                                <HStack mb={2} color="rgba(102, 126, 234, 0.7)">
                                    <Icon as={FaBook} />
                                    <Text fontWeight="bold" fontSize="sm">Category</Text>
                                </HStack>
                                <Text fontSize="lg" fontWeight="600" color="gray.800">
                                    {book.genre}
                                </Text>
                            </Box>
                        </SimpleGrid>

                        <Divider />

                        {/* Description */}
                        <Box w="full">
                            <Heading 
                                as="h2" 
                                size="lg" 
                                mb={4} 
                                color="gray.800"
                            >
                                About This Book
                            </Heading>
                            <Text 
                                color="gray.700" 
                                lineHeight="1.8"
                                fontSize="md"
                                p={4}
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.03), rgba(131, 56, 236, 0.03))"
                                borderRadius="xl"
                                border="1px solid rgba(102, 126, 234, 0.1)"
                            >
                                {book.description || 'No description provided for this book. Start reading to discover what makes this book special!'}
                            </Text>
                        </Box>
                    </VStack>
                </Flex>
            </Container>
        </Box>
    );
};

export default BookDetailsPage;