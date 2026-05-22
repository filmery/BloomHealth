'use client'
// src/app/page.tsx

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/AuthContext'
import { getUserProfile } from '@/lib/db'

export default function RootPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return

    if (!user) {
      router.replace('/auth')
      return
    }

    // Check if onboarding is complete
    getUserProfile(user.uid).then((profile) => {
      if (profile) {
        router.replace('/dashboard')
      } else {
        router.replace('/onboarding')
      }
    })
  }, [user, loading, router])

  // Soft loading state
  return (
    <div className="flex items-center justify-center min-h-screen" style={{ background: 'var(--cream)' }}>
      <div className="text-center">
        <div className="text-4xl mb-3">🌿</div>
        <p className="text-sm" style={{ color: 'var(--text-light)' }}>Loading Bloom…</p>
      </div>
    </div>
  )
}
