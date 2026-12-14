/** Central place for external service configuration. */
export const config = {
  /** DummyJSON provides a free mock auth backend (login, /auth/me, users/add). */
  authBaseUrl: 'https://dummyjson.com',
  /**
   * TheSportsDB free public test key. The old "3" key was retired by the provider;
   * "123" is the current free key (limited result sizes, no signup needed).
   */
  sportsBaseUrl: 'https://www.thesportsdb.com/api/v1/json/123',
  /** Lifetime we ask DummyJSON to issue tokens for. */
  tokenLifetimeMins: 60 * 24,
} as const;
