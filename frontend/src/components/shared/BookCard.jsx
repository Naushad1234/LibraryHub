// lms-mern-app/frontend/src/components/shared/BookCard.jsx

import { 
    Box, 
    Image, 
    Text, 
    VStack, 
    HStack, 
    Button, 
    useToast,
    Tooltip,
    Icon,
    Heading,
} from '@chakra-ui/react';
import { FaEdit, FaTrash, FaBook, FaStar, FaCheck, FaTimes, FaFire, FaGem } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { useDeleteBookMutation } from '../../api/bookApi';
import { useNavigate } from 'react-router-dom';

const BookCard = ({ book, onEditClick }) => {
    const { userInfo } = useSelector((state) => state.auth);
    const toast = useToast();
    const navigate = useNavigate();

    const [deleteBook, { isLoading: isDeleting }] = useDeleteBookMutation();

    const defaultImage = 'https://ik.imagekit.io/lms-mern/default-book-cover.png'; 

    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete the book: "${book.title}"?`)) {
            try {
                await deleteBook(book._id).unwrap();
                toast({
                    title: 'Book Deleted',
                    description: `"${book.title}" has been removed from the inventory.`,
                    status: 'success',
                    duration: 3000,
                    isClosable: true,
                });
            } catch (err) {
                toast({
                    title: 'Error Deleting Book',
                    description: err?.data?.message || 'Could not delete book.',
                    status: 'error',
                    duration: 5000,
                    isClosable: true,
                });
            }
        }
    };
    
    const handleViewDetails = () => {
        navigate(`/book/${book._id}`); 
    };

    const isAvailable = book.availableQuantity > 0;

    return (
        <Box 
            borderRadius="2xl"
            overflow="hidden"
            bg="white"
            transition="all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)"
            boxShadow="0 10px 30px rgba(0, 0, 0, 0.12)"
            border="2px solid transparent"
            display="flex"
            flexDirection="column"
            height="full"
            maxW="100%"
            w="100%"
            _hover={{
                transform: 'translateY(-16px) scale(1.02)',
                boxShadow: '0 30px 60px rgba(139, 92, 246, 0.25)',
                borderColor: '#8b5cf6',
            }}
        >
            <style>{`
                .book-card-image {
                    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
                }
                .book-card-hover:hover .book-card-image {
                    transform: scale(1.15) rotate(2deg);
                }
                .premium-ribbon {
                    position: absolute;
                    top: -8px;
                    right: -45px;
                    width: 220px;
                    height: 60px;
                    background: linear-gradient(135deg, #ff006e, #ff3c87);
                    transform: rotate(45deg);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-weight: 800;
                    font-size: 13px;
                    box-shadow: 0 8px 25px rgba(255, 0, 110, 0.4);
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }
                .stock-badge {
                    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                }
                @keyframes pulse {
                    0%, 100% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 0.8;
                    }
                }
                .genre-chip {
                    background: linear-gradient(135deg, #fbbf24, #f59e0b);
                    backdrop-filter: blur(20px);
                }
            `}</style>

            {/* Image Container - Premium Style */}
            <Box 
                position="relative" 
                overflow="hidden"
                height="320px"
                bg="linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"
                className="book-card-hover"
            >
                <Image 
                    src={book.coverImageUrl || defaultImage} 
                    alt={`Cover of ${book.title}`}
                    objectFit="cover"
                    height="100%"
                    width="100%"
                    className="book-card-image"
                    fallbackSrc={defaultImage}
                />

                {/* Gradient Overlay */}
                <Box
                    position="absolute"
                    inset={0}
                    background="linear-gradient(180deg, rgba(0,0,0,0.1) 0%, transparent 50%, rgba(0,0,0,0.3) 100%)"
                />

                {/* Availability Badge - Dynamic */}
                <Box
                    position="absolute"
                    top={4}
                    right={4}
                    bg={isAvailable ? 'linear-gradient(135deg, #00d084, #00c896)' : 'linear-gradient(135deg, #ff6b6b, #ee5a52)'}
                    color="white"
                    px={5}
                    py={2.5}
                    borderRadius="full"
                    fontSize="sm"
                    fontWeight="800"
                    display="flex"
                    alignItems="center"
                    gap={2}
                    boxShadow="0 8px 25px rgba(0, 0, 0, 0.3)"
                    className="stock-badge"
                    textTransform="uppercase"
                    letterSpacing="0.5px"
                >
                    <Icon as={isAvailable ? FaCheck : FaTimes} fontSize="sm" />
                    {isAvailable ? `${book.availableQuantity} Left` : 'Out Now'}
                </Box>

                {/* Genre Tag - Vibrant */}
                <Box
                    position="absolute"
                    bottom={4}
                    left={4}
                    className="genre-chip"
                    color="white"
                    px={4}
                    py={2}
                    borderRadius="full"
                    fontSize="sm"
                    fontWeight="700"
                    textTransform="capitalize"
                    boxShadow="0 6px 20px rgba(245, 158, 11, 0.4)"
                    border="2px solid rgba(255, 255, 255, 0.3)"
                    display="flex"
                    alignItems="center"
                    gap={1.5}
                    letterSpacing="0.3px"
                >
                    📚 {book.genre}
                </Box>

                {/* Admin Premium Ribbon */}
                {userInfo?.role === 'admin' && (
                    <div className="premium-ribbon">
                        📦 {book.totalQuantity}
                    </div>
                )}

                {/* Hot Badge */}
                {isAvailable && (
                    <Box
                        position="absolute"
                        top={4}
                        left={4}
                        bg="linear-gradient(135deg, #ff6b35, #ff8c42)"
                        color="white"
                        p={2.5}
                        borderRadius="full"
                        boxShadow="0 6px 20px rgba(255, 107, 53, 0.4)"
                    >
                        <Icon as={FaFire} fontSize="lg" />
                    </Box>
                )}
            </Box>

            {/* Content Section - Spacious */}
            <VStack p={6} align="start" spacing={3.5} flex="1">
                {/* Title with Tooltip */}
                <Tooltip label={`ISBN: ${book.isbn}`} placement="top" bg="gray.900" color="white" borderRadius="lg">
                    <Heading 
                        as="h3"
                        size="md"
                        noOfLines={2}
                        color="#1a202c"
                        fontWeight="800"
                        lineHeight="1.4"
                        fontSize="18px"
                        letterSpacing="-0.5px"
                    >
                        {book.title}
                    </Heading>
                </Tooltip>
                
                {/* Author with Icon */}
                <HStack spacing={2} w="full">
                    <Icon as={FaBook} fontSize="14px" color="#8b5cf6" />
                    <Text 
                        fontSize="14px" 
                        color="#4b5563"
                        fontWeight="600"
                        noOfLines={1}
                    >
                        by {book.author}
                    </Text>
                </HStack>

                {/* Publication Year and Rating */}
                <HStack spacing={4} w="full" fontSize="13px">
                    <Box display="flex" alignItems="center" gap={1.5} bg="#f0f1ff" px={3} py={1.5} borderRadius="full">
                        <Text color="#6366f1" fontWeight="700">📅</Text>
                        <Text fontWeight="600" color="#4f46e5">{book.publicationYear}</Text>
                    </Box>
                    <Box display="flex" alignItems="center" gap={1.5} bg="#fef3c7" px={3} py={1.5} borderRadius="full">
                        <Icon as={FaStar} fontSize="12px" color="#f59e0b" />
                        <Text fontWeight="700" color="#d97706">4.8 Rating</Text>
                    </Box>
                </HStack>

                {/* Spacer */}
                <Box flex="1" />

                {/* Inventory Info - Admin Only - Premium Design */}
                {userInfo?.role === 'admin' && (
                    <Box 
                        w="full"
                        p={4}
                        bg="linear-gradient(135deg, #667eea15, #764ba215)"
                        borderRadius="xl"
                        border="2px solid #667eea30"
                        backdropFilter="blur(10px)"
                    >
                        <VStack spacing={3} align="start">
                            <HStack justify="space-between" w="full">
                                <Box>
                                    <Text fontSize="11px" color="#6b7280" fontWeight="600" mb={1} textTransform="uppercase" letterSpacing="0.5px">Total Stock</Text>
                                    <Text fontSize="22px" fontWeight="900" bgGradient="linear(135deg, #667eea, #764ba2)" bgClip="text">{book.totalQuantity}</Text>
                                </Box>
                                <Box textAlign="right">
                                    <Text fontSize="11px" color="#6b7280" fontWeight="600" mb={1} textTransform="uppercase" letterSpacing="0.5px">Borrowed</Text>
                                    <Text fontSize="22px" fontWeight="900" color="#ef4444">{book.totalQuantity - book.availableQuantity}</Text>
                                </Box>
                            </HStack>
                            <Box w="full" h="2px" bg="linear-gradient(90deg, #667eea, #764ba2)" borderRadius="full" />
                            <Box w="full">
                                <Text fontSize="11px" color="#6b7280" fontWeight="600" mb={1.5} textTransform="uppercase" letterSpacing="0.5px">In Shelf</Text>
                                <HStack spacing={2}>
                                    <Box 
                                        flex={book.availableQuantity}
                                        h="8px"
                                        bg={isAvailable ? 'linear-gradient(90deg, #00d084, #00c896)' : '#ef4444'}
                                        borderRadius="full"
                                    />
                                    <Box 
                                        flex={book.totalQuantity - book.availableQuantity}
                                        h="8px"
                                        bg="#e5e7eb"
                                        borderRadius="full"
                                    />
                                </HStack>
                                <Text fontSize="12px" fontWeight="700" color={isAvailable ? '#00d084' : '#ef4444'} mt={1.5}>{book.availableQuantity} of {book.totalQuantity}</Text>
                            </Box>
                        </VStack>
                    </Box>
                )}
            </VStack>

            {/* Action Buttons - Bold and Vibrant */}
            <Box 
                p={6}
                borderTop="2px solid #f3f4f6"
                bg="linear-gradient(135deg, #ffffff, #f9fafb)"
            >
                {userInfo?.role === 'member' && (
                    <Button 
                        leftIcon={<FaBook />}
                        width="full"
                        size="lg"
                        bgGradient="linear(135deg, #667eea, #764ba2, #f093fb)"
                        color="white"
                        fontWeight="800"
                        py={7}
                        borderRadius="xl"
                        fontSize="15px"
                        onClick={handleViewDetails}
                        transition="all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)"
                        letterSpacing="0.5px"
                        textTransform="uppercase"
                        _hover={{
                            transform: 'translateY(-4px)',
                            boxShadow: '0 15px 40px rgba(102, 126, 234, 0.4)',
                        }}
                        _active={{
                            transform: 'translateY(0)',
                        }}
                    >
                        Explore Book
                    </Button>
                )}

                {userInfo?.role === 'admin' && (
                    <HStack spacing={3} width="full">
                        <Button 
                            leftIcon={<FaEdit />}
                            size="lg"
                            bgGradient="linear(135deg, #06b6d4, #0891b2)"
                            color="white"
                            fontWeight="800"
                            py={7}
                            borderRadius="xl"
                            onClick={() => onEditClick(book)}
                            flex="1"
                            transition="all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)"
                            fontSize="14px"
                            textTransform="uppercase"
                            letterSpacing="0.5px"
                            _hover={{
                                transform: 'translateY(-4px)',
                                boxShadow: '0 15px 40px rgba(6, 182, 212, 0.4)',
                            }}
                            _active={{
                                transform: 'translateY(0)',
                            }}
                        >
                            Edit
                        </Button>
                        <Button 
                            leftIcon={<FaTrash />}
                            size="lg"
                            bgGradient="linear(135deg, #ef4444, #f87171)"
                            color="white"
                            fontWeight="800"
                            py={7}
                            borderRadius="xl"
                            onClick={handleDelete}
                            isLoading={isDeleting}
                            flex="1"
                            transition="all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)"
                            fontSize="14px"
                            textTransform="uppercase"
                            letterSpacing="0.5px"
                            _hover={{
                                transform: 'translateY(-4px)',
                                boxShadow: '0 15px 40px rgba(239, 68, 68, 0.4)',
                            }}
                            _active={{
                                transform: 'translateY(0)',
                            }}
                        >
                            Delete
                        </Button>
                    </HStack>
                )}
            </Box>
        </Box>
    );
};

export default BookCard;