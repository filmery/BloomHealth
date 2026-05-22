'use client'
// src/app/dashboard/layout.tsx

import BottomNav from '@/components/layout/BottomNav'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen" style={{ background: 'var(--cream)' }}>
      {/* Ambient blobs - always present */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div style={{ position:'absolute', width:280, height:280, borderRadius:'50%', background:'var(--muted-blue)', filter:'blur(70px)', opacity:0.3, top:-80, right:-60 }} />
        <div style={{ position:'absolute', width:220, height:220, borderRadius:'50%', background:'var(--muted-green)', filter:'blur(70px)', opacity:0.22, bottom:140, left:-50 }} />
        <div style={{ position:'absolute', width:180, height:180, borderRadius:'50%', background:'var(--dusty-rose)', filter:'blur(60px)', opacity:0.18, top:200, right:-30 }} />
      </div>

      {/* Page content */}
      <main className="relative z-10 pb-28">
        {children}
      </main>

      {/* Bottom navigation */}
      <BottomNav />
    </div>
  )
}
