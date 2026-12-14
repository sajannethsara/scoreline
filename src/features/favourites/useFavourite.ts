import { useCallback } from 'react';

import { useAppDispatch, useAppSelector } from '../../app/store/hooks';
import type { Team } from '../teams/types';
import { selectIsFavourite, toggleFavourite } from './favouritesSlice';

type FavouriteInput = Pick<Team, 'id' | 'name' | 'league' | 'country' | 'sport' | 'badge' | 'description'>;

export const useFavourite = (team: FavouriteInput | null | undefined) => {
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector((s) => (team ? selectIsFavourite(s, team.id) : false));
  const toggle = useCallback(() => {
    if (!team) return;
    const { id, name, league, country, sport, badge, description } = team;
    dispatch(toggleFavourite({ id, name, league, country, sport, badge, description, addedAt: Date.now() }));
  }, [dispatch, team]);
  return { isFavourite, toggle };
};
