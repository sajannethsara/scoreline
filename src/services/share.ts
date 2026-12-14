import * as Linking from 'expo-linking';
import { Platform, Share } from 'react-native';

import { buildTeamPath } from './deepLink';

/**
 * Link for a team. In a dev/production build this is `scoreline://team/<id>`;
 * inside Expo Go, createURL returns the equivalent exp://…/--/team/<id> link so
 * the share flow can still be demoed.
 */
export const getTeamShareUrl = (teamId: string) => Linking.createURL(buildTeamPath(teamId));

export const shareTeam = async (team: { id: string; name: string; league: string }) => {
  const url = getTeamShareUrl(team.id);
  const text = `Check out ${team.name} (${team.league}) on Scoreline`;
  // iOS shows `url` as a rich attachment; Android only supports `message`.
  return Share.share(
    Platform.OS === 'ios' ? { message: text, url } : { message: `${text}: ${url}`, title: team.name },
    { dialogTitle: `Share ${team.name}`, subject: text },
  );
};
