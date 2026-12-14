import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';

import { authApi } from '../../features/auth/authApi';
import authReducer from '../../features/auth/authSlice';
import favouritesReducer from '../../features/favourites/favouritesSlice';
import { sportsApi } from '../../services/api/sportsApi';
import themeReducer from '../../theme/themeSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  theme: themeReducer,
  [authApi.reducerPath]: authApi.reducer,
  [sportsApi.reducerPath]: sportsApi.reducer,
});

/**
 * Only non-sensitive UI state is persisted to AsyncStorage.
 * The auth token is NEVER persisted here: it lives in expo-secure-store.
 */
const persistConfig = {
  key: 'scoreline-root',
  version: 1,
  storage: AsyncStorage,
  whitelist: ['favourites', 'theme'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(authApi.middleware).concat(sportsApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
