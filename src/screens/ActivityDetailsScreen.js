
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import StatusBadge from '../components/StatusBadge';
import PrimaryButton from '../components/PrimaryButton';
import { volunteers } from '../data/volunteers';

import { colors } from '../theme/colors';
import {
  typography,
  spacing,
  borderRadius,
} from '../theme/typography';

const activityIcons = {
  morning: 'sunny-outline',
  evening: 'moon-outline',
  vet: 'car-outline',
  adoption: 'heart-outline',
  fostering: 'paw-outline',
};

function InfoRow({ icon, text }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons
        name={icon}
        size={22}
        color={colors.textSecondary}
        accessible={false}
      />

      <Text style={styles.infoText}>
        {text}
      </Text>
    </View>
  );
}

function DetailField({ label, value }) {
  return (
    <View style={styles.detailField}>
      <Text style={styles.secondaryText}>
        {label}
      </Text>

      <Text style={styles.bodyMedium}>
        {value}
      </Text>
    </View>
  );
}

export default function ActivityDetailsScreen({
  route,
  navigation,
  shifts,
  activeVolunteer,
  onBook,
  onCancel,
}) {
  const { shiftId } = route.params;

  const shift = shifts.find(
    (item) => item.id === shiftId
  );

  if (!shift) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.screenTitle}>
            Activity not found
          </Text>

          <PrimaryButton
            title="Go back"
            onPress={() => navigation.goBack()}
          />
        </View>
      </SafeAreaView>
    );
  }

  const assignedCount =
    shift.assignedVolunteers.length;

  const remaining = Math.max(
    0,
    shift.capacity - assignedCount
  );

  const isFull = remaining === 0;

  const isBooked =
    shift.assignedVolunteers.includes(
      activeVolunteer.id
    );

  const needsTraining =
    shift.requiresMedication &&
    !activeVolunteer.medicationAuthorized;

  const needsDriver =
    shift.requiresDriver &&
    !activeVolunteer.canDrive;

  const isEligible =
    !needsTraining && !needsDriver;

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
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Request a booking
  const handleBooking = () => {
    const result = onBook(shift.id);

    Alert.alert(
      result.success
        ? 'Booking successful'
        : 'Booking unavailable',
      result.message
    );
  };

  // Request confirmation before cancellation
  const handleCancellation = () => {
    Alert.alert(
      'Cancel booking?',
      'Are you sure you want to cancel your assignment for this shift?',
      [
        {
          text: 'Keep booking',
          style: 'cancel',
        },
        {
          text: 'Cancel booking',
          style: 'destructive',
          onPress: () => {
            const result = onCancel(shift.id);

            Alert.alert(
              result.success
                ? 'Booking cancelled'
                : 'Cancellation unavailable',
              result.message
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['bottom', 'left', 'right']}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Activity overview */}
        <View style={styles.card}>
          <View style={styles.activityIcon}>
            <Ionicons
              name={
                activityIcons[shift.type] ||
                'calendar-outline'
              }
              size={32}
              color={colors.primary}
              accessible={false}
            />
          </View>

          <Text
            style={styles.screenTitle}
            accessibilityRole="header"
          >
            {shift.title}
          </Text>

          <InfoRow
            icon="calendar-outline"
            text={formattedDate}
          />

          <InfoRow
            icon="time-outline"
            text={
              `${shift.startTime} – ${shift.endTime}`
            }
          />

          <View style={styles.badges}>
            <StatusBadge
              status={isFull ? 'full' : 'unfilled'}
            />

            {isBooked && (
              <StatusBadge status="booked" />
            )}
          </View>

          <View style={styles.divider} />

          <View style={styles.capacityRow}>
            <Text style={styles.bodyMedium}>
              {assignedCount} of {shift.capacity}
              {' volunteers'}
            </Text>

            <Text style={styles.remainingText}>
              {remaining}{' '}
              {remaining === 1 ? 'place' : 'places'}
              {' left'}
            </Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${coverage}%` },
              ]}
            />
          </View>

          <Text style={styles.secondaryText}>
            Assigned:{' '}
            {assignedNames || 'No volunteers yet'}
          </Text>
        </View>

        {/* Activity responsibilities */}
        <View style={styles.section}>
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            Responsibilities
          </Text>

          <View style={styles.card}>
            <Text style={styles.bodyText}>
              {shift.responsibilities}
            </Text>
          </View>
        </View>

        {/* Cat care instructions */}
        <View style={styles.section}>
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            Cat care instructions
          </Text>

          {shift.catNotes.length > 0 ? (
            shift.catNotes.map((cat, index) => (
              <View
                key={`${cat.name}-${index}`}
                style={styles.catNoteCard}
              >
                <Ionicons
                  name="paw-outline"
                  size={26}
                  color={colors.warning}
                  accessible={false}
                />

                <View style={styles.flexContent}>
                  <Text style={styles.cardTitle}>
                    {cat.name}
                  </Text>

                  <Text style={styles.warningText}>
                    {cat.note}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.card}>
              <Text style={styles.secondaryText}>
                No special cat care instructions
                for this activity.
              </Text>
            </View>
          )}
        </View>

        {/* Veterinary appointment information */}
        {shift.vetDetails && (
          <View style={styles.section}>
            <Text
              style={styles.sectionTitle}
              accessibilityRole="header"
            >
              Veterinary appointment
            </Text>

            <View style={styles.card}>
              <DetailField
                label="Cat"
                value={shift.vetDetails.catName}
              />

              <View style={styles.divider} />

              <DetailField
                label="Carrier"
                value={shift.vetDetails.carrier}
              />

              <View style={styles.divider} />

              <DetailField
                label="Veterinary clinic"
                value={shift.vetDetails.clinic}
              />

              <View style={styles.divider} />

              <DetailField
                label="Clinic address"
                value={shift.vetDetails.address}
              />

              <View style={styles.divider} />

              <DetailField
                label="Appointment date"
                value={formattedDate}
              />

              <View style={styles.divider} />

              <DetailField
                label="Appointment time"
                value={
                  shift.vetDetails.appointmentTime
                }
              />
            </View>
          </View>
        )}

        {/* Eligibility requirements */}
        <View style={styles.section}>
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            Eligibility requirements
          </Text>

          <View style={styles.card}>
            <InfoRow
              icon="person-circle-outline"
              text={
                `${activeVolunteer.name} — ` +
                activeVolunteer.role
              }
            />

            {shift.requiresMedication && (
              <InfoRow
                icon="shield-checkmark-outline"
                text="Medication authorisation required"
              />
            )}

            {shift.requiresDriver && (
              <InfoRow
                icon="car-outline"
                text="Authorised driver required"
              />
            )}

            {!shift.requiresMedication &&
              !shift.requiresDriver && (
                <Text style={styles.bodyText}>
                  No special qualifications required.
                </Text>
              )}

            <View
              style={[
                styles.eligibilityBox,
                {
                  backgroundColor: isEligible
                    ? colors.successLight
                    : colors.errorLight,
                },
              ]}
            >
              <Ionicons
                name={
                  isEligible
                    ? 'checkmark-circle-outline'
                    : 'alert-circle-outline'
                }
                size={24}
                color={
                  isEligible
                    ? colors.success
                    : colors.error
                }
                accessible={false}
              />

              <View style={styles.flexContent}>
                <Text
                  style={[
                    styles.bodyMedium,
                    {
                      color: isEligible
                        ? colors.success
                        : colors.error,
                    },
                  ]}
                >
                  {isEligible
                    ? 'Qualification requirements met'
                    : needsTraining
                    ? 'Training required'
                    : 'Driver authorisation required'}
                </Text>

                <Text style={styles.bodyText}>
                  {isEligible
                    ? 'You meet the qualification requirements for this activity.'
                    : needsTraining
                    ? 'You are not authorised to administer medication independently.'
                    : 'This activity requires an authorised volunteer driver.'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Booking and cancellation controls */}
        <View style={styles.section}>
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            Booking
          </Text>

          {isBooked ? (
            <>
              <View style={styles.confirmedCard}>
                <Ionicons
                  name="checkmark-circle"
                  size={24}
                  color={colors.success}
                  accessible={false}
                />

                <Text style={styles.confirmedText}>
                  You are booked for this shift.
                </Text>
              </View>

              <PrimaryButton
                title="Cancel booking"
                icon="close-circle-outline"
                variant="danger"
                onPress={handleCancellation}
              />
            </>
          ) : (
            <>
              {isFull && (
                <Text style={styles.warningText}>
                  This shift has reached its
                  maximum capacity.
                </Text>
              )}

              <PrimaryButton
                title="Book shift"
                icon="calendar-outline"
                onPress={handleBooking}
              />
            </>
          )}

          <PrimaryButton
            title="Back to schedule"
            variant="secondary"
            onPress={() =>
              navigation.navigate('Main', {
                screen: 'Schedule',
              })
            }
          />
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

  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },

  activityIcon: {
    width: 64,
    height: 64,
    backgroundColor: colors.primaryLight,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  screenTitle: {
    ...typography.screenTitle,
    color: colors.text,
  },

  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.text,
  },

  cardTitle: {
    ...typography.cardTitle,
    color: colors.text,
  },

  bodyText: {
    ...typography.body,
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

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  infoText: {
    ...typography.body,
    color: colors.textSecondary,
    flex: 1,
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
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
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

  catNoteCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.warningLight,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },

  flexContent: {
    flex: 1,
    gap: spacing.xs,
  },

  warningText: {
    ...typography.body,
    color: colors.warning,
  },

  detailField: {
    gap: spacing.xs,
  },

  eligibilityBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },

  confirmedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.successLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },

  confirmedText: {
    ...typography.bodyMedium,
    color: colors.success,
    flex: 1,
  },
});
