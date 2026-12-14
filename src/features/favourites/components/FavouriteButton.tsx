import { Feather } from '@expo/vector-icons';
import { Pressable } from 'react-native';

import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';

type Props = { active: boolean; onPress: () => void; name: string; compact?: boolean };

/** Heart toggle. Feather has no filled heart, so the active state uses colour + a tinted pill. */
export const FavouriteButton = ({ active, onPress, name, compact }: Props) => {
  const { colors, spacing, radius, layout } = useAppTheme();
  const color = active ? colors.accent : colors.textMuted;
  return (
    <Pressable
      testID="favourite-toggle"
      onPress={onPress}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={active ? `Remove ${name} from favourites` : `Add ${name} to favourites`}
      style={({ pressed }) => ({
        minWidth: layout.minTouchTarget,
        minHeight: layout.minTouchTarget,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: compact ? 0 : spacing.md,
        borderRadius: radius.pill,
        backgroundColor: !compact && active ? colors.surfaceAlt : 'transparent',
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <Feather name="heart" size={20} color={color} />
      {!compact ? (
        <AppText variant="label" color={color} style={{ marginLeft: spacing.xs }}>
          {active ? 'Saved' : 'Save'}
        </AppText>
      ) : null}
    </Pressable>
  );
};
