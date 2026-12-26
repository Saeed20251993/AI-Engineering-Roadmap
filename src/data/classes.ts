export type ClassLevel = 'All levels' | 'Beginner friendly' | 'Intermediate';

export interface YogaClass {
  id: string;
  name: string;
  level: ClassLevel;
  duration: string;
  summary: string;
  description: string;
  focus: string[];
}

export const yogaClasses: YogaClass[] = [
  {
    id: 'morning-flow',
    name: 'Morning Flow',
    level: 'All levels',
    duration: '60 minutes',
    summary: 'Wake the body gently and set an intention for the day.',
    description:
      'A steady, breath-led sequence that opens the spine and warms the shoulders and hips. We finish seated with a short meditation, so you leave calm rather than depleted.',
    focus: ['Spine', 'Shoulders', 'Breath'],
  },
  {
    id: 'restorative-yoga',
    name: 'Restorative Yoga',
    level: 'Beginner friendly',
    duration: '75 minutes',
    summary: 'Supported postures held long enough for the nervous system to let go.',
    description:
      'Bolsters, blankets and blocks support every shape, so nothing is asked of you but rest. The most requested class of the week, and the kindest place to start if you are tired.',
    focus: ['Rest', 'Recovery', 'Sleep'],
  },
  {
    id: 'gentle-yoga',
    name: 'Gentle Yoga',
    level: 'Beginner friendly',
    duration: '60 minutes',
    summary: 'Accessible movement for stiff mornings, recovery days and first-time students.',
    description:
      'We move slowly through foundational poses with clear cues and plenty of options. Chairs and props are always available, and no one is ever the only beginner in the room.',
    focus: ['Foundations', 'Balance', 'Flexibility'],
  },
  {
    id: 'vinyasa-flow',
    name: 'Vinyasa Flow',
    level: 'Intermediate',
    duration: '60 minutes',
    summary: 'Continuous, breath-linked movement that builds heat and strength.',
    description:
      'Expect sun salutations, standing balances and a playful peak pose, with regressions offered throughout. A little familiarity with the basic poses helps you settle in quickly.',
    focus: ['Strength', 'Cardio', 'Focus'],
  },
  {
    id: 'yoga-for-mobility',
    name: 'Yoga for Mobility',
    level: 'All levels',
    duration: '60 minutes',
    summary: 'Targeted joint work for hips, shoulders and spine.',
    description:
      'Long holds, controlled rotations and active stretching restore range of motion. Popular with runners, cyclists and anyone whose work keeps them at a desk.',
    focus: ['Hips', 'Joints', 'Posture'],
  },
  {
    id: 'slow-flow',
    name: 'Slow Flow',
    level: 'All levels',
    duration: '60 minutes',
    summary: 'A midday reset: flowing movement at half speed.',
    description:
      'Fewer poses, longer breaths, and time to feel what is actually happening. A comfortable bridge between a beginner class and a full vinyasa practice.',
    focus: ['Breath', 'Transition', 'Calm'],
  },
  {
    id: 'all-levels-yoga',
    name: 'All Levels Yoga',
    level: 'All levels',
    duration: '75 minutes',
    summary: 'The Saturday class where everyone practises together.',
    description:
      'A broad, generous sequence with layers of difficulty, so newcomers and long-time students share the same room. It closes with a long, unhurried savasana.',
    focus: ['Community', 'Strength', 'Stillness'],
  },
];

export const classLevels: ClassLevel[] = ['All levels', 'Beginner friendly', 'Intermediate'];
