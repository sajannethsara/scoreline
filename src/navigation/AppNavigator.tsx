import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { TeamDetailsScreen } from '../features/teams/screens/TeamDetailsScreen';
import { MainTabs } from './MainTabs';
import type { AppStackParamList } from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();

export const AppNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
    <Stack.Screen name="TeamDetails" component={TeamDetailsScreen} options={{ title: 'Team' }} />
  </Stack.Navigator>
);
