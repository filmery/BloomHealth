'use client'
// src/components/jars/MiniJar.tsx

import { motion } from 'framer-motion'

type Props = {
  label: string
  current: number
  goal: number
  unit: string
  color: 'blue' | 'green' | 'rose'
  variant?: 'jar' | 'ring'
}

const COLORS = {
  blue:  { top: '#B5CFDF', bot: '#7AAFC8', wave: 'rgba(122,175,200,0.4)' },
  green: { top: '#B8D4B5', bot: '#7BAA78', wave: 'rgba(123,170,120,0.4)' },
  rose:  { top: '#D4C0B8', bot: '#B89890', wave: 'rgba(184,152,144,0.4)' },
}

export default function MiniJar({ label, current, goal, unit, color, variant = 'jar' }: Props) {
  const pct    = Math.min(1, Math.max(0, current / goal))
  const c      = COLORS[color]
  const fillH  = 36
  const fillY  = 44 - pct * fillH
  const waveY  = fillY - 3
  const gradId = `miniGrad-${color}`
  const clipId = `miniClip-${color}`

  if (variant === 'ring') {
    const r = 18
    const circ = 2 * Math.PI * r
    const dash = circ * pct
    return (
      <div className="glass-card p-3 flex flex-col items-center">
        <p className="text-xs mb-2" style={{ color:'var(--text-light)', letterSpacing:'0.05em', textTransform:'uppercase', fontSize:10 }}>{label}</p>
        <svg width="52" height="52" viewBox="0 0 52 52">
          <circle cx="26" cy="26" r={r} fill="none" stroke="rgba(180,170,160,0.18)" strokeWidth="4" />
          <motion.circle
            cx="26" cy="26" r={r}
            fill="none"
            stroke={c.bot}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: circ - dash }}
            transition={{ duration: 1, ease: 'easeOut' }}
            transform="rotate(-90 26 26)"
          />
          <text x="26" y="30" textAnchor="middle" fontSize="10" fill="var(--text-mid)" fontFamily="DM Sans, sans-serif" fontWeight="500">
            {current}{unit}
          </text>
        </svg>
        <p className="text-xs mt-1" style={{ color:'var(--text-light)', fontSize:10 }}>of {goal}{unit}</p>
      </div>
    )
  }

  return (
    <div className="glass-card p-3 flex flex-col items-center">
      <p className="text-xs mb-2" style={{ color:'var(--text-light)', letterSpacing:'0.05em', textTransform:'uppercase', fontSize:10 }}>{label}</p>
      <svg width="60" height="56" viewBox="0 0 60 56" fill="none">
        <defs>
          <clipPath id={clipId}><rect x="6" y="4" width="48" height="44" rx="7" /></clipPath>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c.top} stopOpacity="0.8" />
            <stop offset="100%" stopColor={c.bot} stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Shell */}
        <rect x="6" y="4" width="48" height="44" rx="7" fill="rgba(200,217,232,0.15)" stroke="rgba(180,170,160,0.25)" strokeWidth="0.8" />

        {/* Liquid */}
        <g clipPath={`url(#${clipId})`}>
          <motion.rect
            x="6" width="48"
            fill={`url(#${gradId})`}
            initial={{ y: 48, height: 0 }}
            animate={{ y: fillY, height: 48 - fillY }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
          {pct > 0 && (
            <motion.path
              fill={c.wave}
              animate={{
                d: [
                  `M6,${waveY} C16,${waveY-3} 28,${waveY+3} 42,${waveY} C50,${waveY-2} 54,${waveY+2} 60,${waveY} L60,56 L6,56 Z`,
                  `M6,${waveY+2} C16,${waveY-1} 28,${waveY+4} 42,${waveY+2} C50,${waveY} 54,${waveY+3} 60,${waveY+2} L60,56 L6,56 Z`,
                  `M6,${waveY} C16,${waveY-3} 28,${waveY+3} 42,${waveY} C50,${waveY-2} 54,${waveY+2} 60,${waveY} L60,56 L6,56 Z`,
                ],
              }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </g>

        {/* Glass overlay */}
        <rect x="6" y="4" width="48" height="44" rx="7" fill="rgba(255,255,255,0.15)" />
      </svg>

      <p className="text-sm font-medium mt-1" style={{ color:'var(--text-dark)' }}>
        {current}{unit}
      </p>
      <p style={{ fontSize:10, color:'var(--text-light)' }}>of {goal}{unit}</p>
    </div>
  )
}
