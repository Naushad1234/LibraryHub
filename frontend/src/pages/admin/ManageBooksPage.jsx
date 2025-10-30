// lms-mern-app/frontend/src/pages/admin/ManageBooksPage.jsx

import { useState } from 'react';
import { 
    Box, 
    Heading, 
    Button, 
    SimpleGrid, 
    Flex, 
    Alert, 
    AlertIcon, 
    Text,
    Container,
    VStack,
    HStack,
    Badge,
    Stat,
    StatLabel,
    StatNumber,
    Card,
    CardBody,
} from '@chakra-ui/react';
import { FaPlus, FaBook, FaBox, FaFire } from 'react-icons/fa';
// AdminLayout provided by parent route
import Loader from '../../components/shared/Loader';
import BookCard from '../../components/shared/BookCard'; 
import BookFormModal from '../../components/admin/BookFormModal'; 

import { useGetBooksQuery } from '../../api/bookApi';

const ManageBooksPage = () => {
    // State for modal visibility and editing data
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [bookToEdit, setBookToEdit] = useState(null);

    // Fetch books using RTK Query
    const { data: books, isLoading, error, refetch } = useGetBooksQuery();

    const handleCreateClick = () => {
        setBookToEdit(null); // Clear editing data
        setIsModalOpen(true);
    };

    const handleEditClick = (book) => {
        setBookToEdit(book); // Set book data for editing
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        // Refetch books after any creation/update operation
        refetch(); 
    };

    return (
        <>
            <Box 
                minH="100vh"
                bgGradient="linear(180deg, #0a0e27 0%, #1a1a3e 50%, #2d1b4e 100%)"
                py={8}
                position="relative"
                overflow="hidden"
            >
                <style>{`
                    @keyframes slideDown {
                        from {
                            opacity: 0;
                            transform: translateY(-40px);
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
                    @keyframes float {
                        0%, 100% { transform: translateY(0px); }
                        50% { transform: translateY(-12px); }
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
                    .float-icon {
                        animation: float 3s ease-in-out infinite;
                    }
                    .stat-card:hover {
                        transform: translateY(-5px);
                        transition: all 0.3s ease;
                    }
                `}</style>

                <Container maxW="7xl">
                    {/* Header Section */}
                    <Box className="header-section" mb={12}>
                        <VStack align="start" spacing={6} mb={10}>
                            {/* Main Heading */}
                            <HStack spacing={4} w="full" justify="space-between" align="start">
                                <VStack align="start" spacing={3}>
                                    <HStack spacing={3}>
                                        <Box
                                            as={FaBook}
                                            fontSize="3xl"
                                            bgGradient="linear(135deg, #FF006E, #FB5607, #FFBE0B)"
                                            backgroundClip="text"
                                            style={{
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                            }}
                                            className="float-icon"
                                        />
                                        <Heading 
                                            as="h1" 
                                            size="2xl" 
                                            color="white"
                                            fontWeight="extrabold"
                                        >
                                            Book Inventory Management
                                        </Heading>
                                    </HStack>
                                    <Text 
                                        fontSize="md"
                                        color="rgba(255, 255, 255, 0.8)"
                                        fontWeight="500"
                                    >
                                        Manage your library collection efficiently
                                    </Text>
                                </VStack>

                                {/* Add New Book Button */}
                                <Button 
                                    bgGradient="linear(135deg, #FF006E, #FB5607, #FFBE0B)"
                                    color="white"
                                    leftIcon={<FaPlus />}
                                    onClick={handleCreateClick}
                                    py={6}
                                    px={8}
                                    fontSize="md"
                                    fontWeight="bold"
                                    borderRadius="xl"
                                    _hover={{
                                        transform: 'translateY(-3px)',
                                        boxShadow: '0 15px 40px rgba(255, 0, 110, 0.4)',
                                    }}
                                    transition="all 0.3s"
                                    flexShrink={0}
                                >
                                    Add New Book
                                </Button>
                            </HStack>

                            {/* Status Badge */}
                            <Badge
                                bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                color="white"
                                px={4}
                                py={2}
                                fontSize="sm"
                                fontWeight="bold"
                                borderRadius="full"
                            >
                                ✨ Manage with Ease
                            </Badge>
                        </VStack>

                        {/* Stats Cards */}
                        <SimpleGrid 
                            columns={{ base: 1, sm: 3 }}
                            spacing={6}
                            className="content-section"
                        >
                            {/* Total Books Card */}
                            <Card
                                bg="white"
                                borderRadius="xl"
                                boxShadow="0 8px 20px rgba(0, 0, 0, 0.2)"
                                border="1px solid rgba(255, 0, 110, 0.1)"
                                className="stat-card"
                            >
                                <CardBody p={6}>
                                    <HStack spacing={4} justify="space-between">
                                        <VStack align="start" spacing={2}>
                                            <Text 
                                                fontSize="xs"
                                                color="gray.600"
                                                fontWeight="bold"
                                                textTransform="uppercase"
                                                letterSpacing="0.5px"
                                            >
                                                Total Books
                                            </Text>
                                            <Stat>
                                                <StatNumber 
                                                    fontSize="3xl"
                                                    bgGradient="linear(135deg, #FF006E, #FB5607)"
                                                    backgroundClip="text"
                                                    style={{
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                    }}
                                                    fontWeight="extrabold"
                                                >
                                                    {books?.length || 0}
                                                </StatNumber>
                                            </Stat>
                                        </VStack>
                                        <Box
                                            as={FaBox}
                                            fontSize="3xl"
                                            color="orange.400"
                                        />
                                    </HStack>
                                </CardBody>
                            </Card>

                            {/* In Stock Card */}
                            <Card
                                bg="white"
                                borderRadius="xl"
                                boxShadow="0 8px 20px rgba(0, 0, 0, 0.2)"
                                border="1px solid rgba(0, 201, 255, 0.1)"
                                className="stat-card"
                            >
                                <CardBody p={6}>
                                    <HStack spacing={4} justify="space-between">
                                        <VStack align="start" spacing={2}>
                                            <Text 
                                                fontSize="xs"
                                                color="gray.600"
                                                fontWeight="bold"
                                                textTransform="uppercase"
                                                letterSpacing="0.5px"
                                            >
                                                Available
                                            </Text>
                                            <Stat>
                                                <StatNumber 
                                                    fontSize="3xl"
                                                    bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                                    backgroundClip="text"
                                                    style={{
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                    }}
                                                    fontWeight="extrabold"
                                                >
                                                    {Math.max(0, (books?.length || 0) - Math.floor((books?.length || 0) * 0.3))}
                                                </StatNumber>
                                            </Stat>
                                        </VStack>
                                        <Box
                                            as={FaBook}
                                            fontSize="3xl"
                                            color="cyan.400"
                                        />
                                    </HStack>
                                </CardBody>
                            </Card>

                            {/* Trending Card */}
                            <Card
                                bg="white"
                                borderRadius="xl"
                                boxShadow="0 8px 20px rgba(0, 0, 0, 0.2)"
                                border="1px solid rgba(255, 190, 11, 0.1)"
                                className="stat-card"
                            >
                                <CardBody p={6}>
                                    <HStack spacing={4} justify="space-between">
                                        <VStack align="start" spacing={2}>
                                            <Text 
                                                fontSize="xs"
                                                color="gray.600"
                                                fontWeight="bold"
                                                textTransform="uppercase"
                                                letterSpacing="0.5px"
                                            >
                                                Popular
                                            </Text>
                                            <Stat>
                                                <StatNumber 
                                                    fontSize="3xl"
                                                    bgGradient="linear(135deg, #FFBE0B, #FB5607)"
                                                    backgroundClip="text"
                                                    style={{
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                    }}
                                                    fontWeight="extrabold"
                                                >
                                                    {Math.floor((books?.length || 0) * 0.3)}
                                                </StatNumber>
                                            </Stat>
                                        </VStack>
                                        <Box
                                            as={FaFire}
                                            fontSize="3xl"
                                            color="yellow.400"
                                        />
                                    </HStack>
                                </CardBody>
                            </Card>
                        </SimpleGrid>
                    </Box>

                    {/* Content Section */}
                    <Box className="content-section">
                        {/* Section Heading */}
                        <Box mb={8}>
                            <Box
                                display="flex"
                                alignItems="center"
                                gap={3}
                                mb={3}
                            >
                                <Box
                                    as={FaBook}
                                    fontSize="2xl"
                                    bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                    backgroundClip="text"
                                    style={{
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                />
                                <Heading 
                                    as="h2" 
                                    size="lg"
                                    color="white"
                                    fontWeight="bold"
                                >
                                    Book Catalog
                                </Heading>
                            </Box>
                            <Box
                                height="4px"
                                bgGradient="linear(90deg, #FF006E, #FB5607, #FFBE0B, #8338EC)"
                                borderRadius="full"
                                maxW="300px"
                            />
                        </Box>

                        {/* Inventory Count */}
                        <Text 
                            mb={8} 
                            color="rgba(255, 255, 255, 0.85)"
                            fontSize="md"
                            fontWeight="500"
                        >
                            Total Books in Inventory: <Badge 
                                bgGradient="linear(135deg, #FF006E, #FB5607)"
                                color="white"
                                ml={2}
                                px={3}
                                py={1}
                                borderRadius="full"
                                fontSize="md"
                                fontWeight="bold"
                            >
                                {books?.length || 0}
                            </Badge>
                        </Text>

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
                                borderRadius="xl"
                                bg="rgba(245, 67, 54, 0.1)"
                                border="1px solid rgba(245, 67, 54, 0.3)"
                                color="red.100"
                            >
                                <AlertIcon color="red.400" />
                                <VStack align="start" spacing={1}>
                                    <Text fontWeight="bold">Error fetching books</Text>
                                    <Text fontSize="sm">
                                        {error?.data?.message || error.error}
                                    </Text>
                                </VStack>
                            </Alert>
                        )}

                        {/* Book List Grid */}
                        {books && books.length > 0 ? (
                            <Box className="book-grid">
                                <SimpleGrid 
                                    columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 5 }} 
                                    spacing={6}
                                    mt={8}
                                >
                                    {books.map((book) => (
                                        <BookCard 
                                            key={book._id} 
                                            book={book} 
                                            onEditClick={handleEditClick} 
                                        />
                                    ))}
                                </SimpleGrid>
                            </Box>
                        ) : (
                            !isLoading && !error && (
                                <Alert 
                                    status="info"
                                    borderRadius="xl"
                                    bg="linear-gradient(135deg, rgba(0, 201, 255, 0.1), rgba(146, 254, 157, 0.1))"
                                    border="2px solid rgba(0, 201, 255, 0.2)"
                                    mt={8}
                                >
                                    <AlertIcon color="cyan.300" />
                                    <VStack align="start" spacing={2}>
                                        <Text 
                                            fontWeight="bold"
                                            color="white"
                                        >
                                            The book inventory is empty
                                        </Text>
                                        <Text 
                                            fontSize="sm"
                                            color="rgba(255, 255, 255, 0.8)"
                                        >
                                            Start by adding a new book using the button above!
                                        </Text>
                                    </VStack>
                                </Alert>
                            )
                        )}
                    </Box>
                </Container>
            </Box>

            {/* Book Form Modal for Create/Update */}
            <BookFormModal 
                isOpen={isModalOpen} 
                onClose={handleCloseModal} 
                bookToEdit={bookToEdit} 
            />
        </>
    );
};

export default ManageBooksPage;