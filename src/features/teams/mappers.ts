import type { Player, RawPlayer, RawTeam, Team } from './types';

const clean = (v: string | null | undefined): string | null => {
  const t = v?.trim();
  return t ? t : null;
};

const toInt = (v: string | null | undefined): number | null => {
  const n = v ? parseInt(v, 10) : NaN;
  return Number.isFinite(n) && n > 0 ? n : null;
};

const withProtocol = (url: string | null) =>
  url && !/^https?:\/\//i.test(url) ? `https://${url}` : url;

/** Maps a raw TheSportsDB team into our domain model, tolerating missing fields. */
export const toTeam = (raw: RawTeam): Team => {
  const leagues = [1, 2, 3, 4, 5, 6, 7]
    .map((i) => clean(raw[i === 1 ? 'strLeague' : `strLeague${i}`]))
    .filter((l): l is string => !!l);

  return {
    id: raw.idTeam,
    name: clean(raw.strTeam) ?? 'Unknown team',
    shortName: clean(raw.strTeamShort),
    alternateNames: (clean(raw.strTeamAlternate) ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    sport: clean(raw.strSport) ?? 'Sport',
    league: clean(raw.strLeague) ?? 'Unknown league',
    leagues,
    country: clean(raw.strCountry),
    stadium: clean(raw.strStadium),
    stadiumCapacity: toInt(raw.intStadiumCapacity),
    location: clean(raw.strLocation),
    formedYear: toInt(raw.intFormedYear),
    website: withProtocol(clean(raw.strWebsite)),
    description: clean(raw.strDescriptionEN) ?? 'No description available yet.',
    badge: clean(raw.strBadge),
    banner: clean(raw.strFanart1) ?? clean(raw.strBanner),
    primaryColor: clean(raw.strColour1),
  };
};

export const toPlayer = (raw: RawPlayer): Player => ({
  id: raw.idPlayer,
  name: clean(raw.strPlayer) ?? 'Unknown player',
  position: clean(raw.strPosition),
  nationality: clean(raw.strNationality),
  number: clean(raw.strNumber),
  photo: clean(raw.strCutout) ?? clean(raw.strThumb),
});
