
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import {
  typography,
  spacing,
  borderRadius,
} from '../theme/typography';

const statusConfig = {
  available: {
    label: 'Available',
    icon: 'checkmark-circle-outline',
    background: colors.successLight,
    color: colors.success,
  },
  unfilled: {
    label: 'Unfilled',
    icon: 'alert-circle-outline',
    background: colors.warningLight,
    color: colors.warning,
  },
  full: {
    label: 'Full',
    icon: 'people-outline',
    background: colors.neutralLight,
    color: colors.neutral,
  },
  training: {
    label: 'Training required',
    icon: 'shield-outline',
    background: colors.errorLight,
    color: colors.error,
  },
  booked: {
    label: 'Your shift',
    icon: 'calendar-outline',
    background: colors.primaryLight,
    color: colors.primaryDark,
  },
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status];

  if (!config) return null;

  return (
    <View
      accessible
      accessibilityLabel={config.label}
      style={[
        styles.badge,
        { backgroundColor: config.background },
      ]}
    >
      <Ionicons
        name={config.icon}
        size={18}
        color={config.color}
        accessible={false}
      />

      <Text
        style={[
          styles.label,
          { color: config.color },
        ]}
      >
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    maxWidth: '100%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  label: {
    ...typography.bodyMedium,
    flexShrink: 1,
  },
});
