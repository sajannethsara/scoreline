import { Image } from 'expo-image';
import { useCallback, useLayoutEffect, useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText, Button, EmptyState, ErrorState, IconButton, LoadingState } from '../../../components';
import type { AppStackScreenProps } from '../../../navigation/types';
import { useGetTeamByIdQuery } from '../../../services/api/sportsApi';
import { getErrorMessage } from '../../../services/errors';
import { shareTeam } from '../../../services/share';
import { useAppTheme } from '../../../theme';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { useFavourite } from '../../favourites/useFavourite';
import { InfoRow } from '../components/InfoRow';
import { SquadList } from '../components/SquadList';
import type { Team } from '../types';

type Fact = { icon: 'activity' | 'award' | 'calendar' | 'home' | 'map-pin'; label: string; value: string };

/** Builds the list of key facts, skipping anything the API didn't provide. */
const buildFacts = (team: Team): Fact[] => {
  const facts: Fact[] = [
    { icon: 'activity', label: 'Sport', value: team.sport },
    { icon: 'award', label: 'League', value: team.league },
  ];
  if (team.formedYear) facts.push({ icon: 'calendar', label: 'Founded', value: String(team.formedYear) });
  if (team.stadium) {
    const seats = team.stadiumCapacity ? ` (${team.stadiumCapacity.toLocaleString()} seats)` : '';
    facts.push({ icon: 'home', label: 'Stadium', value: team.stadium + seats });
  }
  const where = team.location ?? team.country;
  if (where) facts.push({ icon: 'map-pin', label: 'Location', value: where });
  return facts;
};

/** Receives only `teamId` and fetches everything it needs itself (also used for deep links). */
export const TeamDetailsScreen = ({ route, navigation }: AppStackScreenProps<'TeamDetails'>) => {
  const { teamId } = route.params;
  const { colors, spacing, radius, layout } = useAppTheme();
  const { data: team, isLoading, isError, error, refetch } = useGetTeamByIdQuery(teamId);
  const [expanded, setExpanded] = useState(false);
  const { isFavourite, toggle } = useFavourite(team);

  const onShare = useCallback(async () => {
    if (!team) return;
    try {
      await shareTeam(team);
    } catch {
      Alert.alert('Could not share', 'Please try again.');
    }
  }, [team]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: team?.name ?? 'Team',
      headerRight: team
        ? () => (
            <View style={styles.actions}>
              <IconButton icon="share-2" accessibilityLabel={`Share ${team.name}`} onPress={onShare} testID="share-button" />
              <FavouriteButton compact active={isFavourite} onPress={toggle} name={team.name} />
            </View>
          )
        : undefined,
    });
  }, [navigation, team, isFavourite, toggle, onShare]);

  if (isLoading) return <LoadingState message="Loading team…" />;
  if (isError) return <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />;
  if (!team)
    return <EmptyState icon="help-circle" title="Team not found" message={`No team exists with id ${teamId}.`} />;

  const facts = buildFacts(team);

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={{ paddingBottom: spacing.xxl }}>
      <View style={[styles.hero, { backgroundColor: team.primaryColor ?? colors.primary }]}>
        {team.banner ? (
          <Image source={{ uri: team.banner }} style={StyleSheet.absoluteFill} contentFit="cover" transition={250} />
        ) : null}
        <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]} />
        {team.badge ? (
          <Image
            source={{ uri: team.badge }}
            style={styles.badge}
            contentFit="contain"
            accessibilityLabel={`${team.name} badge`}
          />
        ) : null}
      </View>

      <View style={[styles.body, { padding: spacing.lg, maxWidth: layout.maxContentWidth }]}>
        <AppText variant="display" testID="team-name">
          {team.name}
        </AppText>
        <View style={[styles.actions, { marginTop: spacing.md, gap: spacing.sm }]}>
          <FavouriteButton active={isFavourite} onPress={toggle} name={team.name} />
          <Button title="Share" icon="share-2" variant="secondary" onPress={onShare} accessibilityHint="Shares a link that opens this team in Scoreline" />
        </View>
        {team.alternateNames.length ? (
          <AppText muted style={{ marginTop: spacing.xxs }}>
            Also known as {team.alternateNames.slice(0, 3).join(', ')}
          </AppText>
        ) : null}

        <View
          style={[
            styles.section,
            { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, marginTop: spacing.lg, borderColor: colors.border },
          ]}
        >
          {facts.map((f) => (
            <InfoRow key={f.label} icon={f.icon} label={f.label} value={f.value} />
          ))}
        </View>

        <AppText variant="subtitle" style={{ marginTop: spacing.xl, marginBottom: spacing.sm }}>
          About
        </AppText>
        <AppText numberOfLines={expanded ? undefined : 6}>{team.description}</AppText>
        <Pressable
          onPress={() => setExpanded((e) => !e)}
          accessibilityRole="button"
          style={{ minHeight: layout.minTouchTarget, justifyContent: 'center' }}
        >
          <AppText variant="label" color={colors.primary}>
            {expanded ? 'Show less' : 'Read more'}
          </AppText>
        </Pressable>

        {team.leagues.length > 1 ? (
          <>
            <AppText variant="subtitle" style={{ marginTop: spacing.lg, marginBottom: spacing.sm }}>
              Competitions
            </AppText>
            <View style={[styles.chips, { gap: spacing.sm }]}>
              {team.leagues.map((l) => (
                <View
                  key={l}
                  style={{ backgroundColor: colors.surfaceAlt, borderRadius: radius.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}
                >
                  <AppText variant="caption">{l}</AppText>
                </View>
              ))}
            </View>
          </>
        ) : null}

        <AppText variant="subtitle" style={{ marginTop: spacing.xl, marginBottom: spacing.sm }}>
          Squad
        </AppText>
        <SquadList teamId={team.id} />

        {team.website ? (
          <Pressable
            onPress={() => Linking.openURL(team.website as string)}
            accessibilityRole="link"
            style={{ minHeight: layout.minTouchTarget, justifyContent: 'center', marginTop: spacing.lg }}
          >
            <AppText variant="label" color={colors.primary}>
              Visit official website
            </AppText>
          </Pressable>
        ) : null}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  hero: { height: 200, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  badge: { width: 120, height: 120 },
  body: { width: '100%', alignSelf: 'center' },
  section: { borderWidth: StyleSheet.hairlineWidth },
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
  actions: { flexDirection: 'row', alignItems: 'center' },
});
