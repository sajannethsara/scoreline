import { useAppDispatch } from '../../../app/store/hooks';
import { IconButton } from '../../../components';
import { setThemeMode, useAppTheme } from '../../../theme';

/** One-tap light/dark switch for the header (explicit choice overrides "System"). */
export const ThemeToggleButton = () => {
  const theme = useAppTheme();
  const dispatch = useAppDispatch();
  return (
    <IconButton
      testID="theme-toggle"
      icon={theme.dark ? 'sun' : 'moon'}
      accessibilityLabel={theme.dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onPress={() => dispatch(setThemeMode(theme.dark ? 'light' : 'dark'))}
    />
  );
};
