import { Feather } from '@expo/vector-icons';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useAppTheme } from '../theme';
import { AppText } from './AppText';
import { Button } from './Button';

export const LoadingState = ({ message = 'Loading…' }: { message?: string }) => {
  const { colors, spacing } = useAppTheme();
  return (
    <View style={[styles.center, { padding: spacing.xl }]} accessibilityRole="progressbar">
      <ActivityIndicator size="large" color={colors.primary} />
      <AppText muted style={{ marginTop: spacing.md }}>
        {message}
      </AppText>
    </View>
  );
};

type ErrorProps = { message?: string; onRetry?: () => void };

export const ErrorState = ({ message = 'Something went wrong.', onRetry }: ErrorProps) => {
  const { colors, spacing } = useAppTheme();
  return (
    <View style={[styles.center, { padding: spacing.xl }]}>
      <Feather name="wifi-off" size={40} color={colors.danger} />
      <AppText variant="subtitle" style={{ marginTop: spacing.md, textAlign: 'center' }}>
        Couldn&apos;t load data
      </AppText>
      <AppText muted style={{ marginTop: spacing.xs, textAlign: 'center' }}>
        {message}
      </AppText>
      {onRetry ? (
        <Button title="Try again" icon="refresh-cw" onPress={onRetry} style={{ marginTop: spacing.lg }} />
      ) : null}
    </View>
  );
};

type EmptyProps = { icon?: keyof typeof Feather.glyphMap; title: string; message?: string };

export const EmptyState = ({ icon = 'inbox', title, message }: EmptyProps) => {
  const { colors, spacing } = useAppTheme();
  return (
    <View style={[styles.center, { padding: spacing.xl }]}>
      <Feather name={icon} size={40} color={colors.textMuted} />
      <AppText variant="subtitle" style={{ marginTop: spacing.md, textAlign: 'center' }}>
        {title}
      </AppText>
      {message ? (
        <AppText muted style={{ marginTop: spacing.xs, textAlign: 'center' }}>
          {message}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
