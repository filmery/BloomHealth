'use client'
// src/app/dashboard/water/page.tsx

import { motion } from 'framer-motion'
import { useTodayWater, useProfile } from '@/hooks/useBloom'
import WaterCups from '@/components/ui/WaterCups'
import RecommendationCard from '@/components/ui/RecommendationCard'

export default function WaterPage() {
  const { profile }         = useProfile()
  const { waterMl, addWater } = useTodayWater()

  const goal  = profile?.waterTarget ?? 2500
  const liters = (waterMl / 1000).toFixed(1)
  const pct   = Math.min(1, waterMl / goal)

  const tips = waterMl / goal < 0.4
    ? "Starting slow today — try a big glass now to get going."
    : waterMl / goal < 0.7
    ? "Halfway there! A glass with your next meal will help a lot."
    : "Hydration is looking great today. Keep it up!"

  return (
    <div className="px-5 pt-14">
      <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4 }}>
        <p className="text-xs mb-1" style={{ color:'var(--text-light)', letterSpacing:'0.04em' }}>Stay refreshed</p>
        <h1 className="text-2xl font-medium mb-6" style={{ color:'var(--text-dark)', letterSpacing:'-0.02em' }}>Hydration</h1>

        {/* Big number */}
        <div className="text-center mb-2">
          <motion.span
            key={liters}
            initial={{ scale: 0.92, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-6xl font-light"
            style={{ color:'var(--text-dark)', letterSpacing:'-0.04em' }}
          >
            {liters}
          </motion.span>
          <span className="text-xl ml-1" style={{ color:'var(--text-light)' }}>L</span>
          <p className="text-xs mt-1" style={{ color:'var(--text-light)' }}>of {(goal / 1000).toFixed(1)}L daily goal</p>
        </div>

        {/* Progress bar */}
        <div className="mx-4 h-1.5 rounded-full overflow-hidden mb-5" style={{ background:'rgba(0,0,0,0.06)' }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background:'linear-gradient(90deg, #B5CFDF, var(--accent-blue))' }}
            animate={{ width: `${pct * 100}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>

        {/* Tip */}
        <div className="mb-6">
          <RecommendationCard color="var(--accent-blue)" text={tips} />
        </div>

        {/* Cup grid */}
        <p className="section-label">TAP TO LOG A CUP (250ml)</p>
        <WaterCups waterMl={waterMl} goal={goal} onAdd={addWater} />

        {/* Quick add buttons */}
        <p className="section-label mt-5">QUICK ADD</p>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[250, 500, 750].map(ml => (
            <button
              key={ml}
              onClick={() => addWater(ml)}
              className="pill-btn-outline text-sm py-3"
            >
              +{ml}ml
            </button>
          ))}
        </div>

        {/* Log summary */}
        <p className="section-label">TODAY'S LOG</p>
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-medium" style={{ color:'var(--text-dark)', letterSpacing:'-0.03em' }}>{waterMl.toLocaleString()}</p>
          <p className="text-xs mt-1" style={{ color:'var(--text-light)' }}>ml consumed today</p>
        </div>
      </motion.div>
    </div>
  )
}
