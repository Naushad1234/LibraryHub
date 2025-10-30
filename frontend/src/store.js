// lms-mern-app/frontend/src/store.js (FINAL FIX)

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';

// API Imports
import { userApi } from './api/userApi'; 
import { bookApi } from './api/bookApi'; 
import { transactionApi } from './api/transactionApi'; 

const store = configureStore({
    reducer: {
        auth: authReducer,
        // Register only the base API reducer (userApi). The other APIs inject endpoints into this base service.
        [userApi.reducerPath]: userApi.reducer,
    },
    // LIST ONLY THE BASE MIDDLEWARE
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({
            serializableCheck: false,
        })
        // Only include the middleware from the BASE service (userApi), 
        // as the injected services (bookApi, transactionApi) already share this middleware.
        .concat(userApi.middleware), 
});

export default store;