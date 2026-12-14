import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import type { Session } from '../features/auth/types';

/**
 * The auth session (token + basic profile) is stored ONLY in expo-secure-store,
 * which is backed by the iOS Keychain and Android Keystore. It is never written
 * to AsyncStorage or redux-persist.
 *
 * expo-secure-store has no web implementation, so on web (used only for quick
 * previews) the session is kept in memory and is lost on reload.
 */
const SESSION_KEY = 'scoreline.session';
const memory = new Map<string, string>();
const isWeb = Platform.OS === 'web';

const setItem = (key: string, value: string) =>
  isWeb ? Promise.resolve(void memory.set(key, value)) : SecureStore.setItemAsync(key, value);
const getItem = (key: string) =>
  isWeb ? Promise.resolve(memory.get(key) ?? null) : SecureStore.getItemAsync(key);
const deleteItem = (key: string) =>
  isWeb ? Promise.resolve(void memory.delete(key)) : SecureStore.deleteItemAsync(key);

export const saveSession = (session: Session) => setItem(SESSION_KEY, JSON.stringify(session));

export const loadSession = async (): Promise<Session | null> => {
  const raw = await getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Session;
    return parsed?.token && parsed?.user ? parsed : null;
  } catch {
    return null;
  }
};

export const clearSession = () => deleteItem(SESSION_KEY);
