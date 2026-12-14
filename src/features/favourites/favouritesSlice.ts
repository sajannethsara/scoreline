import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Team } from '../teams/types';

/** Minimal snapshot so the Favourites tab renders instantly, even offline. */
export type FavouriteTeam = Pick<Team, 'id' | 'name' | 'league' | 'country' | 'sport' | 'badge' | 'description'> & {
  addedAt: number;
};

export type FavouritesState = {
  /** Ordered newest first. */
  ids: string[];
  byId: Record<string, FavouriteTeam>;
};

export const initialFavouritesState: FavouritesState = { ids: [], byId: {} };

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: initialFavouritesState,
  reducers: {
    addFavourite(state, action: PayloadAction<FavouriteTeam>) {
      const team = action.payload;
      if (state.byId[team.id]) return;
      state.byId[team.id] = team;
      state.ids.unshift(team.id);
    },
    removeFavourite(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (!state.byId[id]) return;
      delete state.byId[id];
      state.ids = state.ids.filter((x) => x !== id);
    },
    toggleFavourite(state, action: PayloadAction<FavouriteTeam>) {
      const team = action.payload;
      if (state.byId[team.id]) {
        delete state.byId[team.id];
        state.ids = state.ids.filter((x) => x !== team.id);
      } else {
        state.byId[team.id] = team;
        state.ids.unshift(team.id);
      }
    },
    clearFavourites() {
      return initialFavouritesState;
    },
  },
});

export const { addFavourite, removeFavourite, toggleFavourite, clearFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;

type WithFavourites = { favourites: FavouritesState };
export const selectIsFavourite = (state: WithFavourites, id: string) => !!state.favourites.byId[id];
export const selectFavouriteCount = (state: WithFavourites) => state.favourites.ids.length;

/** Memoised so components don't re-render on every store update (new array each call otherwise). */
export const selectFavouriteList = createSelector(
  [(s: WithFavourites) => s.favourites.ids, (s: WithFavourites) => s.favourites.byId],
  (ids, byId) => ids.map((id) => byId[id]).filter(Boolean),
);
