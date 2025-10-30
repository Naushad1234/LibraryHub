// lms-mern-app/frontend/src/components/admin/BookFormModal.jsx

import { useState, useEffect } from 'react';
import { 
    Modal, 
    ModalOverlay, 
    ModalContent, 
    ModalHeader, 
    ModalFooter, 
    ModalBody, 
    ModalCloseButton, 
    Button, 
    FormControl, 
    FormLabel, 
    Input, 
    Textarea, 
    VStack,
    HStack,
    useToast, 
    Select,
    Box,
    Image,
    Text,
    Divider,
    SimpleGrid
} from '@chakra-ui/react';
import { useCreateBookMutation, useUpdateBookMutation } from '../../api/bookApi';
import { FaSave, FaUpload } from 'react-icons/fa';
import { IKContext, IKUpload } from 'imagekitio-react';
import axios from 'axios';

// The default configuration details (replace with your actual ImageKit keys if not using .env)
const IMAGEKIT_CONFIG = {
    publicKey: '', // Will be dynamically loaded
    urlEndpoint: '', // Will be dynamically loaded
    authenticationEndpoint: '/api/images/auth', // B6 backend endpoint
};

const BookFormModal = ({ isOpen, onClose, bookToEdit }) => {
    const isEditMode = !!bookToEdit;
    const toast = useToast();

    // Form State
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [isbn, setIsbn] = useState('');
    const [publicationYear, setPublicationYear] = useState('');
    const [genre, setGenre] = useState('');
    const [description, setDescription] = useState('');
    const [totalQuantity, setTotalQuantity] = useState(1);
    const [coverImageUrl, setCoverImageUrl] = useState('');
    
    // ImageKit State
    const [ikConfig, setIkConfig] = useState(IMAGEKIT_CONFIG);
    const [isUploading, setIsUploading] = useState(false);
    

    // RTK Query hooks
    const [createBook, { isLoading: isCreating }] = useCreateBookMutation();
    const [updateBook, { isLoading: isUpdating }] = useUpdateBookMutation();

    // 1. Load data into form when editing
    useEffect(() => {
        if (bookToEdit) {
            setTitle(bookToEdit.title || '');
            setAuthor(bookToEdit.author || '');
            setIsbn(bookToEdit.isbn || '');
            setPublicationYear(bookToEdit.publicationYear || '');
            setGenre(bookToEdit.genre || 'Fiction');
            setDescription(bookToEdit.description || '');
            setTotalQuantity(bookToEdit.totalQuantity || 1);
            setCoverImageUrl(bookToEdit.coverImageUrl || '');
        } else {
            // Reset form for create mode
            setTitle(''); setAuthor(''); setIsbn(''); setPublicationYear('');
            setGenre('Fiction'); setDescription(''); setTotalQuantity(1); setCoverImageUrl('');
        }
    }, [bookToEdit, isOpen]);

    // 2. Fetch ImageKit authentication parameters (public config first, then optional signed auth)
    useEffect(() => {
        const fetchAuthParams = async () => {
            try {
                // 1) Fetch public client config so we always get a publicKey/urlEndpoint (no auth required)
                const cfgResp = await axios.get('/api/images/config');
                if (cfgResp?.data) {
                    setIkConfig(prev => ({ ...prev, urlEndpoint: cfgResp.data.urlEndpoint, publicKey: cfgResp.data.publicKey }));
                }

                // 2) Try to fetch signed auth parameters (requires credentials). If this fails, it's non-fatal.
                try {
                    const authResp = await axios.get(IMAGEKIT_CONFIG.authenticationEndpoint, { withCredentials: true });
                    if (authResp?.data) {
                        // ImageKit React SDK expects signed authentication parameters grouped under
                        // an `authentication` object (or an authenticator function). Provide that
                        // shape so the SDK doesn't try to call the authenticationEndpoint itself.
                        const { token, signature, expire, publicKey: pk, urlEndpoint: ue } = authResp.data;
                        setIkConfig(prev => ({
                            ...prev,
                            publicKey: pk || prev.publicKey,
                            urlEndpoint: ue || prev.urlEndpoint,
                            // group the signed params under `authentication` which the SDK looks for
                            authentication: token && signature && expire ? { token, signature, expire } : prev.authentication,
                            // remove authenticationEndpoint to avoid SDK internal calls when we already supplied signed auth
                            authenticationEndpoint: undefined,
                        }));
                    }
                } catch (authErr) {
                    // Signed auth may fail if user isn't authenticated — that's okay.
                    // Keep the publicKey/urlEndpoint so unsigned uploads (if allowed) still work.
                    console.debug('ImageKit signed auth fetch failed (may require login):', authErr?.message || authErr);
                }
            } catch (err) {
                console.error('ImageKit Error:', err);
                toast({
                    title: 'ImageKit Error',
                    description: 'Failed to load image upload credentials. Check backend log.',
                    status: 'error',
                    duration: 5000,
                    isClosable: true,
                });
            }
        };

        if (isOpen) {
            fetchAuthParams();
        }
    }, [isOpen, toast]);

    // Debug: log the effective ikConfig (only non-sensitive pieces) so dev can verify what the client is using
    useEffect(() => {
        if (ikConfig) {
            // Avoid printing any potentially sensitive signed fields; show presence instead
            console.debug('ImageKit client config:', {
                publicKey: ikConfig.publicKey,
                urlEndpoint: ikConfig.urlEndpoint,
                folder: ikConfig.folder,
                hasSignedAuth: Boolean(ikConfig.token || ikConfig.signature),
            });
        }
    }, [ikConfig]);
    
    // 3. ImageKit Handlers
    const onSuccess = (res) => {
        setIsUploading(false);
        setCoverImageUrl(res.url); // Set the URL returned by ImageKit
        toast({
            title: 'Upload Successful',
            description: 'Book cover image uploaded.',
            status: 'info',
            duration: 3000,
            isClosable: true,
        });
    };

    const onError = (err) => {
        setIsUploading(false);
        console.error('ImageKit Error:', err);
        toast({
            title: 'Upload Failed',
            description: 'Failed to upload image.',
            status: 'error',
            duration: 5000,
            isClosable: true,
        });
    };
    
    const onUploadStart = () => {
        setIsUploading(true);
    };

    

    // 4. Form Submission Handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const bookData = {
            title, author, isbn, publicationYear: Number(publicationYear), genre, description, totalQuantity: Number(totalQuantity), coverImageUrl
        };

        try {
            if (isEditMode) {
                await updateBook({ _id: bookToEdit._id, ...bookData }).unwrap();
                toast({ title: 'Success', description: 'Book updated successfully.', status: 'success' });
            } else {
                await createBook(bookData).unwrap();
                toast({ title: 'Success', description: 'New book created successfully.', status: 'success' });
            }
            onClose();
        } catch (err) {
            toast({
                title: 'Operation Failed',
                description: err?.data?.message || 'An error occurred during book save.',
                status: 'error',
            });
        }
    };

    // Genre options for the Select field
    const genres = ['Fiction', 'Non-Fiction', 'Science', 'History', 'Fantasy', 'Biography', 'Thriller', 'Technology'];

    return (
    // IKContext ensures the upload component has the necessary configuration
    <IKContext {...ikConfig}>
            <Modal isOpen={isOpen} onClose={onClose} size="lg" scrollBehavior="outside">
                <ModalOverlay backdropFilter="blur(4px)" />
                <ModalContent bg="white" borderRadius="xl" boxShadow="2xl">
                    <ModalHeader bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)" color="white" borderRadius="xl 0 0 0" py={6}>
                        <Text fontSize="xl" fontWeight="bold">
                            {isEditMode ? '✏️ Edit Book Details' : '📚 Add New Book'}
                        </Text>
                    </ModalHeader>
                    <ModalCloseButton color="white" />
                    
                    <form onSubmit={handleSubmit}>
                        <ModalBody py={6} px={6}>
                            <VStack spacing={6} align="stretch">
                                
                                {/* Image Upload & Preview Section */}
                                <Box bg="gray.50" p={6} borderRadius="lg" border="2px dashed" borderColor="gray.300">
                                    <VStack spacing={4} align="center">
                                        <Text fontWeight="bold" fontSize="lg" color="gray.700">Book Cover</Text>
                                        <Image 
                                            src={coverImageUrl || 'https://via.placeholder.com/150x200?text=No+Cover'} 
                                            alt="Book Cover Preview" 
                                            boxSize="160px" 
                                            objectFit="cover"
                                            shadow="md"
                                            borderRadius="lg"
                                            border="2px solid"
                                            borderColor="gray.200"
                                        />
                                        <HStack w="full" spacing={3}>
                                            <Box flex={1}>
                                                {ikConfig?.publicKey ? (
                                                    <IKUpload 
                                                        fileName={`book_cover_${Date.now()}.jpg`}
                                                        tags={['book-cover']}
                                                        onSuccess={onSuccess}
                                                        onError={onError}
                                                        onUploadStart={onUploadStart}
                                                        useUniqueFileName={true}
                                                        folder="/lms-book-covers"
                                                        customContainer={({ file, upload }) => (
                                                            <Button 
                                                                onClick={upload} 
                                                                isLoading={isUploading} 
                                                                loadingText="Uploading"
                                                                leftIcon={<FaUpload />}
                                                                colorScheme="blue"
                                                                variant="solid"
                                                                size="md"
                                                                w="full"
                                                            >
                                                                {coverImageUrl ? 'Change Cover' : 'Upload Cover'}
                                                            </Button>
                                                        )}
                                                    />
                                                ) : (
                                                    <Button isDisabled leftIcon={<FaUpload />} colorScheme="blue" variant="solid" size="md" w="full">
                                                        {isUploading ? 'Preparing...' : 'Upload (loading...)'}
                                                    </Button>
                                                )}
                                            </Box>
                                            {/* server upload removed per user request */}
                                        </HStack>
                                        <Text fontSize="sm" color="gray.600" textAlign="center">
                                            Or paste a cover image URL below
                                        </Text>
                                        <FormControl id="coverUrl">
                                            <Input 
                                                placeholder="https://example.com/image.jpg" 
                                                value={coverImageUrl} 
                                                onChange={(e) => setCoverImageUrl(e.target.value)}
                                                size="sm"
                                                _placeholder={{ color: 'gray.400' }}
                                            />
                                        </FormControl>
                                    </VStack>
                                </Box>

                                <Divider />

                                {/* Form Fields Grid */}
                                <VStack spacing={4} align="stretch">
                                    <FormControl id="title" isRequired>
                                        <FormLabel fontWeight="600" color="gray.700">Title</FormLabel>
                                        <Input 
                                            value={title} 
                                            onChange={(e) => setTitle(e.target.value)}
                                            placeholder="Enter book title"
                                            size="md"
                                            borderColor="gray.300"
                                            _focus={{ borderColor: 'blue.500', boxShadow: '0 0 0 1px #3182ce' }}
                                        />
                                    </FormControl>

                                    <FormControl id="author" isRequired>
                                        <FormLabel fontWeight="600" color="gray.700">Author</FormLabel>
                                        <Input 
                                            value={author} 
                                            onChange={(e) => setAuthor(e.target.value)}
                                            placeholder="Enter author name"
                                            size="md"
                                            borderColor="gray.300"
                                            _focus={{ borderColor: 'blue.500', boxShadow: '0 0 0 1px #3182ce' }}
                                        />
                                    </FormControl>

                                    <FormControl id="isbn" isRequired>
                                        <FormLabel fontWeight="600" color="gray.700">ISBN</FormLabel>
                                        <Input 
                                            value={isbn} 
                                            onChange={(e) => setIsbn(e.target.value)}
                                            placeholder="Enter ISBN number"
                                            size="md"
                                            borderColor="gray.300"
                                            _focus={{ borderColor: 'blue.500', boxShadow: '0 0 0 1px #3182ce' }}
                                        />
                                    </FormControl>

                                    <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
                                        <FormControl id="year" isRequired>
                                            <FormLabel fontWeight="600" color="gray.700">Publication Year</FormLabel>
                                            <Input 
                                                type="number" 
                                                value={publicationYear} 
                                                onChange={(e) => setPublicationYear(e.target.value)}
                                                placeholder="YYYY"
                                                size="md"
                                                borderColor="gray.300"
                                                _focus={{ borderColor: 'blue.500', boxShadow: '0 0 0 1px #3182ce' }}
                                            />
                                        </FormControl>

                                        <FormControl id="quantity" isRequired>
                                            <FormLabel fontWeight="600" color="gray.700">Total Quantity</FormLabel>
                                            <Input 
                                                type="number" 
                                                value={totalQuantity} 
                                                onChange={(e) => setTotalQuantity(e.target.value)} 
                                                min={1}
                                                placeholder="1"
                                                size="md"
                                                borderColor="gray.300"
                                                _focus={{ borderColor: 'blue.500', boxShadow: '0 0 0 1px #3182ce' }}
                                            />
                                        </FormControl>
                                    </SimpleGrid>

                                    <FormControl id="genre" isRequired>
                                        <FormLabel fontWeight="600" color="gray.700">Genre</FormLabel>
                                        <Select 
                                            value={genre} 
                                            onChange={(e) => setGenre(e.target.value)}
                                            size="md"
                                            borderColor="gray.300"
                                            _focus={{ borderColor: 'blue.500', boxShadow: '0 0 0 1px #3182ce' }}
                                        >
                                            {genres.map(g => <option key={g} value={g}>{g}</option>)}
                                        </Select>
                                    </FormControl>
                                </VStack>

                                <Divider />

                                {/* Description Section */}
                                <FormControl id="description">
                                    <FormLabel fontWeight="600" color="gray.700">Description</FormLabel>
                                    <Textarea 
                                        value={description} 
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="Enter book description"
                                        size="md"
                                        minH="100px"
                                        borderColor="gray.300"
                                        _focus={{ borderColor: 'blue.500', boxShadow: '0 0 0 1px #3182ce' }}
                                        resize="vertical"
                                    />
                                </FormControl>

                                {/* Spacer to ensure buttons are always accessible */}
                                <Box h="20px" />
                            </VStack>
                        </ModalBody>

                        <ModalFooter bg="gray.50" py={4} px={6} borderTop="1px solid" borderColor="gray.200" borderRadius="0 0 xl xl" sticky="bottom">
                            <HStack spacing={3} w="full" justifyContent="flex-end">
                                <Button 
                                    variant="outline" 
                                    colorScheme="gray"
                                    onClick={onClose}
                                    size="md"
                                    fontWeight="600"
                                >
                                    Cancel
                                </Button>
                                <Button 
                                    colorScheme="purple" 
                                    type="submit" 
                                    isLoading={isCreating || isUpdating} 
                                    leftIcon={<FaSave />}
                                    size="md"
                                    fontWeight="600"
                                    bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                                    _hover={{
                                        bg: "linear-gradient(135deg, #5568d3 0%, #6b4399 100%)",
                                    }}
                                >
                                    {isEditMode ? 'Update Book' : 'Create Book'}
                                </Button>
                            </HStack>
                        </ModalFooter>
                    </form>
                </ModalContent>
            </Modal>
    </IKContext>
    );
};

export default BookFormModal;