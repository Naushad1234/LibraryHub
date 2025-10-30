// lms-mern-app/frontend/src/api/userApi.js

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
    baseUrl: '/api',
    // Include credentials so cookies set by the backend (JWT cookie) are sent/accepted
    credentials: 'include',
    prepareHeaders: (headers, { getState }) => {
        const token = getState().auth.userInfo?.token;
        if (token) {
            headers.set('authorization', `Bearer ${token}`);
        }
        return headers;
    },
});

export const userApi = createApi({
    reducerPath: 'userApi',
    baseQuery,
    tagTypes: ['User', 'Book', 'Transaction'], 
    endpoints: (builder) => ({
        // F3: POST /api/auth/login
        login: builder.mutation({
            query: (data) => ({
                url: '/auth/login',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['User'],
        }),
        // F3: POST /api/auth/register
        register: builder.mutation({
            query: (data) => ({
                url: '/auth/register',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['User'],
        }),
        // F3: POST /api/auth/logout
        logout: builder.mutation({
            query: () => ({
                url: '/auth/logout',
                method: 'POST',
            }),
        }),
        // F8: GET /api/auth/users (Admin Only)
        getUsers: builder.query({
            query: () => '/auth/users',
            providesTags: (result) => 
                result 
                    ? [...result.map(({ _id }) => ({ type: 'User', id: _id })), 'User']
                    : ['User'],
        }),
        // F8: PUT /api/auth/users/:id/role
        updateUserRole: builder.mutation({
            query: ({ userId, role }) => ({
                url: `/auth/users/${userId}/role`,
                method: 'PUT',
                body: { role },
            }),
            invalidatesTags: (result, error, { userId }) => [{ type: 'User', id: userId }, 'User'],
        }),
    }),
});

export const { 
    useLoginMutation, 
    useLogoutMutation, 
    useRegisterMutation,
    useGetUsersQuery,
    useUpdateUserRoleMutation,
} = userApi;