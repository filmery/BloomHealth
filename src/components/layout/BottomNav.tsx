'use client'
// src/components/layout/BottomNav.tsx

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { href: '/dashboard',           label: 'Home',      icon: HomeIcon },
  { href: '/dashboard/nutrition', label: 'Nutrition',  icon: NutritionIcon },
  { href: '/dashboard/water',     label: 'Water',      icon: WaterIcon },
  { href: '/dashboard/activity',  label: 'Activity',   icon: ActivityIcon },
  { href: '/dashboard/profile',   label: 'Profile',    icon: ProfileIcon },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex"
      style={{
        background: 'rgba(248,245,240,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(180,170,160,0.2)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {TABS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center gap-0.5 py-3 transition-opacity active:opacity-60"
          >
            <Icon active={active} />
            <span
              className="text-[10px]"
              style={{ color: active ? 'var(--text-dark)' : 'var(--text-light)', fontWeight: active ? 500 : 400 }}
            >
              {label}
            </span>
          </Link>
        )
      })}
    </div>
  )
}

// ─── SVG Icons ────────────────────────────────────────────────

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"
        stroke={active ? 'var(--text-dark)' : 'var(--text-light)'}
        strokeWidth={active ? 2 : 1.5} fill={active ? 'rgba(44,41,38,0.08)' : 'none'} strokeLinejoin="round" />
      <path d="M9 21V12h6v9" stroke={active ? 'var(--text-dark)' : 'var(--text-light)'} strokeWidth={active ? 2 : 1.5} strokeLinecap="round" />
    </svg>
  )
}

function NutritionIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C8 2 4 6 4 10c0 5.5 4 10 8 10s8-4.5 8-10c0-4-4-8-8-8z"
        stroke={active ? 'var(--text-dark)' : 'var(--text-light)'}
        strokeWidth={active ? 2 : 1.5} fill={active ? 'rgba(44,41,38,0.08)' : 'none'} />
      <path d="M12 6v6l3 3" stroke={active ? 'var(--text-dark)' : 'var(--text-light)'} strokeWidth={active ? 2 : 1.5} strokeLinecap="round" />
    </svg>
  )
}

function WaterIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 2l-7 10a7 7 0 0014 0L12 2z"
        stroke={active ? 'var(--text-dark)' : 'var(--text-light)'}
        strokeWidth={active ? 2 : 1.5} fill={active ? 'rgba(44,41,38,0.08)' : 'none'} strokeLinejoin="round" />
    </svg>
  )
}

function ActivityIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"
        stroke={active ? 'var(--text-dark)' : 'var(--text-light)'}
        strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

function ProfileIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4"
        stroke={active ? 'var(--text-dark)' : 'var(--text-light)'}
        strokeWidth={active ? 2 : 1.5} fill={active ? 'rgba(44,41,38,0.08)' : 'none'} />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
        stroke={active ? 'var(--text-dark)' : 'var(--text-light)'}
        strokeWidth={active ? 2 : 1.5} strokeLinecap="round" fill="none" />
    </svg>
  )
}
