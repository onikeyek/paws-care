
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

import ShiftCard from '../components/ShiftCard';
import PrimaryButton from '../components/PrimaryButton';

import { colors } from '../theme/colors';
import {
  typography,
  spacing,
  borderRadius,
  accessibility,
} from '../theme/typography';

// Generate a local date in YYYY-MM-DD format
function formatLocalDate(date) {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, '0');

  const day = String(
    date.getDate()
  ).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

// Generate the next seven calendar days
function generateWeekDates() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();

    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + index);

    return {
      id: formatLocalDate(date),

      dayName: date.toLocaleDateString('en-GB', {
        weekday: 'short',
      }),

      dayNumber: date.getDate(),

      fullDate: date.toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }),

      isToday: index === 0,
    };
  });
}

export default function ScheduleScreen({
  navigation,
  shifts,
  activeVolunteer,
}) {
  const [weekDates] = useState(generateWeekDates);

  const [selectedDate, setSelectedDate] =
    useState(weekDates[0].id);

  const [filter, setFilter] = useState('all');

  const selectedDay = weekDates.find(
    (date) => date.id === selectedDate
  );

  // Filter shifts by selected date
  const dailyShifts = shifts
    .filter((shift) => shift.date === selectedDate)
    .sort((a, b) =>
      a.startTime.localeCompare(b.startTime)
    );

  // Filter by the active volunteer if required
  const visibleShifts =
    filter === 'mine'
      ? dailyShifts.filter((shift) =>
          shift.assignedVolunteers.includes(
            activeVolunteer.id
          )
        )
      : dailyShifts;

  const openShift = (shiftId) => {
    navigation.navigate('ActivityDetails', {
      shiftId,
    });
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
        {/* Screen heading */}
        <View style={styles.section}>
          <Text
            style={styles.screenTitle}
            accessibilityRole="header"
          >
            Shift schedule
          </Text>

          <Text style={styles.secondaryText}>
            Find and manage your volunteer shifts.
          </Text>
        </View>

        {/* Active volunteer */}
        <View style={styles.profileCard}>
          <Ionicons
            name="person-circle-outline"
            size={32}
            color={colors.primary}
            accessible={false}
          />

          <View style={styles.profileText}>
            <Text style={styles.bodyMedium}>
              {activeVolunteer.name}
            </Text>

            <Text style={styles.secondaryText}>
              {activeVolunteer.role}
            </Text>
          </View>
        </View>

       {/* Seven-day date selector */}
<View style={styles.section}>
  <Text
    style={styles.sectionTitle}
    accessibilityRole="header"
  >
    Next 7 days
  </Text>

  <Text style={styles.secondaryText}>
    Swipe to view more dates
  </Text>

  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={true}
    contentContainerStyle={styles.dateList}
  >
            {weekDates.map((date) => {
              const selected =
                selectedDate === date.id;

              return (
                <Pressable
                  key={date.id}
                  onPress={() =>
                    setSelectedDate(date.id)
                  }
                  accessibilityRole="button"
                  accessibilityLabel={
                    date.isToday
                      ? `Today, ${date.fullDate}`
                      : date.fullDate
                  }
                  accessibilityState={{ selected }}
                  style={[
                    styles.dateButton,
                    selected &&
                      styles.selectedDateButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayName,
                      selected &&
                        styles.selectedDateText,
                    ]}
                  >
                    {date.dayName}
                  </Text>

                  <Text
                    style={[
                      styles.dayNumber,
                      selected &&
                        styles.selectedDateText,
                    ]}
                  >
                    {date.dayNumber}
                  </Text>

                  {date.isToday && (
                    <Text
                      style={[
                        styles.todayLabel,
                        selected &&
                          styles.selectedDateText,
                      ]}
                    >
                      Today
                    </Text>
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* All shifts and My shifts filters */}
        <View style={styles.filterContainer}>
          <Pressable
            onPress={() => setFilter('all')}
            accessibilityRole="button"
            accessibilityState={{
              selected: filter === 'all',
            }}
            style={[
              styles.filterButton,
              filter === 'all' &&
                styles.activeFilter,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                filter === 'all' &&
                  styles.activeFilterText,
              ]}
            >
              All shifts
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setFilter('mine')}
            accessibilityRole="button"
            accessibilityState={{
              selected: filter === 'mine',
            }}
            style={[
              styles.filterButton,
              filter === 'mine' &&
                styles.activeFilter,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                filter === 'mine' &&
                  styles.activeFilterText,
              ]}
            >
              My shifts
            </Text>
          </Pressable>
        </View>

        {/* Selected date and shift count */}
        <View style={styles.dateHeader}>
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            {selectedDay?.fullDate}
          </Text>

          <Text style={styles.secondaryText}>
            {visibleShifts.length}{' '}
            {visibleShifts.length === 1
              ? 'shift'
              : 'shifts'}
          </Text>
        </View>

        {/* Shift list */}
        <View style={styles.section}>
          {visibleShifts.length > 0 ? (
            visibleShifts.map((shift) => (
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
              <Ionicons
                name="calendar-outline"
                size={40}
                color={colors.primary}
                accessible={false}
              />

              <Text style={styles.emptyTitle}>
                {filter === 'mine'
                  ? 'No assigned shifts'
                  : 'No scheduled shifts'}
              </Text>

              <Text style={styles.emptyText}>
                {filter === 'mine'
                  ? 'You have no assigned shifts on this date.'
                  : 'There are no activities scheduled for this date.'}
              </Text>

              {filter === 'mine' && (
                <PrimaryButton
                  title="View all shifts"
                  variant="secondary"
                  onPress={() => setFilter('all')}
                />
              )}
            </View>
          )}
        </View>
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

  section: {
    gap: spacing.md,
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

  secondaryText: {
    ...typography.body,
    color: colors.textSecondary,
  },

  bodyMedium: {
    ...typography.bodyMedium,
    color: colors.text,
  },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    gap: spacing.md,
  },

  profileText: {
    flex: 1,
    gap: spacing.xs,
  },

  dateList: {
    gap: spacing.sm,
    paddingBottom: spacing.xs,
  },

  dateButton: {
    minWidth: 64,
    minHeight: 88,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    gap: spacing.xs,
  },

  selectedDateButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  dayName: {
    ...typography.body,
    color: colors.textSecondary,
  },

  dayNumber: {
    ...typography.sectionTitle,
    color: colors.text,
  },

  todayLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  selectedDateText: {
    color: colors.textInverse,
  },

  filterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.neutralLight,
    borderRadius: borderRadius.md,
    padding: spacing.xs,
    gap: spacing.xs,
  },

  filterButton: {
  flex: 1,
  minHeight: accessibility.minTouchTarget,
  minWidth: accessibility.minTouchTarget,
  alignItems: 'center',
  justifyContent: 'center',
  paddingVertical: spacing.sm,
  paddingHorizontal: spacing.md,
  borderRadius: borderRadius.sm,
},

  activeFilter: {
    backgroundColor: colors.primary,
  },

  filterText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  activeFilterText: {
    color: colors.textInverse,
  },

  dateHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },

  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.md,
  },

  emptyTitle: {
    ...typography.cardTitle,
    color: colors.text,
    textAlign: 'center',
  },

  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
