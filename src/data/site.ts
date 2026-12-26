export interface NavItem {
  label: string;
  to: string;
}

export const navigation: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Classes', to: '/classes' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Our Studio', to: '/studio' },
  { label: 'Contact', to: '/contact' },
];

export const studio = {
  name: 'Riverbend Yoga Studio',
  tagline: 'A welcoming local yoga studio for strength, calm, and everyday well-being.',
  phone: '(512) 555-0134',
  phoneHref: 'tel:+15125550134',
  email: 'hello@riverbendyoga.com',
  address: {
    line1: '1204 Willow Creek Road',
    line2: 'Austin, TX 78704',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=1204+Willow+Creek+Road+Austin+TX+78704',
  hours: [
    { days: 'Monday – Friday', hours: '6:30 AM – 8:30 PM' },
    { days: 'Saturday', hours: '8:00 AM – 2:00 PM' },
    { days: 'Sunday', hours: '9:00 AM – 1:00 PM' },
  ],
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/riverbendyoga' },
    { label: 'Facebook', href: 'https://www.facebook.com/riverbendyoga' },
  ],
};

export const benefits = [
  { id: 'strength', label: 'Build Strength' },
  { id: 'stress', label: 'Reduce Stress' },
  { id: 'flexibility', label: 'Improve Flexibility' },
  { id: 'calm', label: 'Find Calm' },
] as const;
