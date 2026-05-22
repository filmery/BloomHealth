'use client'
// src/components/ui/WaterCups.tsx

import { motion } from 'framer-motion'

type Props = {
  waterMl: number
  goal: number
  onAdd: (ml: number) => void
}

const CUP_ML = 250

export default function WaterCups({ waterMl, goal, onAdd }: Props) {
  const totalCups = 10
  const filledCups = Math.min(totalCups, Math.floor(waterMl / CUP_ML))

  return (
    <div className="flex flex-wrap gap-2.5 mb-2">
      {Array.from({ length: totalCups }).map((_, i) => {
        const filled = i < filledCups
        return (
          <motion.button
            key={i}
            whileTap={{ scale: 0.88 }}
            onClick={() => onAdd(CUP_ML)}
            className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all"
            style={{
              background: filled ? 'rgba(122,175,200,0.15)' : 'var(--card-bg)',
              border: `1px solid ${filled ? 'var(--accent-blue)' : 'var(--border)'}`,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 3h14l-2 16H7L5 3z"
                stroke={filled ? 'var(--accent-blue)' : 'rgba(180,170,160,0.4)'}
                strokeWidth="1.5" fill={filled ? 'rgba(122,175,200,0.25)' : 'none'} strokeLinejoin="round" />
              <path d="M8 7h8" stroke={filled ? 'var(--accent-blue)' : 'rgba(180,170,160,0.3)'} strokeWidth="1" strokeLinecap="round" />
            </svg>
          </motion.button>
        )
      })}
    </div>
  )
}
