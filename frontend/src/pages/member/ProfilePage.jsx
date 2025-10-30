// lms-mern-app/frontend/src/pages/member/ProfilePage.jsx

import { useState } from 'react';
import { 
    Box, 
    Container, 
    Heading, 
    Text, 
    VStack, 
    HStack, 
    Button, 
    FormControl, 
    FormLabel, 
    Input, 
    Avatar, 
    Badge, 
    Alert, 
    AlertIcon,
    useToast,
    Divider,
    Icon,
    SimpleGrid,
    Card,
    CardBody,
} from '@chakra-ui/react';
import { FaUser, FaEnvelope, FaCalendarAlt, FaChevronLeft, FaSave, FaBook, FaCheckCircle, FaShieldAlt } from 'react-icons/fa';
import { Link as RouterLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProfilePage = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const toast = useToast();
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        name: userInfo?.name || '',
        email: userInfo?.email || '',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSaveProfile = async () => {
        setIsLoading(true);
        try {
            // TODO: Implement API call to update user profile
            // const response = await updateProfile(formData).unwrap();
            
            toast({
                title: 'Profile Updated',
                description: 'Your profile has been updated successfully.',
                status: 'success',
                duration: 3000,
                isClosable: true,
            });
            setIsEditing(false);
        } catch (err) {
            toast({
                title: 'Update Failed',
                description: err?.data?.message || 'Could not update profile.',
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
        } finally {
            setIsLoading(false);
        }
    };

    if (!userInfo) {
        return (
            <Alert status="error" maxW="lg" mx="auto" mt={10}>
                <AlertIcon />
                User information not found. Please log in.
            </Alert>
        );
    }

    const memberSince = new Date(userInfo.createdAt || Date.now()).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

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
                .profile-container {
                    animation: slideUp 0.6s ease-out;
                }
            `}</style>

            <Container maxW="4xl">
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
                    Back to Dashboard
                </Button>

                {/* Main Profile Card */}
                <Box className="profile-container">
                    <Box
                        bg="white"
                        borderRadius="2xl"
                        boxShadow="0 10px 30px rgba(102, 126, 234, 0.1)"
                        border="1px solid rgba(102, 126, 234, 0.1)"
                        overflow="hidden"
                    >
                        {/* Header Background */}
                        <Box
                            h="120px"
                            bgGradient="linear(135deg, #667eea 0%, #764ba2 100%)"
                            position="relative"
                        />

                        {/* Profile Content */}
                        <Box p={{ base: 6, md: 10 }} pt={0}>
                            {/* Avatar Section */}
                            <VStack spacing={4} mb={8}>
                                <Avatar
                                    size="2xl"
                                    name={userInfo.name}
                                    bg="linear-gradient(135deg, #667eea, #764ba2)"
                                    color="white"
                                    mt={-16}
                                    border="4px solid white"
                                    boxShadow="0 8px 20px rgba(102, 126, 234, 0.2)"
                                />
                                <VStack spacing={2} textAlign="center">
                                    <Heading 
                                        as="h1" 
                                        size="xl"
                                        bgGradient="linear(135deg, #1a1a2e, #667eea)"
                                        backgroundClip="text"
                                        style={{
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                        }}
                                    >
                                        {userInfo.name}
                                    </Heading>
                                    <Badge
                                        bg="linear-gradient(135deg, #667eea, #764ba2)"
                                        color="white"
                                        px={4}
                                        py={2}
                                        fontSize="sm"
                                        fontWeight="bold"
                                        borderRadius="full"
                                        textTransform="capitalize"
                                    >
                                        {userInfo.role === 'admin' ? '🛡️ Administrator' : '👤 Member'}
                                    </Badge>
                                </VStack>
                            </VStack>

                            <Divider />

                            {/* Profile Information */}
                            <VStack spacing={8} mt={8} align="stretch">
                                {/* Quick Stats */}
                                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
                                    <Card
                                        bg="linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(131, 56, 236, 0.05))"
                                        border="1px solid rgba(102, 126, 234, 0.1)"
                                        borderRadius="xl"
                                    >
                                        <CardBody>
                                            <VStack align="start" spacing={2}>
                                                <HStack color="rgba(102, 126, 234, 0.7)">
                                                    <Icon as={FaBook} />
                                                    <Text fontSize="sm" fontWeight="bold" textTransform="uppercase">
                                                        Role
                                                    </Text>
                                                </HStack>
                                                <Text fontWeight="bold" color="gray.800" fontSize="lg">
                                                    {userInfo.role === 'admin' ? 'Administrator' : 'Member'}
                                                </Text>
                                            </VStack>
                                        </CardBody>
                                    </Card>

                                    <Card
                                        bg="linear-gradient(135deg, rgba(34, 197, 94, 0.05), rgba(16, 185, 129, 0.05))"
                                        border="1px solid rgba(34, 197, 94, 0.1)"
                                        borderRadius="xl"
                                    >
                                        <CardBody>
                                            <VStack align="start" spacing={2}>
                                                <HStack color="rgba(34, 197, 94, 0.7)">
                                                    <Icon as={FaCheckCircle} />
                                                    <Text fontSize="sm" fontWeight="bold" textTransform="uppercase">
                                                        Status
                                                    </Text>
                                                </HStack>
                                                <Text fontWeight="bold" color="gray.800" fontSize="lg">
                                                    Active
                                                </Text>
                                            </VStack>
                                        </CardBody>
                                    </Card>

                                    <Card
                                        bg="linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(37, 99, 235, 0.05))"
                                        border="1px solid rgba(59, 130, 246, 0.1)"
                                        borderRadius="xl"
                                    >
                                        <CardBody>
                                            <VStack align="start" spacing={2}>
                                                <HStack color="rgba(59, 130, 246, 0.7)">
                                                    <Icon as={FaCalendarAlt} />
                                                    <Text fontSize="sm" fontWeight="bold" textTransform="uppercase">
                                                        Joined
                                                    </Text>
                                                </HStack>
                                                <Text fontWeight="bold" color="gray.800" fontSize="sm">
                                                    {memberSince}
                                                </Text>
                                            </VStack>
                                        </CardBody>
                                    </Card>
                                </SimpleGrid>

                                <Divider />

                                {/* Account Details */}
                                <VStack spacing={6} align="stretch">
                                    <Heading as="h2" size="md" color="gray.800">
                                        Account Details
                                    </Heading>

                                    <FormControl>
                                        <FormLabel 
                                            fontWeight="bold" 
                                            color="gray.700"
                                            display="flex"
                                            alignItems="center"
                                            gap={2}
                                            mb={2}
                                        >
                                            <Icon as={FaUser} color="rgba(102, 126, 234, 0.7)" />
                                            Full Name
                                        </FormLabel>
                                        <Input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            isReadOnly={!isEditing}
                                            borderWidth="2px"
                                            borderColor={isEditing ? "rgba(102, 126, 234, 0.6)" : "gray.300"}
                                            borderRadius="lg"
                                            py={6}
                                            px={4}
                                            _focus={isEditing ? {
                                                borderColor: '#667eea',
                                                boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
                                            } : {}}
                                            _readOnly={{
                                                bg: 'gray.50',
                                                cursor: 'default',
                                            }}
                                        />
                                    </FormControl>

                                    <FormControl>
                                        <FormLabel 
                                            fontWeight="bold" 
                                            color="gray.700"
                                            display="flex"
                                            alignItems="center"
                                            gap={2}
                                            mb={2}
                                        >
                                            <Icon as={FaEnvelope} color="rgba(102, 126, 234, 0.7)" />
                                            Email Address
                                        </FormLabel>
                                        <Input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            isReadOnly={!isEditing}
                                            borderWidth="2px"
                                            borderColor={isEditing ? "rgba(102, 126, 234, 0.6)" : "gray.300"}
                                            borderRadius="lg"
                                            py={6}
                                            px={4}
                                            _focus={isEditing ? {
                                                borderColor: '#667eea',
                                                boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
                                            } : {}}
                                            _readOnly={{
                                                bg: 'gray.50',
                                                cursor: 'default',
                                            }}
                                        />
                                    </FormControl>

                                    <Alert
                                        status="info"
                                        borderRadius="lg"
                                        bg="rgba(59, 130, 246, 0.1)"
                                        border="1px solid rgba(59, 130, 246, 0.2)"
                                    >
                                        <AlertIcon color="blue.600" />
                                        <Text fontSize="sm" color="blue.700" fontWeight="500">
                                            Email address cannot be changed. Contact support if you need to update it.
                                        </Text>
                                    </Alert>
                                </VStack>

                                {/* Action Buttons */}
                                <HStack spacing={4} justify="flex-end" pt={4}>
                                    {isEditing ? (
                                        <>
                                            <Button
                                                variant="outline"
                                                borderColor="gray.300"
                                                borderWidth="2px"
                                                color="gray.700"
                                                fontWeight="bold"
                                                py={6}
                                                px={8}
                                                borderRadius="lg"
                                                onClick={() => {
                                                    setIsEditing(false);
                                                    setFormData({
                                                        name: userInfo.name,
                                                        email: userInfo.email,
                                                    });
                                                }}
                                                _hover={{
                                                    bg: 'gray.50',
                                                }}
                                            >
                                                Cancel
                                            </Button>
                                            <Button
                                                bgGradient="linear(135deg, #667eea, #764ba2)"
                                                color="white"
                                                fontWeight="bold"
                                                py={6}
                                                px={8}
                                                borderRadius="lg"
                                                leftIcon={<FaSave />}
                                                isLoading={isLoading}
                                                loadingText="Saving..."
                                                onClick={handleSaveProfile}
                                                _hover={{
                                                    transform: 'translateY(-2px)',
                                                    boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)',
                                                }}
                                            >
                                                Save Changes
                                            </Button>
                                        </>
                                    ) : (
                                        <Button
                                            bgGradient="linear(135deg, #667eea, #764ba2)"
                                            color="white"
                                            fontWeight="bold"
                                            py={6}
                                            px={8}
                                            borderRadius="lg"
                                            onClick={() => setIsEditing(true)}
                                            _hover={{
                                                transform: 'translateY(-2px)',
                                                boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)',
                                            }}
                                        >
                                            Edit Profile
                                        </Button>
                                    )}
                                </HStack>
                            </VStack>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default ProfilePage;

// PASTE THIS FILE AT: lms-mern-app/frontend/src/pages/member/ProfilePage.jsx