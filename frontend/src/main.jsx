// lms-mern-app/frontend/src/main.jsx (COMPLETE CODE)

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; 

// Redux Toolkit
import { Provider } from 'react-redux';
import store from './store.js';

// Chakra UI
import { ChakraProvider } from '@chakra-ui/react';

// React Router
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <Provider store={store}>
            <ChakraProvider>
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </ChakraProvider>
        </Provider>
    </React.StrictMode>,
);