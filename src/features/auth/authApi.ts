import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { config } from '../../services/config';
import type { AuthUser, LoginRequest, LoginResponse, RegisterRequest } from './types';

/** RTK Query slice for the DummyJSON auth backend. */
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: config.authBaseUrl, timeout: 15000 }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body: { ...body, expiresInMins: config.tokenLifetimeMins },
      }),
    }),
    /** DummyJSON simulates creation: it returns the new user but does not persist it. */
    register: builder.mutation<AuthUser, RegisterRequest>({
      query: (body) => ({ url: '/users/add', method: 'POST', body }),
    }),
    /** Validates a stored token and returns the current user. */
    getMe: builder.query<AuthUser, string>({
      query: (token) => ({ url: '/auth/me', headers: { Authorization: `Bearer ${token}` } }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
