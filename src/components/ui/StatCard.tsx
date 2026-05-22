'use client'
// src/components/ui/StatCard.tsx

import { motion } from 'framer-motion'

type Props = {
  icon: string
  label: string
  value: string
  unit: string
  pct: number
  color: string
}

export default function StatCard({ icon, label, value, unit, pct, color }: Props) {
  const safePct = Math.min(1, Math.max(0, pct))
  return (
    <div className="glass-card p-4">
      <div className="text-lg mb-2">{icon}</div>
      <p className="text-xs mb-1" style={{ color:'var(--text-light)' }}>{label}</p>
      <p className="text-lg font-medium" style={{ color:'var(--text-dark)' }}>
        {value} <span className="text-xs font-normal" style={{ color:'var(--text-light)' }}>{unit}</span>
      </p>
      <div className="mt-2 h-1 rounded-full overflow-hidden" style={{ background:'rgba(0,0,0,0.06)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${safePct * 100}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
