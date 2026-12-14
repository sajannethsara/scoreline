import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { toPlayer, toTeam } from '../../features/teams/mappers';
import type { Player, RawPlayer, RawTeam, Team } from '../../features/teams/types';
import { config } from '../config';

type TeamsResponse = { teams: RawTeam[] | null };
type PlayersResponse = { player: RawPlayer[] | null };

/**
 * RTK Query slice for TheSportsDB. RTK Query gives us caching, request
 * de-duplication, loading/error flags and refetching without hand-written reducers.
 */
export const sportsApi = createApi({
  reducerPath: 'sportsApi',
  baseQuery: fetchBaseQuery({ baseUrl: config.sportsBaseUrl, timeout: 15000 }),
  keepUnusedDataFor: 300,
  tagTypes: ['Team', 'Players'],
  endpoints: (builder) => ({
    getTeamsByLeague: builder.query<Team[], string>({
      query: (league) => ({ url: '/search_all_teams.php', params: { l: league } }),
      transformResponse: (res: TeamsResponse) => (res.teams ?? []).map(toTeam),
      providesTags: (result = []) => result.map((t) => ({ type: 'Team' as const, id: t.id })),
    }),
    searchTeams: builder.query<Team[], string>({
      query: (name) => ({ url: '/searchteams.php', params: { t: name } }),
      transformResponse: (res: TeamsResponse) => (res.teams ?? []).map(toTeam),
    }),
    getTeamById: builder.query<Team | null, string>({
      query: (id) => ({ url: '/lookupteam.php', params: { id } }),
      transformResponse: (res: TeamsResponse) => {
        const raw = res.teams?.[0];
        return raw ? toTeam(raw) : null;
      },
      providesTags: (_r, _e, id) => [{ type: 'Team', id }],
    }),
    getPlayersByTeam: builder.query<Player[], string>({
      query: (id) => ({ url: '/lookup_all_players.php', params: { id } }),
      transformResponse: (res: PlayersResponse) => (res.player ?? []).map(toPlayer),
      providesTags: (_r, _e, id) => [{ type: 'Players', id }],
    }),
  }),
});

export const {
  useGetTeamsByLeagueQuery,
  useSearchTeamsQuery,
  useGetTeamByIdQuery,
  useGetPlayersByTeamQuery,
} = sportsApi;
