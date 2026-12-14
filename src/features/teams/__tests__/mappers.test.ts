import { describe, expect, it } from '@jest/globals';

import { toPlayer, toTeam } from '../mappers';
import type { RawTeam } from '../types';

const raw: RawTeam = {
  idTeam: '133604',
  strTeam: 'Arsenal',
  strTeamAlternate: 'Arsenal Football Club, AFC, Arsenal FC',
  intFormedYear: '1892',
  strSport: 'Soccer',
  strLeague: 'English Premier League',
  strLeague2: 'FA Cup',
  strLeague3: '',
  strStadium: 'Emirates Stadium',
  strCountry: 'England',
  strWebsite: 'www.arsenal.com',
  strDescriptionEN: '  Arsenal Football Club is a professional football club.  ',
  strBadge: 'https://r2.thesportsdb.com/images/media/team/badge/x.png',
  strFanart1: null,
  strBanner: 'https://r2.thesportsdb.com/banner.jpg',
};

describe('toTeam', () => {
  it('maps and cleans TheSportsDB fields', () => {
    const team = toTeam(raw);
    expect(team).toMatchObject({
      id: '133604',
      name: 'Arsenal',
      formedYear: 1892,
      leagues: ['English Premier League', 'FA Cup'],
      alternateNames: ['Arsenal Football Club', 'AFC', 'Arsenal FC'],
      website: 'https://www.arsenal.com',
      description: 'Arsenal Football Club is a professional football club.',
      banner: 'https://r2.thesportsdb.com/banner.jpg',
    });
  });

  it('falls back gracefully when fields are missing', () => {
    const team = toTeam({ idTeam: '1', strTeam: '' });
    expect(team.name).toBe('Unknown team');
    expect(team.formedYear).toBeNull();
    expect(team.description).toBe('No description available yet.');
    expect(team.leagues).toEqual([]);
  });
});

describe('toPlayer', () => {
  it('prefers the cutout image over the thumbnail', () => {
    const p = toPlayer({ idPlayer: '9', strPlayer: 'Bukayo Saka', strCutout: 'cut.png', strThumb: 'thumb.png' });
    expect(p.photo).toBe('cut.png');
    expect(p.name).toBe('Bukayo Saka');
  });
});
