import type { LinkingOptions } from '@react-navigation/native';
import * as Linking from 'expo-linking';

import { APP_SCHEME, parseTeamIdFromUrl, TEAM_PATH_PATTERN } from '../services/deepLink';
import type { RootStackParamList } from './types';

type LinkingDeps = {
  isAuthenticated: () => boolean;
  /** Called with a team id when a link arrives before the user has signed in. */
  deferTeamLink: (teamId: string) => void;
};

/**
 * React Navigation linking config.
 * - `scoreline://team/<id>` opens TeamDetails (cold start and while running).
 * - `Linking.createURL('/')` adds the Expo Go prefix (exp://…/--/) for development.
 * - If the user is signed out, the team id is stored and opened right after login,
 *   because the authenticated screens are not mounted yet.
 */
export const buildLinking = ({ isAuthenticated, deferTeamLink }: LinkingDeps): LinkingOptions<RootStackParamList> => {
  /** Returns the URL React Navigation should handle, or null if we deferred it. */
  const filter = (url: string | null): string | null => {
    if (!url) return null;
    const teamId = parseTeamIdFromUrl(url);
    if (teamId && !isAuthenticated()) {
      deferTeamLink(teamId);
      return null;
    }
    return url;
  };

  return {
    prefixes: [Linking.createURL('/'), `${APP_SCHEME}://`],
    config: {
      screens: {
        Auth: {
          screens: { Login: 'login', Register: 'register' },
        },
        App: {
          // Ensures Back from a deep-linked TeamDetails returns to the tabs.
          initialRouteName: 'Main',
          screens: {
            Main: {
              screens: { Home: 'home', Favourites: 'favourites', Profile: 'profile' },
            },
            TeamDetails: TEAM_PATH_PATTERN,
          },
        },
      },
    },
    async getInitialURL() {
      return filter(await Linking.getInitialURL());
    },
    subscribe(listener) {
      const sub = Linking.addEventListener('url', ({ url }) => {
        const next = filter(url);
        if (next) listener(next);
      });
      return () => sub.remove();
    },
  };
};
