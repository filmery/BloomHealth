// src/lib/db.ts
// All Firestore read/write helpers in one place

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  query,
  where,
  getDocs,
  orderBy,
  Timestamp,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'

// ─── Types ────────────────────────────────────────────────────

export type UserProfile = {
  uid: string
  name: string
  age: number
  height: number       // cm
  weight: number       // kg
  sex: 'male' | 'female' | 'other'
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
  goals: string[]
  conditions: string[]
  calorieTarget: number
  proteinTarget: number  // g
  waterTarget: number    // ml
  sleepTarget: number    // hours
  streakDays: number
  createdAt: Timestamp
}

export type MealLog = {
  id?: string
  uid: string
  name: string
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'drink'
  calories: number
  protein: number
  carbs: number
  fat: number
  date: string          // 'YYYY-MM-DD'
  createdAt: Timestamp
}

export type HydrationLog = {
  id?: string
  uid: string
  amountMl: number
  date: string
  createdAt: Timestamp
}

// ─── Profile ──────────────────────────────────────────────────

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, 'users', uid, 'profile', 'data'))
  return snap.exists() ? (snap.data() as UserProfile) : null
}

export async function saveUserProfile(uid: string, profile: Partial<UserProfile>) {
  await setDoc(doc(db, 'users', uid, 'profile', 'data'), {
    ...profile,
    uid,
    updatedAt: serverTimestamp(),
  }, { merge: true })
}

// ─── Calculate targets from profile data ──────────────────────

export function calculateTargets(data: {
  age: number
  weight: number
  height: number
  sex: string
  activityLevel: string
  goals: string[]
  conditions: string[]
}) {
  // Mifflin-St Jeor BMR
  const bmr = data.sex === 'female'
    ? 10 * data.weight + 6.25 * data.height - 5 * data.age - 161
    : 10 * data.weight + 6.25 * data.height - 5 * data.age + 5

  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  }

  let tdee = Math.round(bmr * (activityMultipliers[data.activityLevel] || 1.55))

  // Adjust for goals
  if (data.goals.includes('Lose fat')) tdee -= 300
  if (data.goals.includes('Gain muscle') || data.goals.includes('Gain weight')) tdee += 300

  // Water: 35ml per kg, adjust for conditions
  let waterMl = data.weight * 35
  if (data.conditions.includes('Dehydration prone')) waterMl += 500
  if (data.activityLevel === 'active' || data.activityLevel === 'very_active') waterMl += 500

  // Protein: 1.6–2g per kg depending on goals
  const proteinMultiplier =
    data.goals.includes('Gain muscle') ? 2.0
    : data.goals.includes('Lose fat') ? 1.8
    : 1.6

  return {
    calorieTarget: tdee,
    proteinTarget: Math.round(data.weight * proteinMultiplier),
    waterTarget: Math.round(waterMl / 100) * 100,  // round to nearest 100ml
    sleepTarget: 8,
  }
}

// ─── Meals ────────────────────────────────────────────────────

export async function addMeal(uid: string, meal: Omit<MealLog, 'id' | 'uid' | 'createdAt'>) {
  return addDoc(collection(db, 'users', uid, 'meals'), {
    ...meal,
    uid,
    createdAt: serverTimestamp(),
  })
}

export async function getMealsForDate(uid: string, date: string): Promise<MealLog[]> {
  const q = query(
    collection(db, 'users', uid, 'meals'),
    where('date', '==', date),
    orderBy('createdAt', 'asc')
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as MealLog))
}

// ─── Hydration ────────────────────────────────────────────────

export async function logWater(uid: string, amountMl: number, date: string) {
  return addDoc(collection(db, 'users', uid, 'hydration'), {
    uid,
    amountMl,
    date,
    createdAt: serverTimestamp(),
  })
}

export async function getWaterForDate(uid: string, date: string): Promise<number> {
  const q = query(
    collection(db, 'users', uid, 'hydration'),
    where('date', '==', date)
  )
  const snap = await getDocs(q)
  return snap.docs.reduce((total, d) => total + (d.data().amountMl || 0), 0)
}

// ─── Streak ───────────────────────────────────────────────────

export async function updateStreak(uid: string) {
  const profileRef = doc(db, 'users', uid, 'profile', 'data')
  const snap = await getDoc(profileRef)
  if (!snap.exists()) return
  const data = snap.data()
  const lastDate: string = data.lastActiveDate || ''
  const today = new Date().toISOString().split('T')[0]
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

  let streak = data.streakDays || 0
  if (lastDate === yesterday) streak += 1
  else if (lastDate !== today) streak = 1

  await updateDoc(profileRef, { streakDays: streak, lastActiveDate: today })
}

// ─── Utility ──────────────────────────────────────────────────

export function todayString(): string {
  return new Date().toISOString().split('T')[0]
}

export function getGreeting(): string {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}
