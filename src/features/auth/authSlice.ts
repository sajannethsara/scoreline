import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { isAuthError } from '../../services/errors';
import { clearSession, loadSession, saveSession } from '../../services/secureStorage';
import { authApi } from './authApi';
import type { AuthUser, Session } from './types';

export type AuthStatus = 'restoring' | 'authenticated' | 'unauthenticated';

export type AuthState = {
  status: AuthStatus;
  token: string | null;
  user: AuthUser | null;
  /** Team opened from a deep link while signed out; shown right after login. */
  pendingTeamId: string | null;
};

const initialState: AuthState = { status: 'restoring', token: null, user: null, pendingTeamId: null };

/** On launch: read the session from SecureStore and check it is still valid. */
export const restoreSession = createAsyncThunk<Session | null>(
  'auth/restoreSession',
  async (_, { dispatch }) => {
    const session = await loadSession();
    if (!session) return null;
    try {
      const user = await dispatch(
        authApi.endpoints.getMe.initiate(session.token, { subscribe: false, forceRefetch: true }),
      ).unwrap();
      return { token: session.token, user };
    } catch (error) {
      if (isAuthError(error)) {
        // Token expired or revoked – force a fresh login.
        await clearSession();
        return null;
      }
      // Offline or server hiccup: keep the user signed in with the cached profile.
      return session;
    }
  },
);

/** Persist a freshly issued session securely, then mark the user as signed in. */
export const completeLogin = createAsyncThunk<Session, Session>(
  'auth/completeLogin',
  async (session) => {
    await saveSession(session);
    return session;
  },
);

export const logout = createAsyncThunk('auth/logout', async (_, { dispatch }) => {
  await clearSession();
  dispatch(authApi.util.resetApiState());
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setPendingTeamId(state, action: PayloadAction<string | null>) {
      state.pendingTeamId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.fulfilled, (state, { payload }) => {
        state.status = payload ? 'authenticated' : 'unauthenticated';
        state.token = payload?.token ?? null;
        state.user = payload?.user ?? null;
      })
      .addCase(restoreSession.rejected, (state) => {
        state.status = 'unauthenticated';
      })
      .addCase(completeLogin.fulfilled, (state, { payload }) => {
        state.status = 'authenticated';
        state.token = payload.token;
        state.user = payload.user;
      })
      .addCase(logout.fulfilled, (state) => {
        state.status = 'unauthenticated';
        state.token = null;
        state.user = null;
        state.pendingTeamId = null;
      });
  },
});

export const { setPendingTeamId } = authSlice.actions;
export default authSlice.reducer;
