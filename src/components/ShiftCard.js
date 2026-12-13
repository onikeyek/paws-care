
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import StatusBadge from './StatusBadge';
import { volunteers } from '../data/volunteers';
import { colors } from '../theme/colors';
import {
  typography,
  spacing,
  borderRadius,
  accessibility,
} from '../theme/typography';

const activityIcons = {
  morning: 'sunny-outline',
  evening: 'moon-outline',
  vet: 'car-outline',
  adoption: 'heart-outline',
  fostering: 'paw-outline',
};

export default function ShiftCard({
  shift,
  activeVolunteer,
  onPress,
  showDate = false,
}) {
  const assignedCount = shift.assignedVolunteers.length;

  const remaining = Math.max(
    0,
    shift.capacity - assignedCount
  );

  const isFull = remaining === 0;

  const isBooked = shift.assignedVolunteers.includes(
    activeVolunteer?.id
  );

  const needsTraining =
    shift.requiresMedication &&
    !activeVolunteer?.medicationAuthorized;

  const assignedNames = shift.assignedVolunteers
    .map((id) => {
      const volunteer = volunteers.find(
        (person) => person.id === id
      );

      return volunteer?.name || id;
    })
    .join(', ');

  const coverage = Math.min(
    100,
    (assignedCount / shift.capacity) * 100
  );

  const formattedDate = new Date(
    `${shift.date}T00:00:00`
  ).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint="Opens activity details"
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons
            name={
              activityIcons[shift.type] ||
              'calendar-outline'
            }
            size={26}
            color={colors.primary}
            accessible={false}
          />
        </View>

        <View style={styles.headerText}>
          <Text style={styles.title}>
            {shift.title}
          </Text>

          {showDate && (
            <Text style={styles.secondaryText}>
              {formattedDate}
            </Text>
          )}

          <Text style={styles.secondaryText}>
            {shift.startTime} – {shift.endTime}
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={22}
          color={colors.textSecondary}
          accessible={false}
        />
      </View>

      <View style={styles.badges}>
        <StatusBadge
          status={isFull ? 'full' : 'unfilled'}
        />

        {isBooked && (
          <StatusBadge status="booked" />
        )}

        {needsTraining && !isBooked && (
          <StatusBadge status="training" />
        )}
      </View>

      <View style={styles.divider} />

      <View style={styles.capacityRow}>
        <View style={styles.inlineRow}>
          <Ionicons
            name="people-outline"
            size={20}
            color={colors.textSecondary}
            accessible={false}
          />

          <Text style={styles.bodyText}>
            {assignedCount} of {shift.capacity} volunteers
          </Text>
        </View>

        <Text style={styles.remainingText}>
          {remaining} {remaining === 1 ? 'place' : 'places'} left
        </Text>
      </View>

      <View
        style={styles.progressTrack}
        accessible={false}
      >
        <View
          style={[
            styles.progressFill,
            { width: `${coverage}%` },
          ]}
        />
      </View>

      <Text style={styles.secondaryText}>
        Assigned: {assignedNames || 'No volunteers yet'}
      </Text>

      {shift.requiresMedication && (
        <View style={styles.inlineRow}>
          <Ionicons
            name="shield-checkmark-outline"
            size={20}
            color={colors.warning}
            accessible={false}
          />

          <Text style={styles.requirementText}>
            Medication authorisation required
          </Text>
        </View>
      )}

      {shift.requiresDriver && (
        <View style={styles.inlineRow}>
          <Ionicons
            name="car-outline"
            size={20}
            color={colors.warning}
            accessible={false}
          />

          <Text style={styles.requirementText}>
            Authorised driver required
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    minHeight: accessibility.minTouchTarget,
    minWidth: accessibility.minTouchTarget,
  },

  pressed: {
    opacity: 0.8,
    backgroundColor: colors.primaryLight,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerText: {
    flex: 1,
    gap: spacing.xs,
  },

  title: {
    ...typography.cardTitle,
    color: colors.text,
  },

  secondaryText: {
    ...typography.body,
    color: colors.textSecondary,
  },

  bodyText: {
    ...typography.body,
    color: colors.text,
    flexShrink: 1,
  },

  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
  },

  capacityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },

  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },

  remainingText: {
    ...typography.bodyMedium,
    color: colors.primary,
  },

  progressTrack: {
    height: 8,
    backgroundColor: colors.primaryLight,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
  },

  requirementText: {
    ...typography.body,
    color: colors.warning,
    flexShrink: 1,
  },
});
