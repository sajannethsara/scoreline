/**
 * Pure helpers for Scoreline deep links, e.g. `scoreline://team/133604`.
 * Kept free of React Native imports so they are easy to unit test.
 */
export const APP_SCHEME = 'scoreline';
export const TEAM_PATH_PATTERN = 'team/:teamId';

const TEAM_ID = /^[0-9]{1,10}$/;

export const isValidTeamId = (id: string) => TEAM_ID.test(id);

/** Path part only: `team/133604`. */
export const buildTeamPath = (teamId: string) => {
  if (!isValidTeamId(teamId)) throw new Error(`Invalid team id: ${teamId}`);
  return `team/${teamId}`;
};

/** Full link. `prefix` lets Expo Go (exp://…/--/) reuse the same builder. */
export const buildTeamLink = (teamId: string, prefix = `${APP_SCHEME}://`) => {
  const base = prefix.endsWith('/') ? prefix : `${prefix}/`;
  return `${base}${buildTeamPath(teamId)}`;
};

/**
 * Extracts a team id from any supported link:
 *   scoreline://team/133604
 *   scoreline:///team/133604?ref=share
 *   exp://192.168.1.5:8081/--/team/133604
 * Returns null for anything else.
 */
export const parseTeamIdFromUrl = (url: string | null | undefined): string | null => {
  if (!url) return null;
  const match = url.match(/(?:^[a-z][a-z0-9+.-]*:\/\/|\/)team\/([^/?#]+)(?:[/?#]|$)/i);
  const id = match?.[1];
  return id && isValidTeamId(id) ? id : null;
};
