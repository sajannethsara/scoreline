import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { FlatList, StyleSheet, View } from 'react-native';

import { AppText, Button } from '../../../components';
import { useGetPlayersByTeamQuery } from '../../../services/api/sportsApi';
import { useAppTheme } from '../../../theme';

/** Horizontal list of players for a team. Fetches independently of the team itself. */
export const SquadList = ({ teamId }: { teamId: string }) => {
  const { colors, spacing, radius } = useAppTheme();
  const { data = [], isLoading, isError, refetch } = useGetPlayersByTeamQuery(teamId);

  if (isLoading) return <AppText muted>Loading squad…</AppText>;
  if (isError)
    return <Button title="Retry loading squad" variant="ghost" icon="refresh-cw" onPress={() => refetch()} />;
  if (data.length === 0) return <AppText muted>No squad data available for this team.</AppText>;

  return (
    <FlatList
      horizontal
      data={data}
      keyExtractor={(p) => p.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: spacing.md }}
      renderItem={({ item }) => (
        <View
          accessible
          accessibilityLabel={`${item.name}${item.position ? ', ' + item.position : ''}`}
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, padding: spacing.sm },
          ]}
        >
          <View style={[styles.photo, { backgroundColor: colors.surfaceAlt, borderRadius: radius.md }]}>
            {item.photo ? (
              <Image source={{ uri: `${item.photo}/small` }} style={styles.photoImg} contentFit="contain" />
            ) : (
              <Feather name="user" size={28} color={colors.textMuted} />
            )}
          </View>
          <AppText variant="label" numberOfLines={1} style={{ marginTop: spacing.xs }}>
            {item.name}
          </AppText>
          <AppText variant="caption" muted numberOfLines={1}>
            {[item.number ? `#${item.number}` : null, item.position].filter(Boolean).join(' · ') || '—'}
          </AppText>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  card: { width: 128, borderWidth: StyleSheet.hairlineWidth },
  photo: { height: 96, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  photoImg: { width: '100%', height: '100%' },
});
