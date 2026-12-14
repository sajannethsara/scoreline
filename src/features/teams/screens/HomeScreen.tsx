import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';

import { AppText, EmptyState, ErrorState, LoadingState } from '../../../components';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';
import { useGridColumns } from '../../../hooks/useGridColumns';
import type { MainTabScreenProps } from '../../../navigation/types';
import { useGetTeamsByLeagueQuery, useSearchTeamsQuery } from '../../../services/api/sportsApi';
import { getErrorMessage } from '../../../services/errors';
import { useAppTheme } from '../../../theme';
import { useAppSelector } from '../../../app/store/hooks';
import { FavouriteCardAction } from '../../favourites/components/FavouriteCardAction';
import { LeagueChips } from '../components/LeagueChips';
import { SearchBar } from '../components/SearchBar';
import { TeamCard } from '../components/TeamCard';
import { FEATURED_LEAGUES } from '../leagues';

export const HomeScreen = ({ navigation }: MainTabScreenProps<'Home'>) => {
  const { colors, spacing, layout } = useAppTheme();
  const columns = useGridColumns();
  const firstName = useAppSelector((s) => s.auth.user?.firstName);
  const [league, setLeague] = useState(FEATURED_LEAGUES[0]);
  const [query, setQuery] = useState('');
  const search = useDebouncedValue(query.trim(), 400);
  const isSearching = search.length >= 2;

  const leagueResult = useGetTeamsByLeagueQuery(league.name, { skip: isSearching });
  const searchResult = useSearchTeamsQuery(search, { skip: !isSearching });
  const { data = [], isLoading, isFetching, isError, error, refetch } = isSearching
    ? searchResult
    : leagueResult;

  const header = (
    <View style={{ paddingTop: spacing.lg, paddingBottom: spacing.md, gap: spacing.md }}>
      <View style={{ paddingHorizontal: spacing.lg }}>
        <AppText variant="title">{firstName ? `Hi ${firstName}, find your team` : 'Find your team'}</AppText>
        <AppText muted>Browse leagues or search any club worldwide.</AppText>
      </View>
      <SearchBar value={query} onChangeText={setQuery} />
      {!isSearching ? (
        <LeagueChips leagues={FEATURED_LEAGUES} selected={league.name} onSelect={setLeague} />
      ) : null}
      <AppText variant="caption" muted style={{ paddingHorizontal: spacing.lg }}>
        {isSearching ? `Results for "${search}"` : `${league.label} · ${league.sport}`}
      </AppText>
    </View>
  );

  const renderBody = () => {
    if (isLoading) return <LoadingState message="Loading teams…" />;
    if (isError) return <ErrorState message={getErrorMessage(error)} onRetry={refetch} />;
    return (
      <EmptyState
        icon="search"
        title="No teams found"
        message={isSearching ? 'Try a different spelling or a shorter name.' : 'This league has no teams yet.'}
      />
    );
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <FlatList
        key={`grid-${columns}`}
        testID="team-list"
        data={isLoading || isError ? [] : data}
        keyExtractor={(t) => t.id}
        numColumns={columns}
        ListHeaderComponent={header}
        ListEmptyComponent={renderBody}
        columnWrapperStyle={columns > 1 ? { gap: spacing.md, paddingHorizontal: spacing.lg } : undefined}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: spacing.xxl, gap: spacing.md, maxWidth: layout.maxContentWidth },
        ]}
        renderItem={({ item }) => (
          <View style={columns === 1 ? { paddingHorizontal: spacing.lg } : styles.flex}>
            <TeamCard
              team={item}
              onPress={() => navigation.navigate('TeamDetails', { teamId: item.id })}
              action={<FavouriteCardAction team={item} />}
            />
          </View>
        )}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={() => {
              refetch();
            }}
            tintColor={colors.primary}
          />
        }
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { width: '100%', alignSelf: 'center', flexGrow: 1 },
});
