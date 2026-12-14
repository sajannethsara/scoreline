import { Feather } from '@expo/vector-icons';
import { StyleSheet, TextInput, View } from 'react-native';

import { IconButton } from '../../../components';
import { useAppTheme } from '../../../theme';

type Props = { value: string; onChangeText: (v: string) => void };

export const SearchBar = ({ value, onChangeText }: Props) => {
  const { colors, spacing, radius, layout, typography } = useAppTheme();
  return (
    <View
      style={[
        styles.row,
        {
          minHeight: layout.minTouchTarget + 4,
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: radius.md,
          paddingLeft: spacing.md,
          marginHorizontal: spacing.lg,
        },
      ]}
    >
      <Feather name="search" size={18} color={colors.textMuted} />
      <TextInput
        testID="team-search"
        value={value}
        onChangeText={onChangeText}
        placeholder="Search any team (e.g. Arsenal)"
        placeholderTextColor={colors.textMuted}
        accessibilityLabel="Search teams"
        autoCorrect={false}
        returnKeyType="search"
        style={[styles.input, typography.body, { color: colors.text, marginLeft: spacing.sm }]}
      />
      {value ? (
        <IconButton icon="x" accessibilityLabel="Clear search" onPress={() => onChangeText('')} size={18} />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  input: { flex: 1, paddingVertical: 10 },
});
