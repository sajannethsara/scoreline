# AI usage

> **Student: please review and personalise this file before submitting.** It is a starting point.
> Replace the bracketed parts and make sure every statement is true for how *you* worked.

## Tools used

- An AI coding assistant was used to **scaffold the project and generate a large part of the code**
  (navigation setup, Redux slices, RTK Query endpoints, screens, tests and the first draft of the
  documentation).
- [Add any other tools you used, e.g. ChatGPT/Copilot for explanations.]

## What I did myself

- [Describe what you designed, decided, reviewed, tested on your phone, or rewrote yourself.]
- [Describe how you checked the app works: login, favourites after restart, deep link on cold start.]
- [Explain which parts you can walk through and justify in a viva.]

## How I checked the AI's output

- Ran `npx tsc --noEmit`, `npx eslint .` and `npx jest` after every feature.
- Called the TheSportsDB and DummyJSON endpoints directly to confirm the response shapes.
- [Add your own manual testing on a device / emulator.]

## Example where the AI's code had to be corrected

> Real examples from building this project. **Student: replace or extend these with a correction you
> made yourself and describe it in your own words.**

1. **React 19 ref typing in `TextField`.** The first version of the reusable `TextField` wrapped the
   component in `forwardRef<TextInput, Props>`. `tsc --noEmit` failed with
   _"Type 'ForwardedRef<TextInputType>' is not assignable to type 'Ref<_TextInputInstance>'"_
   because React Native 0.88 / React 19 type `TextInput` refs differently. Fix: removed `forwardRef`
   and took `ref` as a normal prop typed `Ref<ComponentRef<typeof TextInput>>` (React 19 passes
   refs as props). See commit *"fix(ui): replace forwardRef with React 19 ref prop…"*.
2. **Outdated API key.** The assistant initially planned to use TheSportsDB's well-known free key
   `3`. Testing the endpoints with curl returned **403** – that key has been retired – so the app
   uses the current free key `123` (`src/services/config.ts`).
3. **Jest could not load Redux Toolkit.** The favourites reducer test failed with
   _"Must use import to load ES Module: immer.legacy-esm.js"_. Fix: map `immer` to its CommonJS
   build in the Jest config (`moduleNameMapper` in `package.json`).
4. **Smaller lint/type fixes:** an unescaped apostrophe in JSX (`react/no-unescaped-entities`), and
   passing RTK Query's `refetch` directly to `RefreshControl.onRefresh` / `onSubmitEditing`, whose
   expected signatures differ – wrapped in arrow functions.

## Reflection

[In a few sentences: what you learned, what the AI got wrong or right, and what you would do
differently.]
