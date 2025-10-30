// lms-mern-app/frontend/src/api/transactionApi.js

import { userApi } from './userApi'; 

const TRANSACTION_TAG = 'Transaction';

export const transactionApi = userApi.injectEndpoints({
    endpoints: (builder) => ({
        getUserLoans: builder.query({
            // Backend route is /api/transactions/myhistory
            query: () => '/transactions/myhistory',
            providesTags: (result) => 
                result 
                    ? [...result.map(({ _id }) => ({ type: TRANSACTION_TAG, id: _id })), TRANSACTION_TAG]
                    : [TRANSACTION_TAG],
        }),
        getAllTransactions: builder.query({
            query: () => '/transactions',
            providesTags: (result) => 
                result 
                    ? [...result.map(({ _id }) => ({ type: TRANSACTION_TAG, id: _id })), TRANSACTION_TAG]
                    : [TRANSACTION_TAG],
        }),
        borrowBook: builder.mutation({
            query: (data) => ({
                url: '/transactions/borrow',
                method: 'POST',
                body: data, 
            }),
            invalidatesTags: ['Book', TRANSACTION_TAG], 
        }),
        returnBook: builder.mutation({
            // Backend expects POST /api/transactions/return with { transactionId }
            query: (transactionId) => ({
                url: `/transactions/return`,
                method: 'POST',
                body: { transactionId },
            }),
            invalidatesTags: ['Book', TRANSACTION_TAG], 
        }),
        markOverdue: builder.mutation({
            query: (transactionId) => ({
                url: `/transactions/${transactionId}/overdue`,
                method: 'PUT',
            }),
            invalidatesTags: (result, error, id) => [{ type: TRANSACTION_TAG, id }],
        }),
    }),
    overrideExisting: false, 
});

export const { 
    useGetUserLoansQuery, 
    useGetAllTransactionsQuery,
    useBorrowBookMutation,
    useReturnBookMutation,
    useMarkOverdueMutation,
} = transactionApi;