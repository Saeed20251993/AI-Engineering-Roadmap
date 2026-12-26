export interface Teacher {
  name: string;
  role: string;
  initials: string;
  focus: string;
  bio: string;
  email: string;
}

export const teachers: Teacher[] = [
  {
    name: 'Maya Ellison',
    role: 'Founder & Lead Teacher',
    initials: 'ME',
    focus: 'Vinyasa · Breathwork',
    bio: 'Opened Riverbend in 2016 after a decade of teaching in studios across Texas. Leads the morning flow and teacher training.',
    email: 'maya@riverbendyoga.com',
  },
  {
    name: 'Daniel Okafor',
    role: 'Restorative & Yin',
    initials: 'DO',
    focus: 'Rest · Recovery',
    bio: 'A former physiotherapist who brings a calm, anatomical eye to slow practice. Teaches the Monday evening restorative class.',
    email: 'daniel@riverbendyoga.com',
  },
  {
    name: 'Priya Raman',
    role: 'Mobility & Anatomy',
    initials: 'PR',
    focus: 'Mobility · Posture',
    bio: 'Works with runners and desk-bound shoulders. Her Thursday mobility class is built around joint health rather than flexibility for its own sake.',
    email: 'priya@riverbendyoga.com',
  },
  {
    name: 'Jules Whitaker',
    role: 'Beginners & Gentle Yoga',
    initials: 'JW',
    focus: 'Foundations · Accessibility',
    bio: 'Specialises in first-time students and adaptive practice, with a warm, unhurried teaching style that keeps the room at ease.',
    email: 'jules@riverbendyoga.com',
  },
];

export const studioValues = [
  {
    title: 'Small classes',
    body: 'Twelve mats, never more. Every teacher can see every student, offer a modification, and remember your name.',
    icon: 'lotus' as const,
  },
  {
    title: 'Experienced guidance',
    body: 'All of our teachers are certified, insured and trained in adaptations for injury, pregnancy and limited mobility.',
    icon: 'stones' as const,
  },
  {
    title: 'A room that feels calm',
    body: 'Natural light, warm wood, plants and no mirrors. A space designed to quiet the mind rather than perform in it.',
    icon: 'leaf' as const,
  },
];

export const studioAmenities = [
  'Mats, bolsters, blocks and blankets provided',
  'Changing rooms and two showers',
  'Filtered water and herbal tea',
  'Free two-hour parking behind the studio',
  'First class free for local residents',
];
