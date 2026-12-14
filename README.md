# Scoreline

**IN3210 – Assignment 2: Build Your Own Discovery App**
Student index: **234139** · Domain: **Sports** · Twist: **Share & deep link**

Scoreline is a React Native (Expo + TypeScript) app for discovering sports teams. Browse teams by league
(Premier League, La Liga, Serie A, Bundesliga, NBA, NFL, IPL), search any club, open a team to see its
details and squad, save favourites, and **share a team as a link** that opens the app straight on that
team's details screen – even from a cold start.

---

## Features

| Area | What it does |
| --- | --- |
| Auth | Login with DummyJSON, simulated registration, react-hook-form + Zod validation, token stored only in `expo-secure-store`, session restored on launch, logout clears it |
| Home | Team cards (badge, name, league/country, description), league chips, debounced search, pull-to-refresh, responsive 1/2/3-column grid, loading / error-with-retry / empty states |
| Details | Receives **only a team ID** and fetches its own data: hero image, key facts, about, competitions, squad, favourite toggle, Share |
| Favourites | Add/remove from cards or details, dedicated tab with count badge, persisted with redux-persist + AsyncStorage (survives restarts) |
| Twist | Share sheet sends `scoreline://team/<id>`; opening it launches the app on that team (cold or warm start). Signed-out users are sent to the team right after login |
| Bonus | Dark mode (System / Light / Dark) persisted across restarts, quick toggle in the header |

## Demo login

| Username | Password |
| --- | --- |
| `emilys` | `emilyspass` |

Tap **Use demo account** on the login screen to fill these in. Registration calls DummyJSON's
`POST /users/add`, which *simulates* creating a user (it is not saved on their server), so after
registering you are sent back to Login and should sign in with the demo account.

---

## Setup

Requirements: Node 20+ (tested with Node 24), npm, and either the **Expo Go** app or an Android/iOS
emulator.

```bash
git clone https://github.com/sajannethsara/scoreline.git
cd scoreline
npm install
npx expo start          # scan the QR code with Expo Go (Android) or the Camera app (iOS)
```

Quality checks:

```bash
npx tsc --noEmit        # type check
npx eslint .            # lint (0 errors)
npx jest                # unit tests
```

### Testing the deep link (the twist)

Expo Go cannot register the custom `scoreline://` scheme, so there are two ways to test:

1. **In Expo Go (quick):** the Share button produces an `exp://<your-ip>:8081/--/team/<id>` link
   (via `Linking.createURL`). Open it on the same phone, or run
   `npx uri-scheme open "exp://<your-ip>:8081/--/team/133604" --android`.
2. **With a development build (real `scoreline://` links):**
   ```bash
   npx expo run:android            # or: npx expo run:ios   (or: eas build --profile development)
   npm run deeplink:android        # = npx uri-scheme open scoreline://team/133604 --android
   # or directly: adb shell am start -W -a android.intent.action.VIEW -d "scoreline://team/133604"
   ```
   Kill the app first to test a **cold start**. If you are signed out, sign in and the team opens
   automatically.

Optional E2E (needs [Maestro](https://maestro.mobile.dev) and a dev build):
`maestro test .maestro/login-flow.yaml` then `maestro test .maestro/deeplink-flow.yaml`.

---

## Architecture

```
App.tsx                      Providers: Redux, PersistGate, SafeArea, RootNavigator
src/
  app/store/                 configureStore, redux-persist config, typed hooks
  navigation/                Root/Auth/App stacks, bottom tabs, typed params, linking (deep links)
  features/
    auth/                    authApi (RTK Query), authSlice, Zod schemas, Login/Register screens
    teams/                   types, mappers, featured leagues, Home + Details screens, cards
    favourites/              favouritesSlice, useFavourite hook, Favourites screen
    profile/                 Profile screen, theme mode selector / toggle
  services/
    api/sportsApi.ts         TheSportsDB RTK Query slice
    secureStorage.ts         SecureStore session (Keychain / Keystore)
    deepLink.ts, share.ts    link builder/parser and the Share sheet
    config.ts, errors.ts     endpoints and error helpers
  theme/                     tokens (colours, spacing, radius, typography), theme slice + hook
  components/                AppText, Button, IconButton, TextField, Loading/Error/Empty states
  hooks/                     useDebouncedValue, useGridColumns
```

**Navigation.** A root native stack switches between an `Auth` stack (Login, Register) and an `App`
stack (`Main` bottom tabs: Home / Favourites / Profile, plus `TeamDetails`) based on
`auth.status`. All params are typed (`RootStackParamList`, `AuthStackParamList`,
`AppStackParamList`, `MainTabParamList`) and `ReactNavigation.RootParamList` is declared so
`useNavigation()` is type-safe.

**Data flow.** Screens call RTK Query hooks (`useGetTeamsByLeagueQuery`, `useGetTeamByIdQuery`, …).
Raw API JSON is converted into small domain types by `features/teams/mappers.ts`, so UI code never
touches TheSportsDB's field names. Client state (auth, favourites, theme) lives in Redux slices.

### State management: why Redux Toolkit + RTK Query

- **Server state vs client state.** RTK Query handles everything that comes from an API: caching,
  request de-duplication, `isLoading`/`isError` flags, `refetch` for retry and pull-to-refresh.
  That removed a lot of hand-written loading/error reducers.
- **One store, one devtools.** Favourites, theme and auth are plain slices in the same store, so
  persistence (redux-persist) and selectors work the same way for all of them.
- **Typed end-to-end.** Endpoint result/arg types flow straight into the generated hooks.
- Alternatives considered: React Query + Zustand would also work, but needs two libraries for the
  same job; Context + useReducer has no caching and gets messy with async data.

### Security

- The access token is stored **only** in `expo-secure-store` (iOS Keychain / Android Keystore). It is
  never written to AsyncStorage; redux-persist only whitelists `favourites` and `theme`.
- On launch the stored token is checked with `GET /auth/me`. A 401/403 clears it; a network error
  keeps the cached profile so the app still opens offline.
- Logout deletes the SecureStore entry and resets cached API data.
- (Web preview only: SecureStore has no web implementation, so the session is kept in memory there.)

---

## Key decisions

1. **Expo (managed workflow) instead of bare React Native.** The brief allows Expo. It gives
   SecureStore, Linking, Image and vector icons without native setup, lets the app run in Expo Go on
   a real phone in seconds, and still supports a development build for the custom URL scheme.
2. **How the Share & deep link twist works.** `app.json` registers the `scoreline` scheme. The
   Details screen's Share button opens the native Share sheet with `scoreline://team/<id>`. React
   Navigation's `linking` config maps `team/:teamId` to `App > TeamDetails` (with `Main` as the
   initial route so Back goes to Home). Because Details only needs an ID and fetches its own data,
   the link works from anywhere. The navigation container is mounted only after the saved session is
   restored, so on a **cold start** the initial URL is routed with the correct auth status. If the
   user is signed out, the team ID is saved in Redux, the login screen explains why, and the team
   opens right after a successful login.
3. **Details receives only an ID.** Passing whole objects through navigation breaks deep links and
   gets stale. With only `teamId`, RTK Query serves cached data instantly when coming from Home
   and fetches it fresh when coming from a link.
4. **Favourites store a small snapshot, not just IDs.** Name, badge and league are saved so the
   Favourites tab renders instantly and offline, without one API call per team.
5. **Feature-based folders and a token-based theme.** Each feature owns its screens, slice and API
   code; every colour, spacing and font size comes from `src/theme/tokens.ts`, which is what made
   dark mode a small change. All icons are Feather and every tappable element is at least 44pt.

## APIs used and why

- **[TheSportsDB](https://www.thesportsdb.com/free_sports_api)** (v1, free test key `123`) – free,
  no signup, covers many sports with images (badges, fan art, player cut-outs). Endpoints used:
  `search_all_teams.php?l=<league>`, `searchteams.php?t=<name>`, `lookupteam.php?id=<id>`,
  `lookup_all_players.php?id=<id>`. Note: the old `3` key now returns 403, and the free key limits
  some lists to 10 results.
- **[DummyJSON](https://dummyjson.com/docs/auth)** – a free mock backend with real JWT login
  (`POST /auth/login`), `GET /auth/me` for token validation and `POST /users/add` for simulated
  registration. That makes it possible to show proper auth handling without building a server.

---

## Screenshots

> _To be added by the student – replace the placeholders below (put images in `docs/screenshots/`)._

| Login | Home | Details |
| --- | --- | --- |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) |

| Favourites | Twist: share sheet | Twist: opened from link |
| --- | --- | --- |
| ![Favourites](docs/screenshots/favourites.png) | ![Share](docs/screenshots/share.png) | ![Deep link](docs/screenshots/deeplink.png) |

Dark mode: ![Dark mode](docs/screenshots/dark-mode.png)

## Demo video

_Link to the demo video goes here._

## Git workflow

`main` only receives tested releases through pull requests from `dev`
(tags `v0.1.0`, `v0.2.0`, `v1.0.0`). Each feature was built on its own `feature/*` branch off
`dev` and merged back with `--no-ff`.

## AI usage

See [AI_USAGE.md](AI_USAGE.md).
