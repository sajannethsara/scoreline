import { Feather } from '@expo/vector-icons';
import { Pressable } from 'react-native';

import { useAppTheme } from '../theme';

type Props = {
  icon: keyof typeof Feather.glyphMap;
  onPress: () => void;
  accessibilityLabel: string;
  color?: string;
  size?: number;
  testID?: string;
};

/** Icon-only button with a guaranteed 44x44pt touch target. */
export const IconButton = ({ icon, onPress, accessibilityLabel, color, size = 22, testID }: Props) => {
  const { colors, layout } = useAppTheme();
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={6}
      style={({ pressed }) => ({
        width: layout.minTouchTarget,
        height: layout.minTouchTarget,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <Feather name={icon} size={size} color={color ?? colors.text} />
    </Pressable>
  );
};
