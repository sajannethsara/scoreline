import { Feather } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';

type Props = { icon: keyof typeof Feather.glyphMap; label: string; value: string };

export const InfoRow = ({ icon, label, value }: Props) => {
  const { colors, spacing, radius } = useAppTheme();
  return (
    <View style={[styles.row, { paddingVertical: spacing.sm }]} accessible accessibilityLabel={`${label}: ${value}`}>
      <View style={[styles.icon, { backgroundColor: colors.surfaceAlt, borderRadius: radius.md }]}>
        <Feather name={icon} size={18} color={colors.primary} />
      </View>
      <View style={{ marginLeft: spacing.md, flex: 1 }}>
        <AppText variant="caption" muted>
          {label}
        </AppText>
        <AppText>{value}</AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  icon: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
});
