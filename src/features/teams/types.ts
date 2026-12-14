/** Raw shapes returned by TheSportsDB (only the fields we use). */
export type RawTeam = {
  idTeam: string;
  strTeam: string;
  strTeamAlternate?: string | null;
  strTeamShort?: string | null;
  intFormedYear?: string | null;
  strSport?: string | null;
  strLeague?: string | null;
  idLeague?: string | null;
  strStadium?: string | null;
  intStadiumCapacity?: string | null;
  strLocation?: string | null;
  strCountry?: string | null;
  strWebsite?: string | null;
  strDescriptionEN?: string | null;
  strBadge?: string | null;
  strLogo?: string | null;
  strFanart1?: string | null;
  strBanner?: string | null;
  strColour1?: string | null;
  [key: string]: string | null | undefined;
};

export type RawPlayer = {
  idPlayer: string;
  strPlayer: string;
  strPosition?: string | null;
  strNationality?: string | null;
  strNumber?: string | null;
  strThumb?: string | null;
  strCutout?: string | null;
};

/** Clean domain models used by the UI. */
export type Team = {
  id: string;
  name: string;
  shortName: string | null;
  alternateNames: string[];
  sport: string;
  league: string;
  leagues: string[];
  country: string | null;
  stadium: string | null;
  stadiumCapacity: number | null;
  location: string | null;
  formedYear: number | null;
  website: string | null;
  description: string;
  badge: string | null;
  banner: string | null;
  primaryColor: string | null;
};

export type Player = {
  id: string;
  name: string;
  position: string | null;
  nationality: string | null;
  number: string | null;
  photo: string | null;
};

export type League = { id: string; name: string; sport: string; label: string };
