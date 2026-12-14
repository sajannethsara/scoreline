import { Text, type TextProps } from 'react-native';

import { useAppTheme, type AppTheme } from '../theme';

type Variant = keyof AppTheme['typography'];

type Props = TextProps & {
  variant?: Variant;
  muted?: boolean;
  color?: string;
};

/** Text that always uses theme typography and colours. */
export const AppText = ({ variant = 'body', muted, color, style, ...rest }: Props) => {
  const theme = useAppTheme();
  return (
    <Text
      {...rest}
      style={[
        theme.typography[variant],
        { color: color ?? (muted ? theme.colors.textMuted : theme.colors.text) },
        style,
      ]}
    />
  );
};
