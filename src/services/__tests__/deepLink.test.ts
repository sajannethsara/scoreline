import { describe, expect, it } from '@jest/globals';

import { buildTeamLink, buildTeamPath, parseTeamIdFromUrl } from '../deepLink';

describe('deep link helpers', () => {
  it('builds a scoreline:// team link', () => {
    expect(buildTeamLink('133604')).toBe('scoreline://team/133604');
    expect(buildTeamPath('133604')).toBe('team/133604');
  });

  it('builds links for the Expo Go prefix too', () => {
    expect(buildTeamLink('133604', 'exp://192.168.1.5:8081/--/')).toBe('exp://192.168.1.5:8081/--/team/133604');
  });

  it('refuses to build a link for an invalid id', () => {
    expect(() => buildTeamLink('../etc')).toThrow('Invalid team id');
  });

  it.each([
    ['scoreline://team/133604', '133604'],
    ['scoreline:///team/133604', '133604'],
    ['scoreline://team/133604?ref=share', '133604'],
    ['exp://192.168.1.5:8081/--/team/134860', '134860'],
  ])('parses %s', (url, id) => {
    expect(parseTeamIdFromUrl(url)).toBe(id);
  });

  it.each([null, '', 'scoreline://home', 'scoreline://team/', 'scoreline://team/abc', 'scoreline://teams/1'])(
    'returns null for %p',
    (url) => {
      expect(parseTeamIdFromUrl(url)).toBeNull();
    },
  );

  it('round-trips build -> parse', () => {
    expect(parseTeamIdFromUrl(buildTeamLink('4328'))).toBe('4328');
  });
});
