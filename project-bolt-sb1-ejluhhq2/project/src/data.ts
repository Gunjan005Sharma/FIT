export type View = 'dashboard' | 'workouts' | 'progress' | 'profile';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type Category = 'Strength' | 'Cardio' | 'Mobility' | 'HIIT' | 'Yoga';

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  muscle: string;
}

export interface Workout {
  id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  duration: number;
  calories: number;
  trainer: string;
  image: string;
  description: string;
  exercises: Exercise[];
  equipment: string[];
}

export interface StatCard {
  label: string;
  value: string;
  unit: string;
  delta: string;
  trend: 'up' | 'down' | 'flat';
  icon: string;
}

export interface ActivityDay {
  day: string;
  minutes: number;
  label: string;
}

export interface ProgressEntry {
  week: string;
  volume: number;
  duration: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  date?: string;
}

export const workouts: Workout[] = [
  {
    id: 'w1',
    title: 'Full Body Power',
    category: 'Strength',
    difficulty: 'Intermediate',
    duration: 45,
    calories: 380,
    trainer: 'Marcus Reid',
    image: 'https://images.pexels.com/photos/4720758/pexels-photo-4720758.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Compound movements targeting every major muscle group for maximum strength and hypertrophy.',
    exercises: [
      { name: 'Barbell Back Squat', sets: 4, reps: '6-8', rest: '2 min', muscle: 'Quads / Glutes' },
      { name: 'Bench Press', sets: 4, reps: '6-8', rest: '2 min', muscle: 'Chest / Triceps' },
      { name: 'Bent-Over Row', sets: 4, reps: '8-10', rest: '90 sec', muscle: 'Back / Biceps' },
      { name: 'Standing Overhead Press', sets: 3, reps: '8-10', rest: '90 sec', muscle: 'Shoulders' },
      { name: 'Romanian Deadlift', sets: 3, reps: '10-12', rest: '90 sec', muscle: 'Hamstrings' },
    ],
    equipment: ['Barbell', 'Bench', 'Rack'],
  },
  {
    id: 'w2',
    title: 'HIIT Inferno',
    category: 'HIIT',
    difficulty: 'Advanced',
    duration: 30,
    calories: 450,
    trainer: 'Elena Cruz',
    image: 'https://images.pexels.com/photos/3888405/pexels-photo-3888405.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'High-intensity intervals designed to torch calories and boost cardiovascular endurance.',
    exercises: [
      { name: 'Burpees', sets: 5, reps: '45 sec', rest: '15 sec', muscle: 'Full Body' },
      { name: 'Mountain Climbers', sets: 5, reps: '45 sec', rest: '15 sec', muscle: 'Core / Cardio' },
      { name: 'Jump Squats', sets: 5, reps: '45 sec', rest: '15 sec', muscle: 'Quads / Glutes' },
      { name: 'Kettlebell Swings', sets: 5, reps: '45 sec', rest: '15 sec', muscle: 'Posterior Chain' },
      { name: 'Plank Jacks', sets: 5, reps: '45 sec', rest: '15 sec', muscle: 'Core' },
    ],
    equipment: ['Kettlebell', 'Mat'],
  },
  {
    id: 'w3',
    title: 'Endurance Run',
    category: 'Cardio',
    difficulty: 'Beginner',
    duration: 40,
    calories: 320,
    trainer: 'Jake Morrison',
    image: 'https://images.pexels.com/photos/3764533/pexels-photo-3764533.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Steady-state cardio to build aerobic base and improve heart health.',
    exercises: [
      { name: 'Dynamic Warm-Up', sets: 1, reps: '5 min', rest: '—', muscle: 'Full Body' },
      { name: 'Steady Jog', sets: 1, reps: '30 min', rest: '—', muscle: 'Cardio' },
      { name: 'Cool Down Walk', sets: 1, reps: '5 min', rest: '—', muscle: 'Recovery' },
    ],
    equipment: ['Running Shoes'],
  },
  {
    id: 'w4',
    title: 'Core Crusher',
    category: 'Strength',
    difficulty: 'Intermediate',
    duration: 25,
    calories: 200,
    trainer: 'Elena Cruz',
    image: 'https://images.pexels.com/photos/6388452/pexels-photo-6388452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Targeted core training for stability, definition, and functional strength.',
    exercises: [
      { name: 'Hanging Leg Raises', sets: 3, reps: '12-15', rest: '60 sec', muscle: 'Lower Abs' },
      { name: 'Cable Crunches', sets: 3, reps: '15-20', rest: '60 sec', muscle: 'Upper Abs' },
      { name: 'Russian Twists', sets: 3, reps: '20/side', rest: '45 sec', muscle: 'Obliques' },
      { name: 'Plank Hold', sets: 3, reps: '60 sec', rest: '45 sec', muscle: 'Core Stability' },
      { name: 'Ab Wheel Rollouts', sets: 3, reps: '10-12', rest: '60 sec', muscle: 'Full Core' },
    ],
    equipment: ['Cable Machine', 'Mat'],
  },
  {
    id: 'w5',
    title: 'Flow & Restore',
    category: 'Yoga',
    difficulty: 'Beginner',
    duration: 35,
    calories: 150,
    trainer: 'Priya Sharma',
    image: 'https://images.pexels.com/photos/8436948/pexels-photo-8436948.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Gentle vinyasa flow followed by restorative poses to improve flexibility and reduce stress.',
    exercises: [
      { name: 'Sun Salutation A', sets: 3, reps: '5 breaths', rest: '0', muscle: 'Full Body' },
      { name: 'Warrior Sequence', sets: 2, reps: '8 breaths', rest: '0', muscle: 'Legs / Hips' },
      { name: 'Pigeon Pose', sets: 2, reps: '10 breaths', rest: '0', muscle: 'Hip Openers' },
      { name: 'Seated Forward Fold', sets: 1, reps: '15 breaths', rest: '0', muscle: 'Hamstrings' },
      { name: 'Savasana', sets: 1, reps: '5 min', rest: '0', muscle: 'Relaxation' },
    ],
    equipment: ['Yoga Mat'],
  },
  {
    id: 'w6',
    title: 'Deadlift Focus',
    category: 'Strength',
    difficulty: 'Advanced',
    duration: 50,
    calories: 420,
    trainer: 'Marcus Reid',
    image: 'https://images.pexels.com/photos/4720790/pexels-photo-4720790.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Posterior chain specialization session built around the conventional deadlift.',
    exercises: [
      { name: 'Conventional Deadlift', sets: 5, reps: '3-5', rest: '3 min', muscle: 'Posterior Chain' },
      { name: 'Deficit Deadlift', sets: 3, reps: '5', rest: '2 min', muscle: 'Hamstrings / Glutes' },
      { name: 'Barbell Good Mornings', sets: 3, reps: '8-10', rest: '90 sec', muscle: 'Hamstrings' },
      { name: 'Hip Thrusts', sets: 3, reps: '10-12', rest: '90 sec', muscle: 'Glutes' },
      { name: 'Cable Pull-Throughs', sets: 3, reps: '12-15', rest: '60 sec', muscle: 'Glutes / Hamstrings' },
    ],
    equipment: ['Barbell', 'Plates', 'Rack'],
  },
  {
    id: 'w7',
    title: 'Sprint Intervals',
    category: 'Cardio',
    difficulty: 'Intermediate',
    duration: 25,
    calories: 350,
    trainer: 'Jake Morrison',
    image: 'https://images.pexels.com/photos/2083500/pexels-photo-2083500.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Alternating sprint and recovery periods to build explosive speed and V02 max.',
    exercises: [
      { name: 'Warm-Up Jog', sets: 1, reps: '5 min', rest: '—', muscle: 'Full Body' },
      { name: 'Max Effort Sprint', sets: 8, reps: '30 sec', rest: '90 sec', muscle: 'Cardio' },
      { name: 'Recovery Walk', sets: 8, reps: '90 sec', rest: '0', muscle: 'Recovery' },
      { name: 'Cool Down', sets: 1, reps: '5 min', rest: '—', muscle: 'Recovery' },
    ],
    equipment: ['Running Shoes'],
  },
  {
    id: 'w8',
    title: 'Mobility Reset',
    category: 'Mobility',
    difficulty: 'Beginner',
    duration: 20,
    calories: 80,
    trainer: 'Priya Sharma',
    image: 'https://images.pexels.com/photos/4457912/pexels-photo-4457912.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Joint mobility and dynamic stretching routine for recovery and injury prevention.',
    exercises: [
      { name: 'Neck Circles', sets: 2, reps: '10/side', rest: '0', muscle: 'Neck' },
      { name: 'Shoulder Dislocates', sets: 2, reps: '10', rest: '0', muscle: 'Shoulders' },
      { name: 'Hip Circles', sets: 2, reps: '10/side', rest: '0', muscle: 'Hips' },
      { name: 'Cat-Cow Flow', sets: 2, reps: '10', rest: '0', muscle: 'Spine' },
      { name: 'World\'s Greatest Stretch', sets: 2, reps: '8/side', rest: '0', muscle: 'Full Body' },
    ],
    equipment: ['Mat'],
  },
];

export const stats: StatCard[] = [
  {
    label: 'Workouts This Week',
    value: '5',
    unit: 'sessions',
    delta: '+2 vs last week',
    trend: 'up',
    icon: 'Flame',
  },
  {
    label: 'Total Volume',
    value: '12,840',
    unit: 'lbs',
    delta: '+8.3%',
    trend: 'up',
    icon: 'Dumbbell',
  },
  {
    label: 'Active Minutes',
    value: '187',
    unit: 'min',
    delta: '+24 min',
    trend: 'up',
    icon: 'Timer',
  },
  {
    label: 'Calories Burned',
    value: '1,650',
    unit: 'kcal',
    delta: '+312',
    trend: 'up',
    icon: 'Zap',
  },
];

export const weeklyActivity: ActivityDay[] = [
  { day: 'Mon', minutes: 45, label: 'Strength' },
  { day: 'Tue', minutes: 0, label: 'Rest' },
  { day: 'Wed', minutes: 30, label: 'HIIT' },
  { day: 'Thu', minutes: 50, label: 'Strength' },
  { day: 'Fri', minutes: 0, label: 'Rest' },
  { day: 'Sat', minutes: 40, label: 'Cardio' },
  { day: 'Sun', minutes: 22, label: 'Mobility' },
];

export const progressData: ProgressEntry[] = [
  { week: 'W1', volume: 8200, duration: 120 },
  { week: 'W2', volume: 9100, duration: 145 },
  { week: 'W3', volume: 8800, duration: 130 },
  { week: 'W4', volume: 10500, duration: 165 },
  { week: 'W5', volume: 11200, duration: 178 },
  { week: 'W6', volume: 12840, duration: 187 },
];

export const achievements: Achievement[] = [
  {
    id: 'a1',
    title: 'First Sweat',
    description: 'Complete your first workout',
    icon: 'Trophy',
    unlocked: true,
    date: '2 weeks ago',
  },
  {
    id: 'a2',
    title: 'Week Warrior',
    description: 'Exercise 5 days in one week',
    icon: 'Sword',
    unlocked: true,
    date: '5 days ago',
  },
  {
    id: 'a3',
    title: 'Heavy Hitter',
    description: 'Lift over 10,000 lbs in a session',
    icon: 'Dumbbell',
    unlocked: true,
    date: '3 days ago',
  },
  {
    id: 'a4',
    title: 'Consistency King',
    description: '30-day workout streak',
    icon: 'Crown',
    unlocked: false,
  },
  {
    id: 'a5',
    title: 'Century Club',
    description: 'Complete 100 workouts',
    icon: 'Medal',
    unlocked: false,
  },
  {
    id: 'a6',
    title: 'Iron Will',
    description: 'Set a personal record on all major lifts',
    icon: 'Shield',
    unlocked: false,
  },
];

export const personalRecords = [
  { exercise: 'Back Squat', weight: '285', unit: 'lbs', date: 'Aug 12' },
  { exercise: 'Bench Press', weight: '205', unit: 'lbs', date: 'Aug 10' },
  { exercise: 'Deadlift', weight: '365', unit: 'lbs', date: 'Aug 14' },
  { exercise: 'Overhead Press', weight: '135', unit: 'lbs', date: 'Aug 8' },
];

export const trainers = [
  { name: 'Marcus Reid', specialty: 'Strength & Power', workouts: 24, image: 'https://images.pexels.com/photos/20594792/pexels-photo-20594792.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Elena Cruz', specialty: 'HIIT & Conditioning', workouts: 18, image: 'https://images.pexels.com/photos/2294400/pexels-photo-2294400.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Jake Morrison', specialty: 'Endurance & Cardio', workouts: 15, image: 'https://images.pexels.com/photos/3766211/pexels-photo-3766211.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Priya Sharma', specialty: 'Yoga & Mobility', workouts: 21, image: 'https://images.pexels.com/photos/4457912/pexels-photo-4457912.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];
