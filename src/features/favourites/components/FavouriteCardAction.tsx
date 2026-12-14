import type { Team } from '../../teams/types';
import { useFavourite } from '../useFavourite';
import { FavouriteButton } from './FavouriteButton';

/** Compact heart shown on each team card. */
export const FavouriteCardAction = ({ team }: { team: Team }) => {
  const { isFavourite, toggle } = useFavourite(team);
  return <FavouriteButton compact active={isFavourite} onPress={toggle} name={team.name} />;
};
