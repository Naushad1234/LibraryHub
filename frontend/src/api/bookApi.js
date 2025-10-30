// lms-mern-app/frontend/src/api/bookApi.js

import { userApi } from './userApi'; 

export const bookApi = userApi.injectEndpoints({
    endpoints: (builder) => ({
        getBooks: builder.query({
            query: () => '/books',
            providesTags: (result) => 
                result 
                    ? [...result.map(({ _id }) => ({ type: 'Book', id: _id })), 'Book']
                    : ['Book'],
        }),
        getBookDetails: builder.query({
            query: (id) => `/books/${id}`,
            providesTags: (result, error, id) => [{ type: 'Book', id }],
        }),
        createBook: builder.mutation({
            query: (data) => ({
                url: '/books',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Book'],
        }),
        updateBook: builder.mutation({
            query: (data) => ({
                url: `/books/${data._id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (result, error, { _id }) => [{ type: 'Book', id: _id }, 'Book'],
        }),
        deleteBook: builder.mutation({
            query: (id) => ({
                url: `/books/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Book'],
        }),
    }),
    overrideExisting: false, 
});

export const { 
    useGetBooksQuery, 
    useGetBookDetailsQuery,
    useCreateBookMutation,
    useUpdateBookMutation,
    useDeleteBookMutation,
} = bookApi;