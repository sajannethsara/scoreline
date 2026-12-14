import { Feather } from '@expo/vector-icons';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { useAppSelector } from '../app/store/hooks';
import { AppText } from '../components';
import { selectFavouriteCount } from '../features/favourites/favouritesSlice';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { ThemeToggleButton } from '../features/profile/components/ThemeToggleButton';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { HomeScreen } from '../features/teams/screens/HomeScreen';
import { useAppTheme } from '../theme';
import type { MainTabParamList } from './types';
import { usePendingDeepLink } from './usePendingDeepLink';

const Tab = createBottomTabNavigator<MainTabParamList>();

const ICONS: Record<keyof MainTabParamList, keyof typeof Feather.glyphMap> = {
  Home: 'compass',
  Favourites: 'heart',
  Profile: 'user',
};

export const MainTabs = () => {
  const { colors, spacing } = useAppTheme();
  const firstName = useAppSelector((s) => s.auth.user?.firstName);
  const favouriteCount = useAppSelector(selectFavouriteCount);
  usePendingDeepLink();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        headerRight: () => (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: spacing.sm }}>
            {firstName ? (
              <AppText variant="label" muted accessibilityLabel={`Signed in as ${firstName}`}>
                Hi, {firstName}
              </AppText>
            ) : null}
            <ThemeToggleButton />
          </View>
        ),
        tabBarIcon: ({ color, size }) => <Feather name={ICONS[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Discover' }} />
      <Tab.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{ tabBarBadge: favouriteCount > 0 ? favouriteCount : undefined }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};
