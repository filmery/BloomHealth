'use client'
// src/app/onboarding/page.tsx

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/lib/AuthContext'
import { saveUserProfile, calculateTargets } from '@/lib/db'

const GOALS = ['Lose fat', 'Gain muscle', 'Gain weight', 'Better energy', 'Healthier lifestyle', 'Better sleep', 'Better recovery']
const CONDITIONS = ['Dehydration prone', 'High stress', 'Poor sleep', 'Fast metabolism', 'Slow metabolism', 'Low blood pressure', 'High blood pressure', 'Menstrual cycle']
const ACTIVITY_LEVELS = [
  { value: 'sedentary',   label: 'Sedentary',    desc: 'Little to no exercise' },
  { value: 'light',       label: 'Light',         desc: '1–3 days/week' },
  { value: 'moderate',    label: 'Moderate',      desc: '3–5 days/week' },
  { value: 'active',      label: 'Active',        desc: '6–7 days/week' },
  { value: 'very_active', label: 'Very active',   desc: 'Physical job or 2x/day' },
]

const TOTAL_STEPS = 4

export default function OnboardingPage() {
  const { user } = useAuth()
  const router   = useRouter()

  const [step, setStep]   = useState(0)
  const [busy, setBusy]   = useState(false)

  // Form data
  const [name, setName]     = useState('')
  const [age, setAge]       = useState('')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [sex, setSex]       = useState<'male' | 'female' | 'other'>('female')
  const [activity, setActivity] = useState<'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'>('moderate')
  const [goals, setGoals]         = useState<string[]>([])
  const [conditions, setConditions] = useState<string[]>([])

  const toggleArr = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]

  const next = () => setStep(s => Math.min(s + 1, TOTAL_STEPS - 1))
  const back = () => setStep(s => Math.max(s - 1, 0))

  const finish = async () => {
    if (!user) return
    setBusy(true)

    const data = {
      age: Number(age),
      height: Number(height),
      weight: Number(weight),
      sex,
      activityLevel: activity,
      goals,
      conditions,
    }

    const targets = calculateTargets(data)

    await saveUserProfile(user.uid, {
      uid: user.uid,
      name: name || 'Friend',
      ...data,
      ...targets,
      streakDays: 0,
    })

    router.replace('/dashboard')
  }

  const variants = {
    enter:  { opacity: 0, x: 40 },
    center: { opacity: 1, x: 0 },
    exit:   { opacity: 0, x: -40 },
  }

  return (
    <div className="min-h-screen flex flex-col px-6 pt-16 pb-10" style={{ background: 'var(--cream)' }}>
      {/* Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div style={{ position:'absolute', width:240, height:240, borderRadius:'50%', background:'var(--muted-blue)', filter:'blur(60px)', opacity:0.3, top:-60, right:-60 }} />
        <div style={{ position:'absolute', width:200, height:200, borderRadius:'50%', background:'var(--muted-green)', filter:'blur(60px)', opacity:0.25, bottom:80, left:-40 }} />
      </div>

      {/* Progress dots */}
      <div className="relative z-10 flex gap-2 mb-10">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div
            key={i}
            className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === step ? 28 : 6,
              background: i <= step ? 'var(--text-dark)' : 'var(--border)',
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.28 }}
          className="relative z-10 flex-1 flex flex-col"
        >

          {/* Step 0 — Welcome */}
          {step === 0 && (
            <>
              <div className="text-5xl mb-6">🌿</div>
              <h1 className="text-3xl font-medium mb-3" style={{ color:'var(--text-dark)', letterSpacing:'-0.03em', lineHeight:1.2 }}>
                Welcome to<br />Bloom
              </h1>
              <p className="text-sm mb-2" style={{ color:'var(--text-light)', fontWeight:300, lineHeight:1.6 }}>
                No guilt. No pressure. Just gentle, consistent progress — at your own pace.
              </p>
              <p className="text-sm" style={{ color:'var(--text-light)', fontWeight:300 }}>
                Let's set up your profile in under a minute.
              </p>
              <div className="mt-auto pt-12">
                <button className="pill-btn" onClick={next}>Let's get started</button>
              </div>
            </>
          )}

          {/* Step 1 — Basic info */}
          {step === 1 && (
            <>
              <h2 className="text-2xl font-medium mb-1" style={{ color:'var(--text-dark)', letterSpacing:'-0.02em' }}>A little about you</h2>
              <p className="text-sm mb-8" style={{ color:'var(--text-light)', fontWeight:300 }}>This helps us calculate your personal targets.</p>

              <div className="space-y-1 mb-3">
                <label className="section-label">YOUR NAME</label>
                <input className="soft-input" placeholder="e.g. Alex" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="section-label">AGE</label>
                  <input className="soft-input" type="number" placeholder="e.g. 22" value={age} onChange={e => setAge(e.target.value)} />
                </div>
                <div>
                  <label className="section-label">BIOLOGICAL SEX</label>
                  <select className="soft-input" value={sex} onChange={e => setSex(e.target.value as any)}>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="section-label">HEIGHT (cm)</label>
                  <input className="soft-input" type="number" placeholder="e.g. 165" value={height} onChange={e => setHeight(e.target.value)} />
                </div>
                <div>
                  <label className="section-label">WEIGHT (kg)</label>
                  <input className="soft-input" type="number" placeholder="e.g. 60" value={weight} onChange={e => setWeight(e.target.value)} />
                </div>
              </div>

              <div className="mt-auto pt-6 flex gap-3">
                <button className="pill-btn-outline" style={{ width:'auto', paddingLeft:24, paddingRight:24 }} onClick={back}>Back</button>
                <button className="pill-btn" onClick={next}>Continue</button>
              </div>
            </>
          )}

          {/* Step 2 — Goals + conditions */}
          {step === 2 && (
            <>
              <h2 className="text-2xl font-medium mb-1" style={{ color:'var(--text-dark)', letterSpacing:'-0.02em' }}>What's your goal?</h2>
              <p className="text-sm mb-6" style={{ color:'var(--text-light)', fontWeight:300 }}>Pick everything that resonates. You can change this anytime.</p>

              <label className="section-label">GOALS</label>
              <div className="flex flex-wrap gap-2 mb-6">
                {GOALS.map(g => (
                  <button
                    key={g}
                    className={`chip ${goals.includes(g) ? 'selected' : ''}`}
                    onClick={() => setGoals(toggleArr(goals, g))}
                  >{g}</button>
                ))}
              </div>

              <label className="section-label">ANY CONDITIONS? (OPTIONAL)</label>
              <div className="flex flex-wrap gap-2 mb-6">
                {CONDITIONS.map(c => (
                  <button
                    key={c}
                    className={`chip ${conditions.includes(c) ? 'selected' : ''}`}
                    onClick={() => setConditions(toggleArr(conditions, c))}
                  >{c}</button>
                ))}
              </div>

              <div className="mt-auto flex gap-3">
                <button className="pill-btn-outline" style={{ width:'auto', paddingLeft:24, paddingRight:24 }} onClick={back}>Back</button>
                <button className="pill-btn" onClick={next}>Continue</button>
              </div>
            </>
          )}

          {/* Step 3 — Activity + review targets */}
          {step === 3 && (
            <>
              <h2 className="text-2xl font-medium mb-1" style={{ color:'var(--text-dark)', letterSpacing:'-0.02em' }}>Activity level</h2>
              <p className="text-sm mb-6" style={{ color:'var(--text-light)', fontWeight:300 }}>Be honest — this shapes your calorie target.</p>

              <div className="space-y-2 mb-6">
                {ACTIVITY_LEVELS.map(a => (
                  <button
                    key={a.value}
                    onClick={() => setActivity(a.value as 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active')}
                    className="w-full text-left rounded-2xl px-4 py-3 transition-all"
                    style={{
                      background: activity === a.value ? 'var(--text-dark)' : 'var(--card-bg)',
                      border: `1px solid ${activity === a.value ? 'var(--text-dark)' : 'var(--border)'}`,
                      color: activity === a.value ? 'var(--cream)' : 'var(--text-dark)',
                    }}
                  >
                    <div className="text-sm font-medium">{a.label}</div>
                    <div className="text-xs mt-0.5" style={{ opacity: 0.6 }}>{a.desc}</div>
                  </button>
                ))}
              </div>

              {/* Preview targets */}
              {age && weight && height && (
                <div className="glass-card p-4 mb-6">
                  <p className="section-label">YOUR ESTIMATED DAILY TARGETS</p>
                  {(() => {
                    const t = calculateTargets({ age: +age, weight: +weight, height: +height, sex, activityLevel: activity, goals, conditions })
                    return (
                      <div className="space-y-2">
                        {[
                          ['Calories',  `${t.calorieTarget} kcal`],
                          ['Protein',   `${t.proteinTarget}g`],
                          ['Water',     `${(t.waterTarget / 1000).toFixed(1)}L`],
                          ['Sleep',     `${t.sleepTarget} hours`],
                        ].map(([label, val]) => (
                          <div key={label} className="flex justify-between">
                            <span className="text-sm" style={{ color:'var(--text-mid)' }}>{label}</span>
                            <span className="text-sm font-medium" style={{ color:'var(--text-dark)' }}>{val}</span>
                          </div>
                        ))}
                      </div>
                    )
                  })()}
                </div>
              )}

              <div className="flex gap-3">
                <button className="pill-btn-outline" style={{ width:'auto', paddingLeft:24, paddingRight:24 }} onClick={back}>Back</button>
                <button className="pill-btn" onClick={finish} disabled={busy}>
                  {busy ? '…' : 'Start my journey'}
                </button>
              </div>
            </>
          )}

        </motion.div>
      </AnimatePresence>
    </div>
  )
}
