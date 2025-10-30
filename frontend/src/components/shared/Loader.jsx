// lms-mern-app/frontend/src/components/shared/Loader.jsx

import { Spinner, Flex } from '@chakra-ui/react';

const Loader = () => {
    return (
        <Flex justify="center" align="center" height="20vh" width="100%">
            <Spinner
                thickness="4px"
                speed="0.65s"
                emptyColor="gray.200"
                color="yellow.500"
                size="xl"
            />
        </Flex>
    );
};

export default Loader;