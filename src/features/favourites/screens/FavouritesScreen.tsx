import { FlatList, StyleSheet, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/store/hooks';
import { AppText, EmptyState } from '../../../components';
import { useGridColumns } from '../../../hooks/useGridColumns';
import type { MainTabScreenProps } from '../../../navigation/types';
import { useAppTheme } from '../../../theme';
import { TeamCard } from '../../teams/components/TeamCard';
import { FavouriteButton } from '../components/FavouriteButton';
import { removeFavourite } from '../favouritesSlice';

export const FavouritesScreen = ({ navigation }: MainTabScreenProps<'Favourites'>) => {
  const { colors, spacing, layout } = useAppTheme();
  const dispatch = useAppDispatch();
  const columns = useGridColumns();
  const favourites = useAppSelector((s) => s.favourites.ids.map((id) => s.favourites.byId[id]));

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <FlatList
        key={`fav-grid-${columns}`}
        testID="favourites-list"
        data={favourites}
        keyExtractor={(t) => t.id}
        numColumns={columns}
        ListHeaderComponent={
          favourites.length ? (
            <AppText muted style={{ padding: spacing.lg, paddingBottom: 0 }}>
              {favourites.length} saved {favourites.length === 1 ? 'team' : 'teams'} · saved on this device
            </AppText>
          ) : undefined
        }
        ListEmptyComponent={
          <EmptyState
            icon="heart"
            title="No favourites yet"
            message="Tap the heart on any team to keep it here. Favourites stay saved after you close the app."
          />
        }
        columnWrapperStyle={columns > 1 ? { gap: spacing.md, paddingHorizontal: spacing.lg } : undefined}
        contentContainerStyle={[styles.content, { gap: spacing.md, paddingBottom: spacing.xxl, maxWidth: layout.maxContentWidth }]}
        renderItem={({ item }) => (
          <View style={columns === 1 ? { paddingHorizontal: spacing.lg } : styles.flex}>
            <TeamCard
              team={item}
              onPress={() => navigation.navigate('TeamDetails', { teamId: item.id })}
              action={
                <FavouriteButton compact active name={item.name} onPress={() => dispatch(removeFavourite(item.id))} />
              }
            />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { width: '100%', alignSelf: 'center', flexGrow: 1 },
});
