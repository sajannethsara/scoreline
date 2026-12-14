import { Feather } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';

type Props = { tone: 'error' | 'info'; message: string };

export const Banner = ({ tone, message }: Props) => {
  const { colors, spacing, radius } = useAppTheme();
  const color = tone === 'error' ? colors.danger : colors.primary;
  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.row,
        { borderColor: color, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.lg },
      ]}
    >
      <Feather name={tone === 'error' ? 'alert-triangle' : 'info'} size={18} color={color} />
      <AppText variant="caption" color={color} style={[styles.text, { marginLeft: spacing.sm }]}>
        {message}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  text: { flex: 1 },
});
