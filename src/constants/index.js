// Values mirror Django backend choices.

export const TIME_SLOTS = [
  { value: '08-10', label: '8 AM - 10 AM' },
  { value: '10-12', label: '10 AM - 12 PM' },
  { value: '12-14', label: '12 PM - 2 PM' },
  { value: '14-16', label: '2 PM - 4 PM' },
  { value: '16-18', label: '4 PM - 6 PM' },
  { value: '19-21', label: '7 PM - 9 PM' },
];

export const TRAINER_STATUS = [
  'Active',
  'Inactive',
];

export const FEE_STATUS = [
  'Completed',
  'Pending',
];

export const WORK_STATUS = [
  'Pending',
  'In Progress',
  'Completed',
];