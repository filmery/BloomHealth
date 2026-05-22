'use client'
// src/app/dashboard/profile/page.tsx

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/AuthContext'
import { useProfile } from '@/hooks/useBloom'

export default function ProfilePage() {
  const { signOut } = useAuth()
  const { profile } = useProfile()
  const router      = useRouter()

  const initial = profile?.name?.charAt(0).toUpperCase() ?? '?'

  const handleSignOut = async () => {
    await signOut()
    router.replace('/auth')
  }

  return (
    <div className="px-5 pt-14">
      <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4 }}>
        <h1 className="text-2xl font-medium mb-6" style={{ color:'var(--text-dark)', letterSpacing:'-0.02em' }}>Profile</h1>

        {/* Avatar */}
        <div className="text-center mb-6">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-medium text-white mx-auto mb-2"
            style={{ background:'linear-gradient(135deg, var(--muted-blue), var(--muted-green))' }}
          >
            {initial}
          </div>
          <p className="text-lg font-medium" style={{ color:'var(--text-dark)' }}>{profile?.name ?? '—'}</p>
          <p className="text-sm" style={{ color:'var(--text-light)' }}>
            {profile?.streakDays ?? 0} day streak 🌿
          </p>
        </div>

        {/* Info */}
        <div className="glass-card divide-y mb-4" style={{ '--tw-divide-opacity':1, borderColor:'var(--border)' } as any}>
          {[
            ['Age',            profile?.age ? `${profile.age} years` : '—'],
            ['Height',         profile?.height ? `${profile.height} cm` : '—'],
            ['Weight',         profile?.weight ? `${profile.weight} kg` : '—'],
            ['Goal',           profile?.goals?.join(', ') || '—'],
            ['Activity',       profile?.activityLevel?.replace('_', ' ') ?? '—'],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between items-center px-4 py-3">
              <span className="text-sm" style={{ color:'var(--text-mid)' }}>{label}</span>
              <span className="text-sm capitalize" style={{ color:'var(--text-light)' }}>{val}</span>
            </div>
          ))}
        </div>

        {/* Targets */}
        <p className="section-label">DAILY TARGETS</p>
        <div className="glass-card divide-y mb-5" style={{ borderColor:'var(--border)' } as any}>
          {[
            ['Calories', profile?.calorieTarget ? `${profile.calorieTarget.toLocaleString()} kcal` : '—'],
            ['Protein',  profile?.proteinTarget  ? `${profile.proteinTarget}g` : '—'],
            ['Water',    profile?.waterTarget     ? `${(profile.waterTarget/1000).toFixed(1)}L` : '—'],
            ['Sleep',    profile?.sleepTarget     ? `${profile.sleepTarget} hours` : '—'],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between items-center px-4 py-3">
              <span className="text-sm" style={{ color:'var(--text-mid)' }}>{label}</span>
              <span className="text-sm font-medium" style={{ color:'var(--text-dark)' }}>{val}</span>
            </div>
          ))}
        </div>

        <button className="pill-btn-outline mb-3" onClick={() => router.push('/onboarding')}>
          Edit profile
        </button>
        <button className="pill-btn-outline mb-8" onClick={handleSignOut}>
          Sign out
        </button>
      </motion.div>
    </div>
  )
}
