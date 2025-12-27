// Demo-mode API client: returns static/mock data so the UI can run without a backend or tokens.
export const DEMO_MODE = true

export function setTokens(): void {
  // no-op in demo mode
}

export function clearTokens(): void {
  // no-op in demo mode
}

const demoUser = {
  id: 1,
  username: 'demo',
  name: 'Demo User',
  email: 'demo@example.com',
  height: 175,
  weight: 76,
  bodyFat: 18,
}

function fallbackImage(title: string, subtitle = '', color = '#1E63FF') {
  const svg = `
  <svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'>
    <defs>
      <linearGradient id='g' x1='0' x2='1'>
        <stop offset='0' stop-color='${color}' stop-opacity='0.14'/>
        <stop offset='1' stop-color='${color}' stop-opacity='0.05'/>
      </linearGradient>
    </defs>
    <rect width='100%' height='100%' fill='url(#g)' />
    <rect x='40' y='40' rx='18' ry='18' width='1120' height='720' fill='%23ffffff' opacity='0.72'/>
    <text x='60' y='120' font-family='Inter, Arial, sans-serif' font-size='38' fill='${color}' font-weight='800'>${title}</text>
    ${subtitle ? `<text x='60' y='170' font-family='Inter, Arial, sans-serif' font-size='20' fill='%2355606a'>${subtitle}</text>` : ''}
  </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const demoExercises = [
  {
    id: 'pushups',
    name: 'Push-ups',
    difficulty: 'Beginner',
    muscles: ['chest','triceps'],
    targetMuscles: ['Chest', 'Triceps'],
    type: 'Bodyweight',
    description: 'Bodyweight push-up',
    imageUrl: '/exercises/pushups.jpg',
    fallbackImage: fallbackImage('Push-ups', 'Bodyweight', '#1E63FF'),
  },
  {
    id: 'pullups',
    name: 'Pull-ups',
    difficulty: 'Intermediate',
    muscles: ['back','biceps'],
    targetMuscles: ['Back', 'Biceps'],
    type: 'Bodyweight',
    description: 'Pull from bar',
    imageUrl: '../../pullabs.jpg',
    fallbackImage: fallbackImage('Pull-ups', 'Back, Biceps', '#0CA789'),
  },
  {
    id: 'squats',
    name: 'Squats',
    difficulty: 'Beginner',
    muscles: ['legs'],
    targetMuscles: ['Quadriceps', 'Glutes'],
    type: 'Bodyweight',
    description: 'Bodyweight squat',
    imageUrl: '/exercises/pullups.jpg',
    fallbackImage: fallbackImage('Squats', 'Legs', '#F59E0B'),
  },
  {
    id: 'dips',
    name: 'Dips',
    difficulty: 'Intermediate',
    muscles: ['chest','triceps'],
    targetMuscles: ['Chest', 'Triceps'],
    type: 'Assisted/Weighted',
    description: 'Parallel bar dips',
    imageUrl: '/exercises/squats.jpg',
    fallbackImage: fallbackImage('Dips', 'Chest, Triceps', '#7C3AED'),
  },
  {
    id: 'plank',
    name: 'Plank',
    difficulty: 'Beginner',
    muscles: ['core'],
    targetMuscles: ['Core'],
    type: 'Isometric',
    description: 'Hold plank',
    imageUrl: '/exercises/dips.jpg',
    fallbackImage: fallbackImage('Plank', 'Core — Isometric', '#06B6D4'),
  },
  {
    id: 'legraises',
    name: 'Leg Raises',
    difficulty: 'Intermediate',
    muscles: ['core'],
    targetMuscles: ['Lower Abs'],
    type: 'Bodyweight',
    description: 'Hanging leg raises',
    imageUrl: '/exercises/legraises.jpg',
    fallbackImage: fallbackImage('Leg Raises', 'Lower Abs', '#EF4444'),
  },
]

const demoPlan = {
  id: 'localplan_demo1',
  splitName: '6-week Calisthenics Intro',
  splitType: 'Upper/Lower',
  workoutType: 'Calisthenics',
  daysPerWeek: 4,
  startDate: new Date().toISOString().slice(0,10),
  weeks: 6,
  days: [
    { day: 'Mon', exercises: ['pushups','plank','squats'] },
    { day: 'Tue', exercises: ['pullups','legraises'] },
    { day: 'Thu', exercises: ['pushups','dips','plank'] },
    { day: 'Sat', exercises: ['squats','pullups'] },
  ],
}

export const api = {
  // Auth
  signup: async (payload: any) => ({ accessToken: 'demo', refreshToken: 'demo', user: demoUser }),
  login: async (payload: any) => ({ accessToken: 'demo', refreshToken: 'demo', user: demoUser }),
  refresh: async () => ({ accessToken: 'demo', refreshToken: 'demo', user: demoUser }),
  logout: async () => null,

  // Users
  getUser: async (userId: number) => ({ ...demoUser, id: userId }),
  updateUser: async (userId: number, payload: any) => ({ ...demoUser, ...payload, id: userId }),

  // Plans
  listPlans: async (userId: number, query = '') => ({ plans: [demoPlan] }),
  createPlan: async (userId: number, payload: any) => ({ plan: { ...demoPlan, ...payload, id: `localplan_${Date.now()}` } }),
  getPlan: async (userId: number, planId: string) => ({
    id: planId,
    ...demoPlan,
    planForWeek: {
      days: demoPlan.days.map((d: any, idx: number) => ({
        dayNumber: idx + 1,
        dayOfWeek: d.day,
        exercises: d.exercises.map((exId: string) => {
          const found = demoExercises.find((e) => e.id === exId) || { id: exId, name: exId }
          return { id: found.id, name: found.name, sets: 3, reps: '8-12' }
        }),
      })),
    },
  }),
  deletePlan: async () => null,

  // Exercises & logging
  listExercises: async (params = '') => ({ exercises: demoExercises }),
  getExercise: async (exerciseId: string) => demoExercises.find((e) => e.id === exerciseId) || demoExercises[0],
  logExercise: async () => ({ success: true }),
  getExerciseHistory: async () => ({ history: [{ date: new Date().toISOString().slice(0,10), reps: 10, weight: null }] }),
  getExerciseProgress: async () => ({ progress: [{ week: 1, value: 10 }, { week: 2, value: 12 }] }),

  // Splits
  listSplits: async () => ({ splits: [{ id: 'upper_lower', name: 'Upper/Lower' }, { id: 'full_body', name: 'Full body' }] }),
  getSplit: async (splitId: string) => ({ split: { id: splitId, name: 'Demo split' } }),
}

export default api
