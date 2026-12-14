import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/store/hooks';
import { AppText } from '../../../components';
import { setThemeMode, useAppTheme, type ThemeMode } from '../../../theme';

const OPTIONS: { mode: ThemeMode; label: string; icon: keyof typeof Feather.glyphMap }[] = [
  { mode: 'system', label: 'System', icon: 'smartphone' },
  { mode: 'light', label: 'Light', icon: 'sun' },
  { mode: 'dark', label: 'Dark', icon: 'moon' },
];

/** Segmented control for the persisted theme preference. */
export const ThemeModeSelector = () => {
  const { colors, spacing, radius, layout } = useAppTheme();
  const dispatch = useAppDispatch();
  const mode = useAppSelector((s) => s.theme.mode);

  return (
    <View
      accessibilityRole="radiogroup"
      style={[styles.row, { backgroundColor: colors.surfaceAlt, borderRadius: radius.md, padding: spacing.xs }]}
    >
      {OPTIONS.map((o) => {
        const active = o.mode === mode;
        return (
          <Pressable
            key={o.mode}
            testID={`theme-${o.mode}`}
            onPress={() => dispatch(setThemeMode(o.mode))}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            accessibilityLabel={`${o.label} theme`}
            style={[
              styles.option,
              {
                minHeight: layout.minTouchTarget,
                borderRadius: radius.sm,
                backgroundColor: active ? colors.surface : 'transparent',
              },
            ]}
          >
            <Feather name={o.icon} size={16} color={active ? colors.primary : colors.textMuted} />
            <AppText
              variant="label"
              color={active ? colors.primary : colors.textMuted}
              style={{ marginLeft: spacing.xs }}
            >
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  option: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
});
