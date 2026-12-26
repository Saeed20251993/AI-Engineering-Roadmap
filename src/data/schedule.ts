export interface ScheduledClass {
  day: string;
  time: string;
  className: string;
  classId: string;
}

/** The weekly timetable shown on the home page and the schedule page. */
export const weeklySchedule: ScheduledClass[] = [
  { day: 'Monday', time: '7:00 AM', className: 'Morning Flow', classId: 'morning-flow' },
  { day: 'Monday', time: '6:00 PM', className: 'Restorative Yoga', classId: 'restorative-yoga' },
  { day: 'Tuesday', time: '12:00 PM', className: 'Gentle Yoga', classId: 'gentle-yoga' },
  { day: 'Wednesday', time: '7:00 AM', className: 'Vinyasa Flow', classId: 'vinyasa-flow' },
  { day: 'Thursday', time: '6:00 PM', className: 'Yoga for Mobility', classId: 'yoga-for-mobility' },
  { day: 'Friday', time: '12:00 PM', className: 'Slow Flow', classId: 'slow-flow' },
  { day: 'Saturday', time: '9:00 AM', className: 'All Levels Yoga', classId: 'all-levels-yoga' },
  { day: 'Sunday', time: '10:00 AM', className: 'Restorative Yoga', classId: 'restorative-yoga' },
];
