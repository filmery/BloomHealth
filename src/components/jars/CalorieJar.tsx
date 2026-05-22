'use client'
// src/components/jars/CalorieJar.tsx

import { motion } from 'framer-motion'

type Props = {
  current: number
  goal: number
}

export default function CalorieJar({ current, goal }: Props) {
  const pct = Math.min(1, Math.max(0, current / goal))

  // The jar fill goes from y=148 (empty) to y=28 (full)
  // Inner fill area height = 120px
  const fillHeight = 120
  const fillY      = 148 - pct * fillHeight  // top of liquid rect

  // Wave y position (slightly above fill)
  const waveY = fillY - 6

  return (
    <div className="relative" style={{ width: 120, height: 170 }}>
      <svg width="120" height="170" viewBox="0 0 120 170" fill="none">
        <defs>
          <clipPath id="jarBody">
            <path d="M18,32 Q15,30 14,28 L12,20 Q10,16 14,14 L106,14 Q110,16 108,20 L106,28 Q105,30 102,32 L100,148 Q100,158 85,161 L35,161 Q20,158 20,148 Z" />
          </clipPath>

          <linearGradient id="liquidBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A8CDD9" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#7AAFC8" stopOpacity="0.92" />
          </linearGradient>

          {/* Subtle glass shine */}
          <linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="rgba(255,255,255,0.55)" />
            <stop offset="40%"  stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.25)" />
          </linearGradient>
        </defs>

        {/* Jar shell */}
        <path
          d="M18,32 Q15,30 14,28 L12,20 Q10,16 14,14 L106,14 Q110,16 108,20 L106,28 Q105,30 102,32 L100,148 Q100,158 85,161 L35,161 Q20,158 20,148 Z"
          fill="rgba(200,217,232,0.18)"
          stroke="rgba(180,170,160,0.28)"
          strokeWidth="1"
        />

        {/* Liquid fill + wave — clipped to jar */}
        <g clipPath="url(#jarBody)">
          {/* Main liquid body */}
          <motion.rect
            x="0" width="120"
            fill="url(#liquidBlue)"
            initial={{ y: 162, height: 0 }}
            animate={{ y: fillY, height: 162 - fillY }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />

          {/* Animated wave on top of liquid */}
          {pct > 0 && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.path
                fill="rgba(122,175,200,0.45)"
                animate={{
                  d: [
                    `M0,${waveY} C20,${waveY - 6} 40,${waveY + 6} 60,${waveY} C80,${waveY - 6} 100,${waveY + 6} 120,${waveY} L120,170 L0,170 Z`,
                    `M0,${waveY + 4} C20,${waveY - 2} 40,${waveY + 8} 60,${waveY + 4} C80,${waveY - 2} 100,${waveY + 8} 120,${waveY + 4} L120,170 L0,170 Z`,
                    `M0,${waveY} C20,${waveY - 6} 40,${waveY + 6} 60,${waveY} C80,${waveY - 6} 100,${waveY + 6} 120,${waveY} L120,170 L0,170 Z`,
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.g>
          )}

          {/* Subtle glow when >80% full */}
          {pct >= 0.8 && (
            <motion.rect
              x="0" y={fillY} width="120" height="10"
              fill="rgba(122,175,200,0.3)"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </g>

        {/* Measurement lines */}
        {[0.25, 0.5, 0.75].map((mark) => {
          const lineY = 148 - mark * fillHeight
          return (
            <g key={mark}>
              <line x1="26" y1={lineY} x2="35" y2={lineY} stroke="rgba(180,170,160,0.3)" strokeWidth="0.8" />
              <text x="38" y={lineY + 3.5} fontSize="7" fill="rgba(160,152,144,0.5)" fontFamily="DM Sans, sans-serif">
                {Math.round(mark * goal).toLocaleString()}
              </text>
            </g>
          )
        })}

        {/* Glass shine overlay */}
        <path
          d="M18,32 Q15,30 14,28 L12,20 Q10,16 14,14 L106,14 Q110,16 108,20 L106,28 Q105,30 102,32 L100,148 Q100,158 85,161 L35,161 Q20,158 20,148 Z"
          fill="url(#glassShine)"
        />

        {/* Rim highlight */}
        <path
          d="M18,32 Q15,30 14,28 L12,20 Q10,16 14,14 L106,14 Q110,16 108,20 L106,28 Q105,30 102,32"
          fill="none"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  )
}
