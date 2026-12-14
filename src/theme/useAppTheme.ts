import { useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { useAppSelector } from '../app/store/hooks';
import { buildTheme, type AppTheme } from './tokens';

/** Resolves the persisted theme mode (system/light/dark) into concrete tokens. */
export const useAppTheme = (): AppTheme => {
  const mode = useAppSelector((s) => s.theme.mode);
  const system = useColorScheme();
  const scheme = mode === 'system' ? (system === 'dark' ? 'dark' : 'light') : mode;
  return useMemo(() => buildTheme(scheme), [scheme]);
};
