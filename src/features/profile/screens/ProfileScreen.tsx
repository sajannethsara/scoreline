import { Image } from 'expo-image';
import { ScrollView, StyleSheet, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/store/hooks';
import { AppText, Button } from '../../../components';
import { logout } from '../../auth/authSlice';
import { ThemeModeSelector } from '../components/ThemeModeSelector';
import { useAppTheme } from '../../../theme';

export const ProfileScreen = () => {
  const { colors, spacing, radius } = useAppTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { padding: spacing.xl }]}
    >
      <View style={styles.inner}>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.xl, borderColor: colors.border },
          ]}
        >
          {user?.image ? (
            <Image
              source={{ uri: user.image }}
              style={[styles.avatar, { backgroundColor: colors.surfaceAlt }]}
              accessibilityLabel={`${user.firstName}'s avatar`}
            />
          ) : null}
          <AppText variant="title" style={{ marginTop: spacing.md }}>
            {user ? `${user.firstName} ${user.lastName}` : 'Guest'}
          </AppText>
          <AppText muted>@{user?.username}</AppText>
          <AppText muted variant="caption">
            {user?.email}
          </AppText>
        </View>

        <AppText variant="subtitle" style={{ marginTop: spacing.xl, marginBottom: spacing.sm }}>
          Appearance
        </AppText>
        <ThemeModeSelector />
        <AppText variant="caption" muted style={{ marginTop: spacing.xs }}>
          Your choice is saved on this device and kept after restarting the app.
        </AppText>

        <Button
          testID="logout-button"
          title="Log out"
          icon="log-out"
          variant="secondary"
          onPress={() => dispatch(logout())}
          style={{ marginTop: spacing.xl }}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: { alignItems: 'center' },
  inner: { width: '100%', maxWidth: 560 },
  card: { alignItems: 'center', borderWidth: StyleSheet.hairlineWidth },
  avatar: { width: 96, height: 96, borderRadius: 48 },
});
