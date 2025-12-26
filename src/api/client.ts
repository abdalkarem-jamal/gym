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

const demoExercises = [
  { id: 'pushups', name: 'Push-ups', difficulty: 'Beginner', muscles: ['chest','triceps'], description: 'Bodyweight push-up', thumbnail: '' },
  { id: 'pullups', name: 'Pull-ups', difficulty: 'Intermediate', muscles: ['back','biceps'], description: 'Pull from bar', thumbnail: '' },
  { id: 'squats', name: 'Squats', difficulty: 'Beginner', muscles: ['legs'], description: 'Bodyweight squat', thumbnail: '' },
  { id: 'dips', name: 'Dips', difficulty: 'Intermediate', muscles: ['chest','triceps'], description: 'Parallel bar dips', thumbnail: '' },
  { id: 'plank', name: 'Plank', difficulty: 'Beginner', muscles: ['core'], description: 'Hold plank', thumbnail: '' },
  { id: 'legraises', name: 'Leg Raises', difficulty: 'Intermediate', muscles: ['core'], description: 'Hanging leg raises', thumbnail: '' },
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
