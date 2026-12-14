import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { Team } from '../types';

type Props = {
  team: Pick<Team, 'id' | 'name' | 'league' | 'country' | 'badge' | 'description' | 'sport'>;
  onPress: () => void;
  /** Optional trailing action (e.g. favourite toggle). */
  action?: ReactNode;
};

export const TeamCard = ({ team, onPress, action }: Props) => {
  const { colors, spacing, radius } = useAppTheme();
  return (
    <Pressable
      testID={`team-card-${team.id}`}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${team.name}, ${team.league}`}
      accessibilityHint="Opens team details"
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: radius.lg,
          padding: spacing.md,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <View style={[styles.badgeWrap, { backgroundColor: colors.surfaceAlt, borderRadius: radius.md }]}>
        {team.badge ? (
          <Image source={{ uri: `${team.badge}/small` }} style={styles.badge} contentFit="contain" transition={200} />
        ) : (
          <Feather name="shield" size={32} color={colors.textMuted} />
        )}
      </View>
      <View style={[styles.body, { marginLeft: spacing.md }]}>
        <AppText variant="subtitle" numberOfLines={1}>
          {team.name}
        </AppText>
        <View style={[styles.meta, { marginTop: spacing.xxs }]}>
          <Feather name="award" size={13} color={colors.primary} />
          <AppText variant="caption" color={colors.primary} numberOfLines={1} style={{ marginLeft: spacing.xs, flexShrink: 1 }}>
            {team.league}
            {team.country ? ` · ${team.country}` : ''}
          </AppText>
        </View>
        <AppText variant="caption" muted numberOfLines={2} style={{ marginTop: spacing.xs }}>
          {team.description}
        </AppText>
      </View>
      {action ?? <Feather name="chevron-right" size={20} color={colors.textMuted} />}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', borderWidth: StyleSheet.hairlineWidth, flex: 1 },
  badgeWrap: { width: 72, height: 72, alignItems: 'center', justifyContent: 'center' },
  badge: { width: 58, height: 58 },
  body: { flex: 1, marginRight: 4 },
  meta: { flexDirection: 'row', alignItems: 'center' },
});
