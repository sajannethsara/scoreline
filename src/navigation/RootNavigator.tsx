import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo } from 'react';

import { store } from '../app/store';
import { useAppDispatch, useAppSelector } from '../app/store/hooks';
import { LoadingState } from '../components';
import { restoreSession, setPendingTeamId } from '../features/auth/authSlice';
import { useAppTheme } from '../theme';
import { AppNavigator } from './AppNavigator';
import { AuthNavigator } from './AuthNavigator';
import { buildLinking } from './linking';
import { toNavigationTheme } from './navigationTheme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const theme = useAppTheme();
  const dispatch = useAppDispatch();
  const status = useAppSelector((s) => s.auth.status);

  // Built once; reads auth state lazily so links are routed using the latest status.
  const linking = useMemo(
    () =>
      buildLinking({
        isAuthenticated: () => store.getState().auth.status === 'authenticated',
        deferTeamLink: (teamId) => dispatch(setPendingTeamId(teamId)),
      }),
    [dispatch],
  );

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  // Wait for the SecureStore check so we never flash the login screen for a signed-in user,
  // and so the initial deep link is routed with a known auth status (cold start).
  if (status === 'restoring') return <LoadingState message="Restoring your session…" />;

  return (
    <NavigationContainer
      theme={toNavigationTheme(theme)}
      linking={linking}
      fallback={<LoadingState message="Opening link…" />}
    >
      <StatusBar style={theme.dark ? 'light' : 'dark'} />
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        {status === 'authenticated' ? (
          <Stack.Screen name="App" component={AppNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
