'use client'
// src/app/dashboard/activity/page.tsx

import { motion } from 'framer-motion'
import StatCard from '@/components/ui/StatCard'
import RecommendationCard from '@/components/ui/RecommendationCard'

export default function ActivityPage() {
  // In a real app, this would come from HealthKit / Google Fit via a native bridge
  const stats = [
    { icon:'👟', label:'Steps',       value:'4,218', unit:'',    pct: 0.42, color:'var(--accent-peach)' },
    { icon:'🔥', label:'Active cal',  value:'210',   unit:'kcal',pct: 0.35, color:'#D4917A' },
    { icon:'⏱',  label:'Active time', value:'28',    unit:'min', pct: 0.47, color:'var(--accent-blue)' },
    { icon:'❤️', label:'Avg BPM',     value:'72',    unit:'bpm', pct: 0.60, color:'#E8C4B8' },
  ]

  return (
    <div className="px-5 pt-14">
      <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4 }}>
        <p className="text-xs mb-1" style={{ color:'var(--text-light)', letterSpacing:'0.04em' }}>Keep moving</p>
        <h1 className="text-2xl font-medium mb-6" style={{ color:'var(--text-dark)', letterSpacing:'-0.02em' }}>Activity</h1>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {stats.map(s => (
            <StatCard key={s.label} icon={s.icon} label={s.label} value={s.value} unit={s.unit} pct={s.pct} color={s.color} />
          ))}
        </div>

        <div className="space-y-2">
          <RecommendationCard color="var(--accent-green)" text="A short 15-minute walk this evening would complete your movement goal for today." />
          <RecommendationCard color="var(--accent-blue)" text="Your resting heart rate is looking healthy. Rest and hydration are key." />
        </div>

        <div className="glass-card p-5 mt-5 text-center">
          <p className="text-sm mb-2" style={{ color:'var(--text-light)' }}>Apple Health / Google Fit sync</p>
          <p className="text-xs" style={{ color:'var(--text-light)', fontWeight:300, lineHeight:1.6 }}>
            Connect your health app for automatic step, heart rate, and workout tracking. Coming in the next update.
          </p>
        </div>
      </motion.div>
    </div>
  )
}
