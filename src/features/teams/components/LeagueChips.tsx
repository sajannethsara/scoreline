import { ScrollView, Pressable } from 'react-native';

import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { League } from '../types';

type Props = { leagues: League[]; selected: string; onSelect: (league: League) => void };

export const LeagueChips = ({ leagues, selected, onSelect }: Props) => {
  const { colors, spacing, radius, layout } = useAppTheme();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: spacing.sm }}
      accessibilityRole="tablist"
    >
      {leagues.map((l) => {
        const active = l.name === selected;
        return (
          <Pressable
            key={l.id}
            onPress={() => onSelect(l)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={`${l.label}, ${l.sport}`}
            style={{
              minHeight: layout.minTouchTarget,
              justifyContent: 'center',
              paddingHorizontal: spacing.lg,
              borderRadius: radius.pill,
              backgroundColor: active ? colors.primary : colors.surface,
              borderWidth: 1,
              borderColor: active ? colors.primary : colors.border,
            }}
          >
            <AppText variant="label" color={active ? colors.primaryText : colors.text}>
              {l.label}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};
