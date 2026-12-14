import { StyleSheet, View } from 'react-native';

import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';

// Placeholder – implemented in its feature branch.
export const TeamDetailsScreen = () => {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.c, { backgroundColor: colors.background }]}>
      <AppText variant="title">Team details</AppText>
    </View>
  );
};

const styles = StyleSheet.create({ c: { flex: 1, alignItems: 'center', justifyContent: 'center' } });
