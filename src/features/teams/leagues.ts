import type { League } from './types';

/** Curated leagues shown as filter chips on Home (names must match TheSportsDB). */
export const FEATURED_LEAGUES: League[] = [
  { id: '4328', name: 'English Premier League', sport: 'Soccer', label: 'Premier League' },
  { id: '4335', name: 'Spanish La Liga', sport: 'Soccer', label: 'La Liga' },
  { id: '4332', name: 'Italian Serie A', sport: 'Soccer', label: 'Serie A' },
  { id: '4331', name: 'German Bundesliga', sport: 'Soccer', label: 'Bundesliga' },
  { id: '4387', name: 'NBA', sport: 'Basketball', label: 'NBA' },
  { id: '4391', name: 'NFL', sport: 'American Football', label: 'NFL' },
  { id: '4460', name: 'Indian Premier League', sport: 'Cricket', label: 'IPL' },
];
