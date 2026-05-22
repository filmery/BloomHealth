'use client'
// src/components/ui/MealItem.tsx

import { MealLog } from '@/lib/db'

const MEAL_ICONS: Record<string, { emoji: string; bg: string }> = {
  breakfast: { emoji: '🌅', bg: 'rgba(200,217,232,0.3)' },
  lunch:     { emoji: '🥗', bg: 'rgba(197,217,194,0.3)' },
  dinner:    { emoji: '🍽', bg: 'rgba(232,213,204,0.3)' },
  snack:     { emoji: '🫐', bg: 'rgba(232,213,204,0.25)' },
  drink:     { emoji: '☕', bg: 'rgba(200,217,232,0.25)' },
}

export default function MealItem({ meal }: { meal: MealLog }) {
  const style = MEAL_ICONS[meal.mealType] ?? { emoji: '🍴', bg: 'rgba(200,217,232,0.2)' }

  return (
    <div className="glass-card flex items-center gap-3 px-3 py-3">
      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0" style={{ background: style.bg }}>
        {style.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color:'var(--text-dark)' }}>{meal.name}</p>
        <p className="text-xs" style={{ color:'var(--text-light)' }}>
          {meal.protein}g protein · {meal.carbs}g carbs · {meal.fat}g fat
        </p>
      </div>
      <p className="text-sm font-medium flex-shrink-0" style={{ color:'var(--text-mid)' }}>{meal.calories}</p>
    </div>
  )
}
