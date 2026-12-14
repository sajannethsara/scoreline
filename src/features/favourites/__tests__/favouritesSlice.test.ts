import { describe, expect, it } from '@jest/globals';

import reducer, {
  addFavourite,
  clearFavourites,
  initialFavouritesState,
  removeFavourite,
  selectFavouriteList,
  selectIsFavourite,
  toggleFavourite,
  type FavouriteTeam,
} from '../favouritesSlice';

const team = (id: string, name = `Team ${id}`): FavouriteTeam => ({
  id,
  name,
  league: 'English Premier League',
  country: 'England',
  sport: 'Soccer',
  badge: null,
  description: 'desc',
  addedAt: 1,
});

describe('favouritesSlice', () => {
  it('adds favourites newest first and ignores duplicates', () => {
    let state = reducer(initialFavouritesState, addFavourite(team('1')));
    state = reducer(state, addFavourite(team('2')));
    state = reducer(state, addFavourite(team('1')));
    expect(state.ids).toEqual(['2', '1']);
    expect(Object.keys(state.byId)).toHaveLength(2);
  });

  it('removes a favourite', () => {
    let state = reducer(initialFavouritesState, addFavourite(team('1')));
    state = reducer(state, removeFavourite('1'));
    expect(state).toEqual(initialFavouritesState);
  });

  it('toggles a favourite on and off', () => {
    const on = reducer(initialFavouritesState, toggleFavourite(team('7')));
    expect(selectIsFavourite({ favourites: on }, '7')).toBe(true);
    const off = reducer(on, toggleFavourite(team('7')));
    expect(selectIsFavourite({ favourites: off }, '7')).toBe(false);
  });

  it('selects favourites as an ordered, memoised list', () => {
    let state = reducer(initialFavouritesState, addFavourite(team('1', 'Arsenal')));
    state = reducer(state, addFavourite(team('2', 'Chelsea')));
    const root = { favourites: state };
    const list = selectFavouriteList(root);
    expect(list.map((t) => t.name)).toEqual(['Chelsea', 'Arsenal']);
    expect(selectFavouriteList(root)).toBe(list);
  });

  it('clears all favourites', () => {
    const state = reducer(reducer(initialFavouritesState, addFavourite(team('1'))), clearFavourites());
    expect(state.ids).toEqual([]);
  });
});
