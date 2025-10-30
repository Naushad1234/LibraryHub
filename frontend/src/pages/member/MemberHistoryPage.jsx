// lms-mern-app/frontend/src/pages/member/MemberHistoryPage.jsx

import { 
    Box, 
    Heading, 
    Container, 
    Table, 
    Thead, 
    Tbody, 
    Tr, 
    Th, 
    Td, 
    Tag, 
    Alert, 
    AlertIcon,
    Text,
    Flex,
    VStack,
    HStack,
    Button,
    Badge,
    Icon,
    SimpleGrid,
    Card,
    CardBody,
} from '@chakra-ui/react';
import { FaHistory, FaChevronLeft, FaBook, FaCalendarAlt, FaClock, FaCheckCircle } from 'react-icons/fa';
import { Link as RouterLink } from 'react-router-dom';
import Loader from '../../components/shared/Loader';
import { useGetUserLoansQuery } from '../../api/transactionApi';
import moment from 'moment';

const getStatusColor = (status) => {
    switch (status) {
        case 'BORROWED': return { bg: 'rgba(59, 130, 246, 0.1)', color: 'blue.700', icon: FaClock };
        case 'RETURNED': return { bg: 'rgba(34, 197, 94, 0.1)', color: 'green.700', icon: FaCheckCircle };
        case 'OVERDUE': return { bg: 'rgba(239, 68, 68, 0.1)', color: 'red.700', icon: FaChevronLeft };
        default: return { bg: 'rgba(107, 114, 128, 0.1)', color: 'gray.700', icon: FaBook };
    }
};

const MemberHistoryPage = () => {
    // Fetch loans for the currently logged-in user
    const { data: transactions, isLoading, error } = useGetUserLoansQuery();
    
    // Sort transactions by loanDate descending
    const sortedTransactions = transactions 
        ? [...transactions].sort((a, b) => moment(b.loanDate).valueOf() - moment(a.loanDate).valueOf())
        : [];

    // Calculate stats
    const totalBorrowed = sortedTransactions.length;
    const currentlyBorrowed = sortedTransactions.filter(tx => tx.status === 'BORROWED').length;
    const returned = sortedTransactions.filter(tx => tx.status === 'RETURNED').length;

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
                .history-section {
                    animation: slideUp 0.6s ease-out;
                }
                .table-row-hover:hover {
                    background-color: rgba(102, 126, 234, 0.05);
                    transition: all 0.3s ease;
                }
            `}</style>

            <Container maxW="7xl">
                {/* Header */}
                <Flex 
                    justify="space-between" 
                    align={{ base: 'start', md: 'center' }}
                    direction={{ base: 'column', md: 'row' }}
                    gap={4}
                    mb={10}
                    className="history-section"
                >
                    <VStack align="start" spacing={2}>
                        <HStack spacing={3}>
                            <Box
                                p={2}
                                bg="linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(131, 56, 236, 0.1))"
                                borderRadius="lg"
                            >
                                <Icon
                                    as={FaHistory}
                                    fontSize="2xl"
                                    bgGradient="linear(135deg, #667eea, #764ba2)"
                                    backgroundClip="text"
                                    style={{
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                />
                            </Box>
                            <Heading 
                                as="h1" 
                                size="2xl"
                                bgGradient="linear(135deg, #1a1a2e, #667eea)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                My Borrowing History
                            </Heading>
                        </HStack>
                        <Text color="gray.600" fontSize="sm">
                            Track all your book borrowings and returns
                        </Text>
                    </VStack>

                    <Button 
                        as={RouterLink} 
                        to="/member/dashboard" 
                        variant="outline"
                        borderColor="rgba(102, 126, 234, 0.6)"
                        borderWidth="2px"
                        color="rgba(102, 126, 234, 0.8)"
                        fontWeight="bold"
                        leftIcon={<FaChevronLeft />}
                        py={6}
                        px={6}
                        borderRadius="xl"
                        transition="all 0.3s"
                        _hover={{
                            bg: 'rgba(102, 126, 234, 0.08)',
                            borderColor: '#667eea',
                            transform: 'translateY(-2px)',
                        }}
                    >
                        Back to Catalog
                    </Button>
                </Flex>

                {isLoading && <Loader />}
                
                {error && (
                    <Alert 
                        status="error"
                        borderRadius="xl"
                        bg="rgba(239, 68, 68, 0.1)"
                        border="1px solid rgba(239, 68, 68, 0.3)"
                    >
                        <AlertIcon color="red.600" />
                        <Box color="red.700" fontWeight="500">
                            Error fetching history: {error?.data?.message || error.error}
                        </Box>
                    </Alert>
                )}

                {/* Stats Section */}
                {sortedTransactions.length > 0 && !isLoading && !error && (
                    <SimpleGrid 
                        columns={{ base: 1, sm: 3 }} 
                        spacing={6}
                        mb={10}
                        className="history-section"
                    >
                        <Card
                            bg="white"
                            borderRadius="xl"
                            boxShadow="0 4px 15px rgba(102, 126, 234, 0.1)"
                            border="1px solid rgba(102, 126, 234, 0.1)"
                        >
                            <CardBody>
                                <VStack align="start" spacing={2}>
                                    <HStack color="rgba(102, 126, 234, 0.7)">
                                        <Icon as={FaBook} />
                                        <Text fontSize="sm" fontWeight="bold" textTransform="uppercase">
                                            Total Borrowed
                                        </Text>
                                    </HStack>
                                    <Heading 
                                        as="h3" 
                                        size="lg"
                                        bgGradient="linear(135deg, #667eea, #764ba2)"
                                        backgroundClip="text"
                                        style={{
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                        }}
                                    >
                                        {totalBorrowed}
                                    </Heading>
                                </VStack>
                            </CardBody>
                        </Card>

                        <Card
                            bg="white"
                            borderRadius="xl"
                            boxShadow="0 4px 15px rgba(102, 126, 234, 0.1)"
                            border="1px solid rgba(102, 126, 234, 0.1)"
                        >
                            <CardBody>
                                <VStack align="start" spacing={2}>
                                    <HStack color="rgba(59, 130, 246, 0.7)">
                                        <Icon as={FaClock} />
                                        <Text fontSize="sm" fontWeight="bold" textTransform="uppercase">
                                            Currently Borrowed
                                        </Text>
                                    </HStack>
                                    <Heading 
                                        as="h3" 
                                        size="lg"
                                        color="blue.600"
                                    >
                                        {currentlyBorrowed}
                                    </Heading>
                                </VStack>
                            </CardBody>
                        </Card>

                        <Card
                            bg="white"
                            borderRadius="xl"
                            boxShadow="0 4px 15px rgba(102, 126, 234, 0.1)"
                            border="1px solid rgba(102, 126, 234, 0.1)"
                        >
                            <CardBody>
                                <VStack align="start" spacing={2}>
                                    <HStack color="rgba(34, 197, 94, 0.7)">
                                        <Icon as={FaCheckCircle} />
                                        <Text fontSize="sm" fontWeight="bold" textTransform="uppercase">
                                            Returned
                                        </Text>
                                    </HStack>
                                    <Heading 
                                        as="h3" 
                                        size="lg"
                                        color="green.600"
                                    >
                                        {returned}
                                    </Heading>
                                </VStack>
                            </CardBody>
                        </Card>
                    </SimpleGrid>
                )}

                {/* Empty State */}
                {sortedTransactions.length === 0 && !isLoading && !error && (
                    <VStack 
                        spacing={6} 
                        py={16}
                        px={8}
                        bg="white"
                        borderRadius="2xl"
                        boxShadow="0 4px 15px rgba(102, 126, 234, 0.1)"
                        border="2px dashed rgba(102, 126, 234, 0.2)"
                    >
                        <Box
                            p={4}
                            bg="linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(131, 56, 236, 0.1))"
                            borderRadius="full"
                        >
                            <Icon
                                as={FaHistory}
                                fontSize="3xl"
                                bgGradient="linear(135deg, #667eea, #764ba2)"
                                backgroundClip="text"
                                style={{
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            />
                        </Box>
                        <VStack spacing={2} textAlign="center">
                            <Heading as="h3" size="lg" color="gray.700">
                                No Borrowing History Yet
                            </Heading>
                            <Text color="gray.600" fontSize="md">
                                Start exploring our library and borrow your first book today!
                            </Text>
                        </VStack>
                        <Button 
                            as={RouterLink} 
                            to="/member/dashboard" 
                            bgGradient="linear(135deg, #667eea, #764ba2)"
                            color="white"
                            fontWeight="bold"
                            py={6}
                            px={10}
                            borderRadius="xl"
                            leftIcon={<FaBook />}
                            _hover={{
                                transform: 'translateY(-2px)',
                                boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)',
                            }}
                        >
                            Browse Books
                        </Button>
                    </VStack>
                )}

                {/* History Table */}
                {sortedTransactions.length > 0 && (
                    <Box
                        borderRadius="2xl"
                        boxShadow="0 10px 30px rgba(102, 126, 234, 0.1)"
                        border="1px solid rgba(102, 126, 234, 0.1)"
                        bg="white"
                        overflow="hidden"
                        className="history-section"
                    >
                        <Box overflowX="auto">
                            <Table variant="simple">
                                <Thead>
                                    <Tr bg="linear-gradient(135deg, rgba(102, 126, 234, 0.08), rgba(131, 56, 236, 0.08))">
                                        <Th color="gray.700" fontWeight="bold" textTransform="uppercase" fontSize="xs" letterSpacing="0.5px">
                                            Book Title
                                        </Th>
                                        <Th color="gray.700" fontWeight="bold" textTransform="uppercase" fontSize="xs" letterSpacing="0.5px">
                                            ISBN
                                        </Th>
                                        <Th color="gray.700" fontWeight="bold" textTransform="uppercase" fontSize="xs" letterSpacing="0.5px">
                                            Loan Date
                                        </Th>
                                        <Th color="gray.700" fontWeight="bold" textTransform="uppercase" fontSize="xs" letterSpacing="0.5px">
                                            Due Date
                                        </Th>
                                        <Th color="gray.700" fontWeight="bold" textTransform="uppercase" fontSize="xs" letterSpacing="0.5px">
                                            Return Date
                                        </Th>
                                        <Th color="gray.700" fontWeight="bold" textTransform="uppercase" fontSize="xs" letterSpacing="0.5px">
                                            Status
                                        </Th>
                                    </Tr>
                                </Thead>
                                <Tbody>
                                    {sortedTransactions.map((tx) => {
                                        const statusInfo = getStatusColor(tx.status);
                                        return (
                                            <Tr 
                                                key={tx._id}
                                                className="table-row-hover"
                                                borderColor="rgba(102, 126, 234, 0.05)"
                                            >
                                                <Td fontWeight="600" color="gray.800">
                                                    {tx.book.title}
                                                </Td>
                                                <Td color="gray.600" fontFamily="monospace" fontSize="sm">
                                                    {tx.book.isbn}
                                                </Td>
                                                <Td color="gray.700">
                                                    {moment(tx.loanDate).format('DD MMM YYYY')}
                                                </Td>
                                                <Td 
                                                    color={tx.status === 'OVERDUE' ? 'red.600' : 'gray.700'}
                                                    fontWeight={tx.status === 'OVERDUE' ? 'bold' : 'normal'}
                                                >
                                                    {moment(tx.dueDate).format('DD MMM YYYY')}
                                                </Td>
                                                <Td color="gray.700">
                                                    {tx.returnDate ? moment(tx.returnDate).format('DD MMM YYYY') : '-'}
                                                </Td>
                                                <Td>
                                                    <Tag
                                                        size="md"
                                                        bg={statusInfo.bg}
                                                        color={statusInfo.color}
                                                        fontWeight="bold"
                                                        borderRadius="full"
                                                        px={3}
                                                        py={1}
                                                    >
                                                        {tx.status}
                                                    </Tag>
                                                </Td>
                                            </Tr>
                                        );
                                    })}
                                </Tbody>
                            </Table>
                        </Box>
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default MemberHistoryPage;