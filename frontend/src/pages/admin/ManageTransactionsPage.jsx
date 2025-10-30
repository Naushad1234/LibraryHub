// lms-mern-app/frontend/src/pages/admin/ManageTransactionsPage.jsx

import { 
    Box, 
    Heading, 
    Table, 
    Thead, 
    Tbody, 
    Tr, 
    Th, 
    Td, 
    Alert, 
    AlertIcon, 
    Flex, 
    Button, 
    Tag, 
    useToast,
    Container,
    VStack,
    HStack,
    Badge,
    Card,
    CardBody,
} from '@chakra-ui/react';
import { FaExchangeAlt, FaCheck, FaSync, FaChartLine, FaClock, FaCheckCircle } from 'react-icons/fa';
// AdminLayout provided by parent route
import Loader from '../../components/shared/Loader';
import { useGetAllTransactionsQuery, useReturnBookMutation } from '../../api/transactionApi';
import moment from 'moment';

const getStatusColor = (status) => {
    switch (status) {
        case 'BORROWED': return { bg: 'rgba(0, 201, 255, 0.1)', color: 'cyan.600', border: 'cyan' };
        case 'RETURNED': return { bg: 'rgba(146, 254, 157, 0.1)', color: 'green.600', border: 'green' };
        case 'OVERDUE': return { bg: 'rgba(255, 71, 87, 0.1)', color: 'red.600', border: 'red' };
        default: return { bg: 'rgba(128, 128, 128, 0.1)', color: 'gray.600', border: 'gray' };
    }
};

const ManageTransactionsPage = () => {
    const toast = useToast();
    
    // Fetch all transactions
    const { data: transactions, isLoading, error, refetch } = useGetAllTransactionsQuery();

    // Mutation hook for processing returns
    const [returnBook, { isLoading: isReturning }] = useReturnBookMutation();

    const handleReturn = async (transactionId, bookTitle) => {
        if (!window.confirm(`Are you sure you want to mark "${bookTitle}" as RETURNED?`)) {
            return;
        }

        try {
            await returnBook(transactionId).unwrap();
            toast({
                title: 'Return Processed',
                description: `"${bookTitle}" has been successfully marked as returned.`,
                status: 'success',
                duration: 3000,
                isClosable: true,
            });
            // The invalidatesTags in transactionApi.js will automatically trigger a refetch here.
        } catch (err) {
            toast({
                title: 'Error Processing Return',
                description: err?.data?.message || 'Could not process return.',
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
        }
    };
    
    // Sort transactions by loan date, most recent first
    const sortedTransactions = transactions 
        ? [...transactions].sort((a, b) => moment(b.loanDate).valueOf() - moment(a.loanDate).valueOf())
        : [];

    // Calculate stats
    const borrowedCount = sortedTransactions.filter(tx => tx.status === 'BORROWED').length;
    const returnedCount = sortedTransactions.filter(tx => tx.status === 'RETURNED').length;
    const overdueCount = sortedTransactions.filter(tx => tx.status === 'OVERDUE').length;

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
                    .float-icon {
                        animation: float 3s ease-in-out infinite;
                    }
                    .stat-card:hover {
                        transform: translateY(-5px);
                        transition: all 0.3s ease;
                    }
                    .table-row-hover:hover {
                        background-color: rgba(102, 126, 234, 0.1);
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
                                            as={FaExchangeAlt}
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
                                            Loan & Return Tracking
                                        </Heading>
                                    </HStack>
                                    <Box color="rgba(255, 255, 255, 0.8)" fontWeight="500">
                                        Manage book loans and track borrowing activities
                                    </Box>
                                </VStack>

                                {/* Refresh Button */}
                                <Button 
                                    bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                    color="white"
                                    leftIcon={<FaSync />}
                                    onClick={refetch}
                                    py={6}
                                    px={8}
                                    fontSize="md"
                                    fontWeight="bold"
                                    borderRadius="xl"
                                    _hover={{
                                        transform: 'translateY(-3px)',
                                        boxShadow: '0 15px 40px rgba(0, 201, 255, 0.3)',
                                    }}
                                    transition="all 0.3s"
                                    flexShrink={0}
                                >
                                    Refresh
                                </Button>
                            </HStack>

                            {/* Status Badge */}
                            <Badge
                                bgGradient="linear(135deg, #667eea, #764ba2)"
                                color="white"
                                px={4}
                                py={2}
                                fontSize="sm"
                                fontWeight="bold"
                                borderRadius="full"
                            >
                                📊 Real-time Transaction Monitor
                            </Badge>
                        </VStack>

                        {/* Stats Cards */}
                        <Box className="content-section">
                            <Box
                                display="grid"
                                gridTemplateColumns={{ base: '1fr', sm: 'repeat(3, 1fr)' }}
                                gap={6}
                            >
                                {/* Borrowed Count */}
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
                                                <Box color="gray.600" fontSize="xs" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px">
                                                    Currently Borrowed
                                                </Box>
                                                <Heading 
                                                    as="h3"
                                                    size="xl"
                                                    bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                                    backgroundClip="text"
                                                    style={{
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                    }}
                                                    fontWeight="extrabold"
                                                >
                                                    {borrowedCount}
                                                </Heading>
                                            </VStack>
                                            <Box
                                                as={FaClock}
                                                fontSize="3xl"
                                                color="cyan.400"
                                            />
                                        </HStack>
                                    </CardBody>
                                </Card>

                                {/* Returned Count */}
                                <Card
                                    bg="white"
                                    borderRadius="xl"
                                    boxShadow="0 8px 20px rgba(0, 0, 0, 0.2)"
                                    border="1px solid rgba(146, 254, 157, 0.1)"
                                    className="stat-card"
                                >
                                    <CardBody p={6}>
                                        <HStack spacing={4} justify="space-between">
                                            <VStack align="start" spacing={2}>
                                                <Box color="gray.600" fontSize="xs" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px">
                                                    Successfully Returned
                                                </Box>
                                                <Heading 
                                                    as="h3"
                                                    size="xl"
                                                    bgGradient="linear(135deg, #92FE9D, #00C9FF)"
                                                    backgroundClip="text"
                                                    style={{
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                    }}
                                                    fontWeight="extrabold"
                                                >
                                                    {returnedCount}
                                                </Heading>
                                            </VStack>
                                            <Box
                                                as={FaCheckCircle}
                                                fontSize="3xl"
                                                color="green.400"
                                            />
                                        </HStack>
                                    </CardBody>
                                </Card>

                                {/* Overdue Count */}
                                <Card
                                    bg="white"
                                    borderRadius="xl"
                                    boxShadow="0 8px 20px rgba(0, 0, 0, 0.2)"
                                    border="1px solid rgba(255, 71, 87, 0.1)"
                                    className="stat-card"
                                >
                                    <CardBody p={6}>
                                        <HStack spacing={4} justify="space-between">
                                            <VStack align="start" spacing={2}>
                                                <Box color="gray.600" fontSize="xs" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px">
                                                    Overdue Items
                                                </Box>
                                                <Heading 
                                                    as="h3"
                                                    size="xl"
                                                    bgGradient="linear(135deg, #FF006E, #FB5607)"
                                                    backgroundClip="text"
                                                    style={{
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                    }}
                                                    fontWeight="extrabold"
                                                >
                                                    {overdueCount}
                                                </Heading>
                                            </VStack>
                                            <Box
                                                as={FaExchangeAlt}
                                                fontSize="3xl"
                                                color="orange.400"
                                            />
                                        </HStack>
                                    </CardBody>
                                </Card>
                            </Box>
                        </Box>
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
                                    as={FaChartLine}
                                    fontSize="2xl"
                                    bgGradient="linear(135deg, #FF006E, #FB5607)"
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
                                    Transaction Records
                                </Heading>
                            </Box>
                            <Box
                                height="4px"
                                bgGradient="linear(90deg, #FF006E, #FB5607, #FFBE0B, #8338EC)"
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
                                borderRadius="xl"
                                bg="rgba(245, 67, 54, 0.1)"
                                border="1px solid rgba(245, 67, 54, 0.3)"
                                color="red.100"
                            >
                                <AlertIcon color="red.400" />
                                <VStack align="start" spacing={1}>
                                    <Box fontWeight="bold">Error fetching transactions</Box>
                                    <Box fontSize="sm">
                                        {error?.data?.message || error.error}
                                    </Box>
                                </VStack>
                            </Alert>
                        )}

                        {/* Transactions Table */}
                        {sortedTransactions.length > 0 ? (
                            <Box 
                                overflowX="auto" 
                                borderRadius="2xl"
                                boxShadow="0 10px 30px rgba(0, 0, 0, 0.3)"
                                border="1px solid rgba(255, 255, 255, 0.1)"
                                bg="white"
                                mt={8}
                            >
                                <Table variant="simple" size="md">
                                    <Thead>
                                        <Tr bg="linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))">
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Book Title</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Borrower</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Loan Date</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Due Date</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Return Date</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Status</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Action</Th>
                                        </Tr>
                                    </Thead>
                                    <Tbody>
                                        {sortedTransactions.map((tx) => {
                                            const statusColors = getStatusColor(tx?.status);
                                            const bookTitle = tx?.book?.title || 'Unknown Title';
                                            const userName = tx?.user?.name || 'Unknown User';
                                            const userEmail = tx?.user?.email || '';
                                            const loanDate = tx?.loanDate ? moment(tx.loanDate).format('MMM DD, YYYY') : 'N/A';
                                            const dueDate = tx?.dueDate ? moment(tx.dueDate).format('MMM DD, YYYY') : 'N/A';
                                            const returnDate = tx?.returnDate ? moment(tx.returnDate).format('MMM DD, YYYY') : 'N/A';

                                            return (
                                                <Tr 
                                                    key={tx?._id || Math.random()}
                                                    className="table-row-hover"
                                                    borderColor="rgba(255, 255, 255, 0.05)"
                                                >
                                                    <Td fontWeight="bold" color="gray.800">{bookTitle}</Td>
                                                    <Td color="gray.700">{userName} {userEmail && <Box as="span" fontSize="sm" color="gray.500">({userEmail})</Box>}</Td>
                                                    <Td color="gray.700">{loanDate}</Td>
                                                    <Td 
                                                        color={tx?.status === 'OVERDUE' ? 'red.600' : 'gray.700'} 
                                                        fontWeight={tx?.status === 'OVERDUE' ? 'bold' : 'normal'}
                                                    >
                                                        {dueDate}
                                                    </Td>
                                                    <Td color="gray.700">{returnDate}</Td>
                                                    <Td>
                                                        <Tag 
                                                            size="md"
                                                            bg={statusColors.bg}
                                                            color={statusColors.color}
                                                            fontWeight="bold"
                                                            borderRadius="full"
                                                            px={3}
                                                            py={1}
                                                        >
                                                            {tx?.status || 'UNKNOWN'}
                                                        </Tag>
                                                    </Td>
                                                    <Td>
                                                        {tx?.status === 'BORROWED' || tx?.status === 'OVERDUE' ? (
                                                            <Button
                                                                size="sm"
                                                                bgGradient="linear(135deg, #92FE9D, #00C9FF)"
                                                                color="white"
                                                                fontWeight="bold"
                                                                leftIcon={<FaCheck />}
                                                                onClick={() => handleReturn(tx?._id, bookTitle)}
                                                                isLoading={isReturning}
                                                                isDisabled={isReturning}
                                                                borderRadius="lg"
                                                                _hover={{
                                                                    transform: 'translateY(-2px)',
                                                                    boxShadow: '0 8px 20px rgba(146, 254, 157, 0.3)',
                                                                }}
                                                                transition="all 0.3s"
                                                            >
                                                                Return
                                                            </Button>
                                                        ) : (
                                                            <Tag 
                                                                size="sm"
                                                                bg="rgba(146, 254, 157, 0.2)"
                                                                color="green.700"
                                                                fontWeight="bold"
                                                                borderRadius="lg"
                                                            >
                                                                ✓ Completed
                                                            </Tag>
                                                        )}
                                                    </Td>
                                                </Tr>
                                            );
                                        })}
                                    </Tbody>
                                </Table>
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
                                        <Box color="white" fontWeight="bold">
                                            No loan transactions found
                                        </Box>
                                        <Box fontSize="sm" color="rgba(255, 255, 255, 0.8)">
                                            Loan transactions will appear here once members start borrowing books
                                        </Box>
                                    </VStack>
                                </Alert>
                            )
                        )}
                    </Box>
                </Container>
            </Box>
        </>
    );
};

export default ManageTransactionsPage;