import { Feather } from '@expo/vector-icons';
import { forwardRef, useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { useAppTheme } from '../theme';
import { AppText } from './AppText';
import { IconButton } from './IconButton';

type Props = TextInputProps & {
  label: string;
  error?: string;
  icon?: keyof typeof Feather.glyphMap;
  secure?: boolean;
};

export const TextField = forwardRef<TextInput, Props>(
  ({ label, error, icon, secure, style, ...rest }, ref) => {
    const { colors, spacing, radius, layout, typography } = useAppTheme();
    const [hidden, setHidden] = useState(true);
    const borderColor = error ? colors.danger : colors.border;

    return (
      <View style={{ marginBottom: spacing.md }}>
        <AppText variant="label" style={{ marginBottom: spacing.xs }}>
          {label}
        </AppText>
        <View
          style={[
            styles.inputRow,
            {
              minHeight: layout.minTouchTarget + 4,
              borderColor,
              borderRadius: radius.md,
              backgroundColor: colors.surface,
              paddingLeft: spacing.md,
            },
          ]}
        >
          {icon ? <Feather name={icon} size={18} color={colors.textMuted} /> : null}
          <TextInput
            ref={ref}
            accessibilityLabel={label}
            placeholderTextColor={colors.textMuted}
            secureTextEntry={secure ? hidden : false}
            autoCapitalize="none"
            style={[
              styles.input,
              typography.body,
              { color: colors.text, paddingHorizontal: spacing.sm },
              style,
            ]}
            {...rest}
          />
          {secure ? (
            <IconButton
              icon={hidden ? 'eye' : 'eye-off'}
              accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
              onPress={() => setHidden((h) => !h)}
              color={colors.textMuted}
              size={18}
            />
          ) : null}
        </View>
        {error ? (
          <View style={[styles.errorRow, { marginTop: spacing.xs }]} accessibilityLiveRegion="polite">
            <Feather name="alert-circle" size={14} color={colors.danger} />
            <AppText variant="caption" color={colors.danger} style={{ marginLeft: spacing.xs }}>
              {error}
            </AppText>
          </View>
        ) : null}
      </View>
    );
  },
);

TextField.displayName = 'TextField';

const styles = StyleSheet.create({
  inputRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  input: { flex: 1, paddingVertical: 10 },
  errorRow: { flexDirection: 'row', alignItems: 'center' },
});
