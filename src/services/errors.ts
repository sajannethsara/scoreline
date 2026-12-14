import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';

const isFetchError = (e: unknown): e is FetchBaseQueryError =>
  typeof e === 'object' && e !== null && 'status' in e;

/** Turns RTK Query / thrown errors into a short human readable message. */
export const getErrorMessage = (error: unknown, fallback = 'Something went wrong.'): string => {
  if (!error) return fallback;
  if (isFetchError(error)) {
    if (error.status === 'FETCH_ERROR') return 'No connection. Check your internet and try again.';
    if (error.status === 'TIMEOUT_ERROR') return 'The request timed out. Please try again.';
    const data = error.data as { message?: string } | undefined;
    if (data?.message) return data.message;
    return typeof error.status === 'number' ? `Request failed (${error.status}).` : fallback;
  }
  const serialized = error as SerializedError;
  return serialized.message ?? fallback;
};

/** True when the server rejected our credentials/token (vs. a network problem). */
export const isAuthError = (error: unknown) =>
  isFetchError(error) && (error.status === 401 || error.status === 403);
