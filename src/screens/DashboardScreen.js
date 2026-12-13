
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { volunteers } from '../data/volunteers';
import ShiftCard from '../components/ShiftCard';
import PrimaryButton from '../components/PrimaryButton';

import { colors } from '../theme/colors';
import {
  typography,
  spacing,
  borderRadius,
  accessibility,
} from '../theme/typography';

function StatCard({
  label,
  value,
  icon,
  warning = false,
}) {
  return (
    <View
      style={[
        styles.statCard,
        {
          backgroundColor: warning
            ? colors.warningLight
            : colors.primaryLight,
        },
      ]}
    >
      <Ionicons
        name={icon}
        size={24}
        color={
          warning ? colors.warning : colors.primary
        }
        accessible={false}
      />

      <Text
        style={[
          styles.statValue,
          {
            color: warning
              ? colors.warning
              : colors.primaryDark,
          },
        ]}
      >
        {value}
      </Text>

      <Text style={styles.statLabel}>
        {label}
      </Text>
    </View>
  );
}

export default function DashboardScreen({
  navigation,
  shifts,
  activeVolunteer,
  setActiveVolunteer,
}) {
  const [profileExpanded, setProfileExpanded] =
    useState(false);

  const sortedShifts = [...shifts].sort((a, b) =>
    `${a.date}T${a.startTime}`.localeCompare(
      `${b.date}T${b.startTime}`
    )
  );

  const myShifts = sortedShifts.filter((shift) =>
    shift.assignedVolunteers.includes(
      activeVolunteer.id
    )
  );

  const unfilledShifts = sortedShifts.filter(
    (shift) =>
      shift.assignedVolunteers.length <
      shift.capacity
  );

  const fullyStaffedShifts = sortedShifts.filter(
    (shift) =>
      shift.assignedVolunteers.length >=
      shift.capacity
  );

  const nextShift = myShifts.find(
    (shift) =>
      new Date(
        `${shift.date}T${shift.startTime}:00`
      ) >= new Date()
  );

  const upcomingUnfilled = unfilledShifts.filter(
    (shift) =>
      new Date(
        `${shift.date}T${shift.endTime}:00`
      ) >= new Date()
  );

  const openShift = (shiftId) => {
    navigation.navigate('ActivityDetails', {
      shiftId,
    });
  };

  const openSchedule = () => {
    navigation.navigate('Schedule');
  };

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* App branding */}
        <View style={styles.brandRow}>
          <View style={styles.logo}>
            <Ionicons
              name="paw"
              size={26}
              color={colors.textInverse}
              accessible={false}
            />
          </View>

          <View style={styles.brandText}>
            <Text style={styles.brandTitle}>
              Paws & Care
            </Text>

            <Text style={styles.secondaryText}>
              Volunteer scheduling
            </Text>
          </View>
        </View>

        {/* Welcome message */}
        <View style={styles.section}>
          <Text
            style={styles.screenTitle}
            accessibilityRole="header"
          >
            Hello, {activeVolunteer.name}!
          </Text>

          <Text style={styles.secondaryText}>
            Here's what's happening at the shelter.
          </Text>
        </View>

        {/* Volunteer profile selector */}
        <View style={styles.profileCard}>
          <Text style={styles.secondaryText}>
            Active volunteer
          </Text>

          <Pressable
            onPress={() =>
              setProfileExpanded(!profileExpanded)
            }
            accessibilityRole="button"
            accessibilityLabel={
              `Active volunteer: ${activeVolunteer.name}, ` +
              activeVolunteer.role
            }
            accessibilityState={{
              expanded: profileExpanded,
            }}
            style={styles.profileRow}
          >
            <Ionicons
              name="person-circle-outline"
              size={36}
              color={colors.primary}
              accessible={false}
            />

            <View style={styles.profileText}>
              <Text style={styles.cardTitle}>
                {activeVolunteer.name}
              </Text>

              <Text style={styles.secondaryText}>
                {activeVolunteer.role}
              </Text>
            </View>

            <Ionicons
              name={
                profileExpanded
                  ? 'chevron-up'
                  : 'chevron-down'
              }
              size={22}
              color={colors.textSecondary}
              accessible={false}
            />
          </Pressable>

          {profileExpanded && (
            <View style={styles.profileOptions}>
              {volunteers.map((volunteer) => {
                const selected =
                  volunteer.id ===
                  activeVolunteer.id;

                return (
                  <Pressable
                    key={volunteer.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => {
                      setActiveVolunteer(volunteer);
                      setProfileExpanded(false);
                    }}
                    style={[
                      styles.profileOption,
                      selected &&
                        styles.selectedProfile,
                    ]}
                  >
                    <View style={styles.profileText}>
                      <Text style={styles.bodyMedium}>
                        {volunteer.name}
                      </Text>

                      <Text
                        style={styles.secondaryText}
                      >
                        {volunteer.role}
                      </Text>
                    </View>

                    {selected && (
                      <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color={colors.primary}
                        accessible={false}
                      />
                    )}
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>

        {/* Next assigned shift */}
        <View style={styles.section}>
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            Your next shift
          </Text>

          {nextShift ? (
            <Pressable
              onPress={() => openShift(nextShift.id)}
              accessibilityRole="button"
              accessibilityHint="Opens activity details"
              style={styles.nextShiftCard}
            >
              <View style={styles.inlineRow}>
                <Ionicons
                  name="calendar-outline"
                  size={24}
                  color={colors.textInverse}
                  accessible={false}
                />

                <Text style={styles.whiteBody}>
                  Your upcoming assignment
                </Text>
              </View>

              <Text style={styles.whiteTitle}>
                {nextShift.title}
              </Text>

              <Text style={styles.whiteBody}>
                {new Date(
                  `${nextShift.date}T00:00:00`
                ).toLocaleDateString('en-GB', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'short',
                })}
              </Text>

              <Text style={styles.whiteBody}>
                {nextShift.startTime} – {nextShift.endTime}
              </Text>

              <View style={styles.lightDivider} />

              <View style={styles.detailsRow}>
                <Text style={styles.whiteBody}>
                  View activity details
                </Text>

                <Ionicons
                  name="chevron-forward"
                  size={22}
                  color={colors.textInverse}
                  accessible={false}
                />
              </View>
            </Pressable>
          ) : (
            <View style={styles.emptyCard}>
              <Ionicons
                name="calendar-outline"
                size={32}
                color={colors.primary}
                accessible={false}
              />

              <Text style={styles.cardTitle}>
                No upcoming shifts
              </Text>

              <Text style={styles.secondaryText}>
                Explore the schedule to find an
                available activity.
              </Text>

              <PrimaryButton
                title="Find a shift"
                onPress={openSchedule}
                variant="secondary"
              />
            </View>
          )}
        </View>

        {/* Weekly statistics */}
        <View style={styles.section}>
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            Weekly overview
          </Text>

          <View style={styles.statsRow}>
            <StatCard
              label="Total shifts"
              value={shifts.length}
              icon="calendar-outline"
            />

            <StatCard
              label="Unfilled shifts"
              value={unfilledShifts.length}
              icon="alert-circle-outline"
              warning
            />
          </View>

          <View style={styles.statsRow}>
            <StatCard
              label="Fully staffed"
              value={fullyStaffedShifts.length}
              icon="people-outline"
            />

            <StatCard
              label="My shifts"
              value={myShifts.length}
              icon="checkmark-circle-outline"
            />
          </View>
        </View>

        {/* Upcoming unfilled shifts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text
              style={styles.sectionTitle}
              accessibilityRole="header"
            >
              Unfilled shifts
            </Text>

            <Pressable
              onPress={openSchedule}
              accessibilityRole="button"
              accessibilityLabel="View all shifts"
              style={styles.viewAllButton}
            >
              <Text style={styles.linkText}>
                View all
              </Text>
            </Pressable>
          </View>

          {upcomingUnfilled.length > 0 ? (
            upcomingUnfilled
              .slice(0, 3)
              .map((shift) => (
                <ShiftCard
                  key={shift.id}
                  shift={shift}
                  activeVolunteer={activeVolunteer}
                  showDate
                  onPress={() => openShift(shift.id)}
                />
              ))
          ) : (
            <View style={styles.emptyCard}>
              <Text style={styles.cardTitle}>
                No upcoming unfilled shifts
              </Text>

              <Text style={styles.secondaryText}>
                All upcoming shifts are fully staffed.
              </Text>
            </View>
          )}
        </View>

        <PrimaryButton
          title="View full schedule"
          icon="calendar-outline"
          onPress={openSchedule}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.xl,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },

  logo: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  brandText: {
    flex: 1,
  },

  brandTitle: {
    ...typography.cardTitle,
    color: colors.text,
  },

  screenTitle: {
    ...typography.screenTitle,
    color: colors.text,
  },

  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.text,
    flexShrink: 1,
  },

  cardTitle: {
    ...typography.cardTitle,
    color: colors.text,
  },

  bodyMedium: {
    ...typography.bodyMedium,
    color: colors.text,
  },

  secondaryText: {
    ...typography.body,
    color: colors.textSecondary,
  },

  section: {
    gap: spacing.md,
  },

  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.sm,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: accessibility.minTouchTarget,
    minWidth: accessibility.minTouchTarget,
    gap: spacing.md,
  },

  profileText: {
    flex: 1,
    gap: spacing.xs,
  },

  profileOptions: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    gap: spacing.xs,
  },

  profileOption: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: accessibility.minTouchTarget,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },

  selectedProfile: {
    backgroundColor: colors.primaryLight,
  },

  nextShiftCard: {
  backgroundColor: colors.primary,
  borderRadius: borderRadius.lg,
  padding: spacing.lg,
  gap: spacing.sm,
  minHeight: accessibility.minTouchTarget,
  minWidth: accessibility.minTouchTarget,
},

  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  whiteTitle: {
    ...typography.cardTitle,
    color: colors.textInverse,
  },

  whiteBody: {
    ...typography.body,
    color: colors.textInverse,
    flexShrink: 1,
  },

  lightDivider: {
    height: 1,
    backgroundColor: '#719582',
    marginVertical: spacing.xs,
  },

  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    minHeight: accessibility.minTouchTarget,
  },

  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },

  statCard: {
    flex: 1,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },

  statValue: {
    ...typography.statistic,
  },

  statLabel: {
    ...typography.body,
    color: colors.text,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },

  viewAllButton: {
    minHeight: accessibility.minTouchTarget,
    minWidth: accessibility.minTouchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },

  linkText: {
    ...typography.bodyMedium,
    color: colors.primary,
  },

  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
});
