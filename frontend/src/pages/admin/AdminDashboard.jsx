// lms-mern-app/frontend/src/pages/admin/AdminDashboard.jsx

import { 
    Box, 
    Heading, 
    Text, 
    SimpleGrid, 
    Flex, 
    Card, 
    CardHeader, 
    CardBody,
    VStack,
    HStack,
    Badge,
    Container,
    Progress,
} from '@chakra-ui/react';
import { FaBook, FaUsers, FaExchangeAlt, FaChartLine, FaUserCheck, FaSync, FaArrowUp, FaArrowDown } from 'react-icons/fa';

const AdminDashboard = () => {
    // Placeholder data - will be replaced with API calls later (F6, F8, F9)
    const stats = [
        { label: 'Total Books', number: 120, icon: FaBook, color: '#FF006E', bgColor: 'rgba(255, 0, 110, 0.1)', trend: 2 },
        { label: 'Registered Users', number: 45, icon: FaUsers, color: '#8338EC', bgColor: 'rgba(131, 56, 236, 0.1)', trend: 5 },
        { label: 'Active Loans', number: 15, icon: FaExchangeAlt, color: '#FFBE0B', bgColor: 'rgba(255, 190, 11, 0.1)', trend: -3 },
    ];

    const additionalStats = [
        { label: 'Active Members', number: 38, icon: FaUserCheck, trend: 8 },
        { label: 'System Health', number: '99.8%', icon: FaSync, trend: 0 },
        { label: 'Books Borrowed', number: 156, icon: FaBook, trend: 12 },
    ];

    return (
        <Box 
            minH="100vh"
            bgGradient="linear(180deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)"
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
                    50% { transform: translateY(-10px); }
                }
                .header-section {
                    animation: slideDown 0.6s ease-out;
                }
                .stats-section {
                    animation: fadeIn 0.8s ease-out;
                }
                .stat-card {
                    transition: all 0.3s ease;
                    cursor: pointer;
                }
                .stat-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                }
                .additional-stat:hover {
                    transform: translateY(-5px);
                }
                .float-icon {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>

            <Container maxW="7xl">
                {/* Header Section */}
                <Box className="header-section" mb={12}>
                    <VStack align="start" spacing={4} mb={10}>
                        <HStack spacing={4}>
                            <Box
                                as={FaChartLine}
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
                                Administrator Dashboard
                            </Heading>
                        </HStack>
                        <Text 
                            fontSize="lg" 
                            color="rgba(255, 255, 255, 0.85)"
                            fontWeight="500"
                        >
                            Manage your library inventory, user accounts, and transactions efficiently.
                        </Text>
                        <Badge
                            bgGradient="linear(135deg, #FF006E, #FB5607)"
                            color="white"
                            px={4}
                            py={2}
                            fontSize="sm"
                            fontWeight="bold"
                            borderRadius="full"
                        >
                            🎯 System Status: All Systems Operational
                        </Badge>
                    </VStack>
                </Box>

                {/* Main Statistics Grid */}
                <SimpleGrid 
                    columns={{ base: 1, md: 3 }} 
                    spacing={6}
                    className="stats-section"
                    mb={12}
                >
                    {stats.map((stat, index) => (
                        <Card 
                            key={index} 
                            bg="white"
                            borderRadius="2xl"
                            shadow="0 10px 30px rgba(0, 0, 0, 0.2)"
                            border="1px solid rgba(255, 255, 255, 0.1)"
                            className="stat-card"
                            position="relative"
                            overflow="hidden"
                            _before={{
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                height: '4px',
                                bg: stat.color,
                            }}
                        >
                            <CardHeader 
                                borderBottom="1px" 
                                borderColor="gray.100" 
                                p={6}
                                bg={stat.bgColor}
                            >
                                <Flex align="center" justify="space-between" w="full">
                                    <Box flex={1}>
                                        <Text 
                                            fontWeight="bold" 
                                            fontSize="md"
                                            color="gray.700"
                                            textTransform="uppercase"
                                            letterSpacing="0.5px"
                                            mb={2}
                                        >
                                            {stat.label}
                                        </Text>
                                        <Heading
                                            fontSize="4xl" 
                                            color={stat.color}
                                            fontWeight="extrabold"
                                            mb={3}
                                        >
                                            {stat.number}
                                        </Heading>
                                        <HStack spacing={2}>
                                            <Box
                                                as={stat.trend >= 0 ? FaArrowUp : FaArrowDown}
                                                fontSize="sm"
                                                color={stat.trend >= 0 ? 'green.500' : 'red.500'}
                                            />
                                            <Text 
                                                color="gray.600"
                                                fontWeight="500"
                                                fontSize="sm"
                                            >
                                                {Math.abs(stat.trend)}% than last month
                                            </Text>
                                        </HStack>
                                    </Box>
                                    <Box
                                        as={stat.icon}
                                        fontSize="4xl"
                                        color={stat.color}
                                        ml={4}
                                        filter="drop-shadow(0 4px 10px rgba(0, 0, 0, 0.1))"
                                    />
                                </Flex>
                            </CardHeader>
                            <CardBody p={6}>
                                <Progress 
                                    value={stat.number} 
                                    max={150}
                                    borderRadius="full"
                                    height="8px"
                                    bg={`${stat.color}20`}
                                    sx={{
                                        '& > div': {
                                            background: stat.color,
                                        }
                                    }}
                                />
                                <Text 
                                    fontSize="xs" 
                                    color="gray.600" 
                                    mt={3}
                                    fontWeight="500"
                                >
                                    {Math.round((stat.number / 150) * 100)}% of capacity
                                </Text>
                            </CardBody>
                        </Card>
                    ))}
                </SimpleGrid>

                {/* Additional Stats Grid */}
                <SimpleGrid 
                    columns={{ base: 1, sm: 2, md: 3 }}
                    spacing={6}
                    mb={12}
                    className="stats-section"
                >
                    {additionalStats.map((stat, index) => (
                        <Box
                            key={index}
                            bg="white"
                            borderRadius="xl"
                            p={6}
                            boxShadow="0 8px 20px rgba(0, 0, 0, 0.15)"
                            border="1px solid rgba(255, 255, 255, 0.1)"
                            className="additional-stat"
                            transition="all 0.3s ease"
                        >
                            <HStack spacing={4} justify="space-between" mb={4}>
                                <VStack align="start" spacing={1}>
                                    <Text 
                                        fontSize="xs"
                                        color="gray.600"
                                        fontWeight="bold"
                                        textTransform="uppercase"
                                        letterSpacing="0.5px"
                                    >
                                        {stat.label}
                                    </Text>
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
                                        {stat.number}
                                    </Heading>
                                </VStack>
                                <Box
                                    as={stat.icon}
                                    fontSize="3xl"
                                    bgGradient="linear(135deg, #00C9FF, #92FE9D)"
                                    backgroundClip="text"
                                    style={{
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                />
                            </HStack>
                            <HStack spacing={2}>
                                <Box
                                    as={stat.trend >= 0 ? FaArrowUp : FaArrowDown}
                                    fontSize="sm"
                                    color={stat.trend >= 0 ? 'green.500' : 'red.500'}
                                />
                                <Text 
                                    fontSize="sm"
                                    fontWeight="bold"
                                    color={stat.trend >= 0 ? 'green.600' : 'red.600'}
                                >
                                    {Math.abs(stat.trend)}% {stat.trend >= 0 ? 'increase' : 'decrease'}
                                </Text>
                            </HStack>
                        </Box>
                    ))}
                </SimpleGrid>

                {/* Reports & Analytics Section */}
                <Box 
                    className="stats-section"
                    bg="linear-gradient(135deg, rgba(255, 0, 110, 0.08), rgba(131, 56, 236, 0.08))"
                    p={8} 
                    borderRadius="2xl" 
                    border="2px solid rgba(102, 126, 234, 0.2)"
                    boxShadow="0 10px 30px rgba(0, 0, 0, 0.2)"
                    position="relative"
                    overflow="hidden"
                    _before={{
                        content: '""',
                        position: 'absolute',
                        top: '-50%',
                        right: '-50%',
                        width: '300px',
                        height: '300px',
                        bg: 'radial-gradient(circle, rgba(255, 0, 110, 0.1) 0%, transparent 70%)',
                        borderRadius: '50%',
                        pointerEvents: 'none',
                    }}
                >
                    <VStack align="start" spacing={6} position="relative" zIndex={2}>
                        <HStack spacing={3}>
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
                                size="lg" 
                                color="white"
                                fontWeight="bold"
                            >
                                Reports & Analytics
                            </Heading>
                        </HStack>
                        
                        <VStack align="start" spacing={4} w="full">
                            <Box w="full">
                                <Text 
                                    color="rgba(255, 255, 255, 0.9)"
                                    fontWeight="500"
                                    mb={3}
                                >
                                    Loan Trends (Coming Soon)
                                </Text>
                                <Progress 
                                    value={75} 
                                    borderRadius="full"
                                    height="6px"
                                    bg="rgba(255, 255, 255, 0.1)"
                                    sx={{
                                        '& > div': {
                                            background: 'linear-gradient(90deg, #FF006E, #FB5607)',
                                        }
                                    }}
                                />
                            </Box>

                            <Box w="full">
                                <Text 
                                    color="rgba(255, 255, 255, 0.9)"
                                    fontWeight="500"
                                    mb={3}
                                >
                                    Overdue Rate Analysis (Coming Soon)
                                </Text>
                                <Progress 
                                    value={45} 
                                    borderRadius="full"
                                    height="6px"
                                    bg="rgba(255, 255, 255, 0.1)"
                                    sx={{
                                        '& > div': {
                                            background: 'linear-gradient(90deg, #FFBE0B, #FB5607)',
                                        }
                                    }}
                                />
                            </Box>

                            <Box w="full">
                                <Text 
                                    color="rgba(255, 255, 255, 0.9)"
                                    fontWeight="500"
                                    mb={3}
                                >
                                    User Activity Patterns (Coming Soon)
                                </Text>
                                <Progress 
                                    value={88} 
                                    borderRadius="full"
                                    height="6px"
                                    bg="rgba(255, 255, 255, 0.1)"
                                    sx={{
                                        '& > div': {
                                            background: 'linear-gradient(90deg, #00C9FF, #92FE9D)',
                                        }
                                    }}
                                />
                            </Box>
                        </VStack>

                        <Text 
                            color="rgba(255, 255, 255, 0.75)"
                            fontSize="sm"
                            mt={4}
                        >
                            Detailed charts on loan trends, overdue rates, and user activity patterns will appear here once integrated with the backend API.
                        </Text>
                    </VStack>
                </Box>

                {/* Quick Actions Footer */}
                <Box
                    mt={12}
                    p={6}
                    bg="linear-gradient(135deg, rgba(0, 201, 255, 0.1), rgba(146, 254, 157, 0.1))"
                    borderRadius="xl"
                    border="1px solid rgba(0, 201, 255, 0.2)"
                    textAlign="center"
                >
                    <Text 
                        color="rgba(255, 255, 255, 0.85)"
                        fontWeight="500"
                        fontSize="sm"
                    >
                        💡 Pro Tip: Use the navigation menu to access book management, user management, and transaction reports.
                    </Text>
                </Box>
            </Container>
        </Box>
    );
};

export default AdminDashboard;