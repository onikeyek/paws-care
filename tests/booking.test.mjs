
import assert from 'node:assert/strict';
import test from 'node:test';
import { bookShift } from '../src/utils/booking.js';
import { shifts } from '../src/data/shifts.js';
import { volunteers } from '../src/data/volunteers.js';

test('R7 - Duplicate booking prevention', () => {
  const anna = volunteers.find(
    (person) => person.id === 'P2'
  );

  const shift = shifts.find(
    (item) => item.id === 'S01'
  );

  const originalAssignments = [
    ...shift.assignedVolunteers,
  ];

  const result = bookShift(
    shifts,
    shift.id,
    anna
  );

  assert.equal(result.success, false);
  assert.equal(result.message, 'Already booked.');

  const updatedShift = result.shifts.find(
    (item) => item.id === shift.id
  );

  assert.deepEqual(
    updatedShift.assignedVolunteers,
    originalAssignments
  );
});
