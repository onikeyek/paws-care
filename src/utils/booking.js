
// Validate a booking request
export function validateBooking(shift, volunteer) {
  if (!shift) {
    return {
      success: false,
      message: 'Activity not found.',
    };
  }

  if (!volunteer) {
    return {
      success: false,
      message: 'Select a volunteer profile.',
    };
  }

  // Prevent duplicate bookings
  if (
    shift.assignedVolunteers.includes(volunteer.id)
  ) {
    return {
      success: false,
      message: 'Already booked.',
    };
  }

  // Prevent overbooking
  if (
    shift.assignedVolunteers.length >= shift.capacity
  ) {
    return {
      success: false,
      message: 'Shift is full.',
    };
  }

  // Check medication authorisation
  if (
    shift.requiresMedication &&
    !volunteer.medicationAuthorized
  ) {
    return {
      success: false,
      message: 'Training required.',
    };
  }

  // Check driver authorisation
  if (
    shift.requiresDriver &&
    !volunteer.canDrive
  ) {
    return {
      success: false,
      message: 'Driver authorisation required.',
    };
  }

  return {
    success: true,
    message: 'Booking permitted.',
  };
}

// Book a shift
export function bookShift(
  shifts,
  shiftId,
  volunteer
) {
  const shift = shifts.find(
    (item) => item.id === shiftId
  );

  const validation = validateBooking(
    shift,
    volunteer
  );

  // Return unchanged data if validation fails
  if (!validation.success) {
    return {
      ...validation,
      shifts,
    };
  }

  // Add the volunteer without mutating original data
  const updatedShifts = shifts.map((item) => {
    if (item.id !== shiftId) {
      return item;
    }

    return {
      ...item,
      assignedVolunteers: [
        ...item.assignedVolunteers,
        volunteer.id,
      ],
    };
  });

  return {
    success: true,
    message: 'You have successfully booked this shift.',
    shifts: updatedShifts,
  };
}

// Cancel an existing booking
export function cancelShift(
  shifts,
  shiftId,
  volunteer
) {
  const shift = shifts.find(
    (item) => item.id === shiftId
  );

  if (!shift) {
    return {
      success: false,
      message: 'Activity not found.',
      shifts,
    };
  }

  if (!volunteer) {
    return {
      success: false,
      message: 'Select a volunteer profile.',
      shifts,
    };
  }

  // Verify that the volunteer has an assignment
  if (
    !shift.assignedVolunteers.includes(volunteer.id)
  ) {
    return {
      success: false,
      message: 'You are not booked for this shift.',
      shifts,
    };
  }

  // Remove only the active volunteer
  const updatedShifts = shifts.map((item) => {
    if (item.id !== shiftId) {
      return item;
    }

    return {
      ...item,
      assignedVolunteers:
        item.assignedVolunteers.filter(
          (id) => id !== volunteer.id
        ),
    };
  });

  return {
    success: true,
    message: 'Your booking has been cancelled.',
    shifts: updatedShifts,
  };
}
