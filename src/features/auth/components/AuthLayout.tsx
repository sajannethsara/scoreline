import { Feather } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';

type Props = { title: string; subtitle: string; children: ReactNode; showBrand?: boolean };

/** Centered, keyboard-aware, max-width card used by the auth screens. */
export const AuthLayout = ({ title, subtitle, children, showBrand = true }: Props) => {
  const { colors, spacing, radius } = useAppTheme();
  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={[styles.scroll, { padding: spacing.xl }]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.inner}>
            {showBrand ? (
              <View style={[styles.brand, { marginBottom: spacing.xl }]}>
                <View
                  style={[styles.logo, { backgroundColor: colors.primary, borderRadius: radius.lg }]}
                  accessibilityElementsHidden
                >
                  <Feather name="activity" size={30} color={colors.primaryText} />
                </View>
                <AppText variant="display" style={{ marginTop: spacing.md }}>
                  Scoreline
                </AppText>
                <AppText muted>Teams, leagues and players in your pocket</AppText>
              </View>
            ) : null}
            <View
              style={[
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderRadius: radius.lg,
                  padding: spacing.xl,
                },
              ]}
            >
              <AppText variant="title">{title}</AppText>
              <AppText muted style={{ marginBottom: spacing.lg, marginTop: spacing.xs }}>
                {subtitle}
              </AppText>
              {children}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
  inner: { width: '100%', maxWidth: 460 },
  brand: { alignItems: 'center' },
  logo: { width: 64, height: 64, alignItems: 'center', justifyContent: 'center' },
  card: { borderWidth: StyleSheet.hairlineWidth },
});
