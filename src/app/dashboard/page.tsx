'use client'
// src/app/dashboard/page.tsx

import { motion } from 'framer-motion'
import { useProfile, useTodayNutrition, useTodayWater, useRecommendations } from '@/hooks/useBloom'
import { getGreeting } from '@/lib/db'
import CalorieJar from '@/components/jars/CalorieJar'
import MiniJar from '@/components/jars/MiniJar'
import StatCard from '@/components/ui/StatCard'
import RecommendationCard from '@/components/ui/RecommendationCard'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay },
})

export default function HomePage() {
  const { profile } = useProfile()
  const { totalCalories, totalProtein } = useTodayNutrition()
  const { waterMl } = useTodayWater()
  const recs = useRecommendations(profile, totalCalories, totalProtein, waterMl)

  const calorieGoal  = profile?.calorieTarget ?? 2200
  const proteinGoal  = profile?.proteinTarget ?? 120
  const waterGoal    = profile?.waterTarget   ?? 2500

  return (
    <div className="px-5 pt-14">
      {/* Greeting */}
      <motion.div {...fadeUp(0)} className="mb-6">
        <p className="text-xs mb-1" style={{ color:'var(--text-light)', letterSpacing:'0.04em' }}>
          {getGreeting()}, {profile?.name ?? 'friend'} ✦
        </p>
        <h1 className="text-2xl font-medium" style={{ color:'var(--text-dark)', letterSpacing:'-0.02em', lineHeight:1.25 }}>
          {totalCalories === 0
            ? 'Ready to start your day?'
            : totalCalories / calorieGoal < 0.5
            ? 'Your body is ready\nfor a great day.'
            : 'You\'re doing great\ntoday.'}
        </h1>
      </motion.div>

      {/* Main calorie jar */}
      <motion.div {...fadeUp(0.08)} className="flex flex-col items-center mb-6">
        <p className="section-label mb-3">TODAY'S CALORIES</p>
        <CalorieJar current={totalCalories} goal={calorieGoal} />
        <div className="text-center mt-3">
          <span className="text-3xl font-medium" style={{ color:'var(--text-dark)', letterSpacing:'-0.03em' }}>
            {totalCalories.toLocaleString()}
          </span>
          <span className="text-sm ml-1" style={{ color:'var(--text-light)' }}>kcal</span>
          <p className="text-xs mt-1" style={{ color:'var(--text-light)' }}>of {calorieGoal.toLocaleString()} goal</p>
        </div>
      </motion.div>

      {/* Mini jars */}
      <motion.div {...fadeUp(0.14)} className="grid grid-cols-3 gap-3 mb-6">
        <MiniJar
          label="Protein"
          current={totalProtein}
          goal={proteinGoal}
          unit="g"
          color="green"
        />
        <MiniJar
          label="Water"
          current={Math.round(waterMl / 100) / 10}
          goal={waterGoal / 1000}
          unit="L"
          color="blue"
        />
        <MiniJar
          label="Sleep"
          current={6}
          goal={profile?.sleepTarget ?? 8}
          unit="h"
          color="rose"
          variant="ring"
        />
      </motion.div>

      {/* Stats */}
      <motion.div {...fadeUp(0.2)}>
        <p className="section-label">PROGRESS</p>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <StatCard icon="🔥" label="Calories"  value={`${totalCalories.toLocaleString()}`} unit="kcal" pct={totalCalories / calorieGoal} color="var(--accent-peach)" />
          <StatCard icon="💧" label="Hydration" value={`${(waterMl/1000).toFixed(1)}`}      unit="L"    pct={waterMl / waterGoal}          color="var(--accent-blue)" />
          <StatCard icon="🥩" label="Protein"   value={`${totalProtein}`}                   unit="g"    pct={totalProtein / proteinGoal}    color="var(--accent-green)" />
          <StatCard icon="🌙" label="Sleep"      value="6"                                   unit="hrs"  pct={6 / (profile?.sleepTarget ?? 8)} color="#C4B8B0" />
        </div>
      </motion.div>

      {/* Recommendations */}
      <motion.div {...fadeUp(0.26)}>
        <p className="section-label">FOR YOU TODAY</p>
        <div className="space-y-2 pb-4">
          {recs.map((r, i) => (
            <RecommendationCard key={i} color={r.color} text={r.text} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
