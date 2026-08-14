import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { colors, radius } from '../theme';
interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'filled' | 'outlined' | 'text' | 'danger';
  style?: ViewStyle;
  accessibilityLabel?: string;
}
export function PrimaryButton({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'filled',
  style,
  accessibilityLabel,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'filled'
          ? styles.filled
          : variant === 'outlined'
          ? styles.outlined
          : variant === 'danger'
          ? styles.dangerBorder
          : undefined,
        (pressed || disabled) && styles.dim,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'filled' ? colors.white : colors.primary} />
      ) : (
        <Text
          style={[
            styles.label,
            variant === 'filled' && styles.white,
            variant === 'danger' && styles.dangerText,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: radius.button,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  filled: { backgroundColor: colors.primary },
  outlined: { borderWidth: 1, borderColor: colors.primary },
  dangerBorder: { borderWidth: 1, borderColor: colors.danger },
  label: { fontSize: 15, fontWeight: '700', color: colors.primary },
  white: { color: colors.white },
  dangerText: { color: colors.danger },
  dim: { opacity: 0.55 },
});
