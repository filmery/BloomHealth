'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { useAuth } from '@/lib/AuthContext'
import { getUserProfile } from '@/lib/db'
import { auth } from '@/lib/firebase'

export default function AuthPage() {
  const { signIn, signUp } = useAuth()
  const router = useRouter()
  const [mode, setMode]         = useState<'signin' | 'signup'>('signin')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [busy, setBusy]         = useState(false)

  const handleSubmit = async () => {
    if (!email || !password) { setError('Please fill in all fields.'); return }
    setBusy(true)
    setError('')
    try {
      if (mode === 'signin') {
        await signIn(email, password)
        const uid = auth.currentUser?.uid
        if (uid) {
          const profile = await getUserProfile(uid)
          router.replace(profile ? '/dashboard' : '/onboarding')
        }
      } else {
        await signUp(email, password)
        router.replace('/onboarding')
      }
    } catch (e: any) {
      const msg = e.code === 'auth/wrong-password'       ? 'Incorrect password.'
                : e.code === 'auth/user-not-found'       ? 'No account found with that email.'
                : e.code === 'auth/email-already-in-use' ? 'An account already exists with that email.'
                : e.code === 'auth/weak-password'        ? 'Password must be at least 6 characters.'
                : 'Something went wrong. Please try again.'
      setError(msg)
    } finally {
      setBusy(false)
    }
  }

  const handleGoogle = async () => {
    setBusy(true)
    setError('')
    try {
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
      const uid = auth.currentUser?.uid
      if (uid) {
        const profile = await getUserProfile(uid)
        router.replace(profile ? '/dashboard' : '/onboarding')
      }
    } catch (e: any) {
      setError('Google sign-in failed. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-end pb-12 px-6" style={{ background: 'var(--cream)' }}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div style={{ position:'absolute', width:280, height:280, borderRadius:'50%', background:'var(--muted-blue)', filter:'blur(60px)', opacity:0.3, top:-80, right:-60 }} />
        <div style={{ position:'absolute', width:220, height:220, borderRadius:'50%', background:'var(--muted-green)', filter:'blur(60px)', opacity:0.25, bottom:100, left:-60 }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <div className="text-4xl mb-6">🌿</div>
        <h1 className="text-3xl font-medium mb-1" style={{ color:'var(--text-dark)', letterSpacing:'-0.03em' }}>
          {mode === 'signin' ? 'Welcome back' : 'Join Bloom'}
        </h1>
        <p className="text-sm mb-8" style={{ color:'var(--text-light)', fontWeight:300 }}>
          {mode === 'signin' ? 'Sign in to continue your journey.' : 'Your calm health companion awaits.'}
        </p>

        <div className="space-y-3 mb-4">
          <input
            className="soft-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="email"
          />
          <input
            className="soft-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
          />
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs mb-4"
              style={{ color: 'var(--accent-peach)' }}
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <button className="pill-btn mb-3" onClick={handleSubmit} disabled={busy}>
          {busy ? '…' : mode === 'signin' ? 'Sign in' : 'Create account'}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-3">
          <div className="flex-1 h-px" style={{ background:'var(--border)' }} />
          <span className="text-xs" style={{ color:'var(--text-light)' }}>or</span>
          <div className="flex-1 h-px" style={{ background:'var(--border)' }} />
        </div>

        {/* Google button */}
        <button className="pill-btn-outline mb-5 flex items-center justify-center gap-2" onClick={handleGoogle} disabled={busy}>
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <p className="text-center text-sm" style={{ color: 'var(--text-light)' }}>
          {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
          <button
            className="font-medium"
            style={{ color: 'var(--text-dark)' }}
            onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError('') }}
          >
            {mode === 'signin' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </motion.div>
    </div>
  )
}