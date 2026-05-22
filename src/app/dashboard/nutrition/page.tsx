'use client'
// src/app/dashboard/nutrition/page.tsx

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTodayNutrition, useProfile } from '@/hooks/useBloom'
import { todayString } from '@/lib/db'
import MealItem from '@/components/ui/MealItem'
import AddMealSheet from '@/components/ui/AddMealSheet'

export default function NutritionPage() {
  const { profile } = useProfile()
  const { meals, totalCalories, totalProtein, totalCarbs, totalFat, logMeal } = useTodayNutrition()
  const [showSheet, setShowSheet] = useState(false)

  const calorieGoal = profile?.calorieTarget ?? 2200
  const remaining   = Math.max(0, calorieGoal - totalCalories)
  const pct         = Math.min(1, totalCalories / calorieGoal)

  return (
    <div className="px-5 pt-14">
      <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4 }}>
        <p className="text-xs mb-1" style={{ color:'var(--text-light)', letterSpacing:'0.04em' }}>
          {new Date().toLocaleDateString('en-US', { weekday:'long' })}
        </p>
        <h1 className="text-2xl font-medium mb-5" style={{ color:'var(--text-dark)', letterSpacing:'-0.02em' }}>Nutrition</h1>

        {/* Summary card */}
        <div className="glass-card p-4 mb-5">
          <div className="flex justify-between mb-3">
            <span className="text-xs" style={{ color:'var(--text-light)' }}>Consumed</span>
            <span className="text-xs" style={{ color:'var(--text-light)' }}>Goal: {calorieGoal.toLocaleString()}</span>
          </div>
          <div className="text-2xl font-medium mb-1" style={{ color:'var(--text-dark)', letterSpacing:'-0.03em' }}>
            {remaining.toLocaleString()} <span className="text-sm font-normal" style={{ color:'var(--text-light)' }}>kcal remaining</span>
          </div>

          {/* Progress bar */}
          <div className="h-1.5 rounded-full overflow-hidden mb-4" style={{ background:'rgba(0,0,0,0.06)' }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background:'linear-gradient(90deg, var(--accent-peach), #C8876A)' }}
              initial={{ width: 0 }}
              animate={{ width: `${pct * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>

          {/* Macros row */}
          <div className="grid grid-cols-3 gap-2">
            {[['Carbs', totalCarbs, 'g'], ['Protein', totalProtein, 'g'], ['Fat', totalFat, 'g']].map(([label, val, unit]) => (
              <div key={String(label)} className="text-center">
                <div className="text-base font-medium" style={{ color:'var(--text-dark)' }}>{val}{unit}</div>
                <div className="text-xs" style={{ color:'var(--text-light)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Meal list */}
        <p className="section-label">TODAY'S MEALS</p>
        <div className="space-y-2 mb-4">
          {meals.length === 0 ? (
            <p className="text-sm py-4 text-center" style={{ color:'var(--text-light)' }}>No meals logged yet. Add your first!</p>
          ) : (
            meals.map(meal => <MealItem key={meal.id} meal={meal} />)
          )}
        </div>

        {/* Add button */}
        <button
          onClick={() => setShowSheet(true)}
          className="w-full flex items-center gap-3 rounded-2xl px-4 py-4 mb-6 transition-opacity active:opacity-70"
          style={{ background:'var(--card-bg)', border:'1px dashed rgba(160,152,144,0.35)' }}
        >
          <span className="text-lg" style={{ color:'var(--text-light)' }}>＋</span>
          <span className="text-sm" style={{ color:'var(--text-light)' }}>Add food or meal</span>
        </button>
      </motion.div>

      {/* Add meal bottom sheet */}
      <AnimatePresence>
        {showSheet && (
          <AddMealSheet
            onClose={() => setShowSheet(false)}
            onAdd={async (meal) => {
              await logMeal({ ...meal, date: todayString() })
              setShowSheet(false)
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
