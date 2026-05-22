'use client'
// src/hooks/useBloom.ts
// All data-fetching hooks in one file

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/lib/AuthContext'
import {
  getUserProfile,
  getMealsForDate,
  getWaterForDate,
  addMeal,
  logWater,
  todayString,
  MealLog,
  UserProfile,
} from '@/lib/db'

// ─── Profile hook ─────────────────────────────────────────────

export function useProfile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) { setLoading(false); return }
    getUserProfile(user.uid).then((p) => {
      setProfile(p)
      setLoading(false)
    })
  }, [user])

  return { profile, loading, setProfile }
}

// ─── Today's nutrition hook ───────────────────────────────────

export function useTodayNutrition() {
  const { user } = useAuth()
  const [meals, setMeals]   = useState<MealLog[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    if (!user) return
    const data = await getMealsForDate(user.uid, todayString())
    setMeals(data)
    setLoading(false)
  }, [user])

  useEffect(() => { load() }, [load])

  const totalCalories = meals.reduce((s, m) => s + m.calories, 0)
  const totalProtein  = meals.reduce((s, m) => s + m.protein, 0)
  const totalCarbs    = meals.reduce((s, m) => s + m.carbs, 0)
  const totalFat      = meals.reduce((s, m) => s + m.fat, 0)

  const logMeal = async (meal: Omit<MealLog, 'id' | 'uid' | 'createdAt'>) => {
    if (!user) return
    await addMeal(user.uid, meal)
    await load()
  }

  return { meals, loading, totalCalories, totalProtein, totalCarbs, totalFat, logMeal, reload: load }
}

// ─── Today's water hook ───────────────────────────────────────

export function useTodayWater() {
  const { user }     = useAuth()
  const [waterMl, setWaterMl] = useState(0)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    if (!user) return
    const total = await getWaterForDate(user.uid, todayString())
    setWaterMl(total)
    setLoading(false)
  }, [user])

  useEffect(() => { load() }, [load])

  const addWater = async (ml: number) => {
    if (!user) return
    await logWater(user.uid, ml, todayString())
    setWaterMl(prev => prev + ml)
  }

  return { waterMl, loading, addWater }
}

// ─── Recommendations generator ────────────────────────────────

export function useRecommendations(
  profile: UserProfile | null,
  calories: number,
  protein: number,
  waterMl: number
) {
  if (!profile) return []

  const recs: { color: string; text: string }[] = []

  const waterPct = waterMl / profile.waterTarget
  if (waterPct < 0.5) {
    recs.push({ color: '#7AAFC8', text: "You're less than halfway to your water goal. Try a glass with your next meal." })
  } else if (waterPct < 0.8) {
    recs.push({ color: '#7AAFC8', text: "Hydration is looking good — keep it up through the afternoon." })
  }

  const proteinPct = protein / profile.proteinTarget
  if (proteinPct < 0.5) {
    recs.push({ color: '#7BAA78', text: "Protein is a bit low today. Eggs, yogurt, or a handful of nuts can help." })
  }

  const calPct = calories / profile.calorieTarget
  if (calPct > 0.9) {
    recs.push({ color: '#D4917A', text: "You're close to your calorie goal — light snacks only for the rest of the day." })
  } else if (calPct < 0.3 && new Date().getHours() > 14) {
    recs.push({ color: '#D4917A', text: "Calorie intake looks low for this time of day — make sure you're eating enough." })
  }

  if (recs.length === 0) {
    recs.push({ color: '#7BAA78', text: "You're doing great today. Keep listening to your body." })
  }

  return recs
}
