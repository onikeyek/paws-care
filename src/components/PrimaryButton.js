
import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import {
  typography,
  spacing,
  borderRadius,
  accessibility,
} from '../theme/typography';

export default function PrimaryButton({
  title,
  onPress,
  icon,
  variant = 'primary',
  disabled = false,
}) {
  const isSecondary = variant === 'secondary';
  const isDanger = variant === 'danger';

  const backgroundColor = disabled
    ? colors.disabled
    : isSecondary
    ? colors.surface
    : isDanger
    ? colors.error
    : colors.primary;

  const textColor = disabled
    ? colors.textSecondary
    : isSecondary
    ? colors.primary
    : colors.textInverse;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor,
          borderColor:
            isSecondary && !disabled
              ? colors.primary
              : backgroundColor,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={22}
          color={textColor}
          accessible={false}
        />
      )}

      <Text
        style={[
          styles.buttonText,
          { color: textColor },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: accessibility.minTouchTarget,
    minWidth: accessibility.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    gap: spacing.sm,
  },
  buttonText: {
    ...typography.button,
    textAlign: 'center',
    flexShrink: 1,
  },
});
