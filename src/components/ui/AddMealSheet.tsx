'use client'
// src/components/ui/AddMealSheet.tsx
// Simple food logger — estimates macros from common foods

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MealLog } from '@/lib/db'

type MealType = MealLog['mealType']

const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack', 'drink']

// Very basic food estimations — replace with a food API (Nutritionix, USDA) for production
const FOOD_ESTIMATES: Record<string, { calories: number; protein: number; carbs: number; fat: number }> = {
  'egg':           { calories: 78,  protein: 6,  carbs: 1,  fat: 5 },
  'eggs':          { calories: 156, protein: 12, carbs: 1,  fat: 10 },
  '2 eggs':        { calories: 156, protein: 12, carbs: 1,  fat: 10 },
  'rice':          { calories: 206, protein: 4,  carbs: 45, fat: 0 },
  'chicken':       { calories: 239, protein: 30, carbs: 0,  fat: 12 },
  'chicken rice':  { calories: 420, protein: 32, carbs: 42, fat: 12 },
  'milk':          { calories: 149, protein: 8,  carbs: 12, fat: 8 },
  'banana':        { calories: 105, protein: 1,  carbs: 27, fat: 0 },
  'toast':         { calories: 79,  protein: 3,  carbs: 15, fat: 1 },
  'coffee':        { calories: 5,   protein: 0,  carbs: 1,  fat: 0 },
  'latte':         { calories: 190, protein: 7,  carbs: 17, fat: 9 },
  'oat milk':      { calories: 60,  protein: 1,  carbs: 9,  fat: 2 },
  'yogurt':        { calories: 100, protein: 17, carbs: 6,  fat: 1 },
  'salad':         { calories: 100, protein: 3,  carbs: 12, fat: 4 },
  'bread':         { calories: 80,  protein: 3,  carbs: 15, fat: 1 },
  'water':         { calories: 0,   protein: 0,  carbs: 0,  fat: 0 },
  'orange juice':  { calories: 112, protein: 2,  carbs: 26, fat: 0 },
}

function estimateMeal(name: string) {
  const lower = name.toLowerCase().trim()

  // Direct match
  if (FOOD_ESTIMATES[lower]) return FOOD_ESTIMATES[lower]

  // Partial match — sum everything that appears in the name
  let total = { calories: 0, protein: 0, carbs: 0, fat: 0 }
  let matched = false
  for (const [key, val] of Object.entries(FOOD_ESTIMATES)) {
    if (lower.includes(key)) {
      total.calories += val.calories
      total.protein  += val.protein
      total.carbs    += val.carbs
      total.fat      += val.fat
      matched = true
    }
  }

  if (matched) return total

  // Generic fallback estimate (medium meal)
  return { calories: 350, protein: 15, carbs: 40, fat: 12 }
}

type Props = {
  onClose: () => void
  onAdd: (meal: Omit<MealLog, 'id' | 'uid' | 'createdAt' | 'date'>) => Promise<void>
}

export default function AddMealSheet({ onClose, onAdd }: Props) {
  const [foodName, setFoodName]     = useState('')
  const [mealType, setMealType]     = useState<MealType>('lunch')
  const [estimate, setEstimate]     = useState<ReturnType<typeof estimateMeal> | null>(null)
  const [busy, setBusy]             = useState(false)

  const handlePreview = () => {
    if (!foodName.trim()) return
    setEstimate(estimateMeal(foodName))
  }

  const handleAdd = async () => {
    if (!foodName.trim()) return
    setBusy(true)
    const est = estimate ?? estimateMeal(foodName)
    await onAdd({ name: foodName, mealType, ...est })
    setBusy(false)
  }

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-40"
        style={{ background: 'rgba(44,41,38,0.35)', backdropFilter:'blur(4px)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Sheet */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl px-6 pt-5 pb-10"
        style={{ background: 'var(--soft-white)' }}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 280, damping: 32 }}
      >
        {/* Handle */}
        <div className="w-9 h-1 rounded-full mx-auto mb-5" style={{ background:'var(--border)' }} />

        <h3 className="text-lg font-medium mb-4" style={{ color:'var(--text-dark)', letterSpacing:'-0.02em' }}>What did you eat?</h3>

        {/* Food name */}
        <input
          className="soft-input mb-3"
          placeholder='e.g. "2 eggs and toast" or "chicken rice"'
          value={foodName}
          onChange={e => { setFoodName(e.target.value); setEstimate(null) }}
          onBlur={handlePreview}
        />

        {/* Meal type */}
        <div className="flex gap-2 flex-wrap mb-4">
          {MEAL_TYPES.map(t => (
            <button
              key={t}
              onClick={() => setMealType(t)}
              className={`chip ${mealType === t ? 'selected' : ''}`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Estimate preview */}
        {estimate && (
          <motion.div
            initial={{ opacity:0, y:8 }}
            animate={{ opacity:1, y:0 }}
            className="glass-card px-4 py-3 mb-4"
          >
            <p className="text-xs mb-2" style={{ color:'var(--text-light)', letterSpacing:'0.04em' }}>ESTIMATED NUTRITION</p>
            <div className="grid grid-cols-4 gap-2">
              {[
                ['Calories', estimate.calories, 'kcal'],
                ['Protein',  estimate.protein,  'g'],
                ['Carbs',    estimate.carbs,    'g'],
                ['Fat',      estimate.fat,      'g'],
              ].map(([label, val, unit]) => (
                <div key={String(label)} className="text-center">
                  <p className="text-sm font-medium" style={{ color:'var(--text-dark)' }}>{val}{unit}</p>
                  <p className="text-xs" style={{ color:'var(--text-light)' }}>{label}</p>
                </div>
              ))}
            </div>
            <p className="text-xs mt-2" style={{ color:'var(--text-light)', fontStyle:'italic' }}>
              Tap "Log meal" to confirm. Estimates are approximate.
            </p>
          </motion.div>
        )}

        <button className="pill-btn" onClick={handleAdd} disabled={busy || !foodName.trim()}>
          {busy ? '…' : estimate ? 'Log meal' : 'Log meal'}
        </button>
      </motion.div>
    </>
  )
}
