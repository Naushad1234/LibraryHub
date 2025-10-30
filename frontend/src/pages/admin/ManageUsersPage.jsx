// lms-mern-app/frontend/src/pages/admin/ManageUsersPage.jsx

import { useState } from 'react';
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
    Select, 
    useToast, 
    Tag,
    Container,
    VStack,
    HStack,
    Badge,
    Card,
    CardBody,
    Text,
} from '@chakra-ui/react';
import { FaUserShield, FaSync, FaUsers, FaUserTie, FaUserCheck } from 'react-icons/fa';
// AdminLayout provided by parent route
import Loader from '../../components/shared/Loader';

// We use the hooks defined in F2 for fetching and updating users
import { useGetUsersQuery, useUpdateUserRoleMutation } from '../../api/userApi'; 

const ManageUsersPage = () => {
    const toast = useToast();
    
    // Fetch users using RTK Query
    const { data: users, isLoading, error, refetch } = useGetUsersQuery();

    // RTK Mutation hook for updating roles
    const [updateUserRole, { isLoading: isUpdatingRole }] = useUpdateUserRoleMutation();
    
    // Local state to track loading status for individual user updates
    const [updatingUserId, setUpdatingUserId] = useState(null);

    const handleRoleChange = async (userId, newRole) => {
        if (!window.confirm(`Are you sure you want to change this user's role to ${newRole.toUpperCase()}?`)) {
            return;
        }

        setUpdatingUserId(userId);

        try {
            await updateUserRole({ userId, role: newRole }).unwrap();
            toast({
                title: 'Success',
                description: `User role updated to ${newRole.toUpperCase()}.`,
                status: 'success',
                duration: 3000,
                isClosable: true,
            });
            // RTK Query automatically refetches the list thanks to invalidatesTags in userApi.js
        } catch (err) {
            toast({
                title: 'Error',
                description: err?.data?.message || 'Could not update user role.',
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
        } finally {
            setUpdatingUserId(null);
        }
    };

    const getRoleColor = (role) => {
        return role === 'admin' 
            ? { bg: 'rgba(255, 0, 110, 0.1)', color: 'red.600', border: 'red' }
            : { bg: 'rgba(146, 254, 157, 0.1)', color: 'green.600', border: 'green' };
    };

    // Calculate stats
    const adminCount = users?.filter(u => u.role === 'admin').length || 0;
    const memberCount = users?.filter(u => u.role === 'member').length || 0;
    const totalCount = users?.length || 0;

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
                                            as={FaUserShield}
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
                                            User Management
                                        </Heading>
                                    </HStack>
                                    <Box color="rgba(255, 255, 255, 0.8)" fontWeight="500">
                                        Manage user roles and permissions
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
                                    Refresh List
                                </Button>
                            </HStack>

                            {/* Status Badge */}
                            <Badge
                                bgGradient="linear(135deg, #8338EC, #764ba2)"
                                color="white"
                                px={4}
                                py={2}
                                fontSize="sm"
                                fontWeight="bold"
                                borderRadius="full"
                            >
                                👥 Member Directory
                            </Badge>
                        </VStack>

                        {/* Stats Cards */}
                        <Box className="content-section">
                            <Box
                                display="grid"
                                gridTemplateColumns={{ base: '1fr', sm: 'repeat(3, 1fr)' }}
                                gap={6}
                            >
                                {/* Total Users */}
                                <Card
                                    bg="white"
                                    borderRadius="xl"
                                    boxShadow="0 8px 20px rgba(0, 0, 0, 0.2)"
                                    border="1px solid rgba(102, 126, 234, 0.1)"
                                    className="stat-card"
                                >
                                    <CardBody p={6}>
                                        <HStack spacing={4} justify="space-between">
                                            <VStack align="start" spacing={2}>
                                                <Box color="gray.600" fontSize="xs" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px">
                                                    Total Users
                                                </Box>
                                                <Heading 
                                                    as="h3"
                                                    size="xl"
                                                    bgGradient="linear(135deg, #667eea, #764ba2)"
                                                    backgroundClip="text"
                                                    style={{
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                    }}
                                                    fontWeight="extrabold"
                                                >
                                                    {totalCount}
                                                </Heading>
                                            </VStack>
                                            <Box
                                                as={FaUsers}
                                                fontSize="3xl"
                                                color="purple.400"
                                            />
                                        </HStack>
                                    </CardBody>
                                </Card>

                                {/* Admin Count */}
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
                                                <Box color="gray.600" fontSize="xs" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px">
                                                    Administrators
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
                                                    {adminCount}
                                                </Heading>
                                            </VStack>
                                            <Box
                                                as={FaUserTie}
                                                fontSize="3xl"
                                                color="red.400"
                                            />
                                        </HStack>
                                    </CardBody>
                                </Card>

                                {/* Member Count */}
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
                                                    Members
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
                                                    {memberCount}
                                                </Heading>
                                            </VStack>
                                            <Box
                                                as={FaUserCheck}
                                                fontSize="3xl"
                                                color="green.400"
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
                                    as={FaUsers}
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
                                    User Directory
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
                                    <Box fontWeight="bold">Error fetching users</Box>
                                    <Box fontSize="sm">
                                        {error?.data?.message || error.error}
                                    </Box>
                                </VStack>
                            </Alert>
                        )}

                        {/* Users Table */}
                        {users && users.length > 0 ? (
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
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">ID</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Name</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Email</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Current Role</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)" w="180px">Change Role</Th>
                                            <Th color="white" fontWeight="bold" textTransform="uppercase" letterSpacing="0.5px" borderColor="rgba(255, 255, 255, 0.1)">Actions</Th>
                                        </Tr>
                                    </Thead>
                                    <Tbody>
                                        {users.map((user) => {
                                            const roleColors = getRoleColor(user.role);
                                            return (
                                                <Tr 
                                                    key={user._id}
                                                    className="table-row-hover"
                                                    borderColor="rgba(255, 255, 255, 0.05)"
                                                >
                                                    <Td fontSize="xs" color="gray.600" fontFamily="monospace">{user._id.substring(0, 8)}...</Td>
                                                    <Td fontWeight="bold" color="gray.800">{user.name}</Td>
                                                    <Td color="gray.700" fontSize="sm">{user.email}</Td>
                                                    <Td>
                                                        <Tag 
                                                            size="md"
                                                            bg={roleColors.bg}
                                                            color={roleColors.color}
                                                            fontWeight="bold"
                                                            borderRadius="full"
                                                            px={3}
                                                            py={1}
                                                        >
                                                            {user.role.toUpperCase()}
                                                        </Tag>
                                                    </Td>
                                                    <Td>
                                                        <Select 
                                                            defaultValue={user.role === 'admin' ? 'member' : 'admin'}
                                                            onChange={(e) => handleRoleChange(user._id, e.target.value)}
                                                            isDisabled={isUpdatingRole && updatingUserId === user._id}
                                                            size="sm"
                                                            borderRadius="lg"
                                                            borderColor="purple.300"
                                                            _focus={{
                                                                borderColor: '#667eea',
                                                                boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
                                                            }}
                                                            bg="white"
                                                            fontWeight="500"
                                                        >
                                                            <option value="member">Member</option>
                                                            <option value="admin">Admin</option>
                                                        </Select>
                                                    </Td>
                                                    <Td>
                                                        <Button 
                                                            size="sm"
                                                            bgGradient="linear(135deg, #667eea, #764ba2)"
                                                            color="white"
                                                            fontWeight="bold"
                                                            onClick={() => handleRoleChange(user._id, user.role === 'admin' ? 'member' : 'admin')}
                                                            isLoading={isUpdatingRole && updatingUserId === user._id}
                                                            isDisabled={isUpdatingRole && updatingUserId !== user._id}
                                                            borderRadius="lg"
                                                            _hover={{
                                                                transform: 'translateY(-2px)',
                                                                boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)',
                                                            }}
                                                            transition="all 0.3s"
                                                        >
                                                            Update
                                                        </Button>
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
                                            No users found
                                        </Box>
                                        <Box fontSize="sm" color="rgba(255, 255, 255, 0.8)">
                                            Users will appear here once they register in the system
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

export default ManageUsersPage;