'use client'
// src/components/ui/RecommendationCard.tsx

type Props = { color: string; text: string }

export default function RecommendationCard({ color, text }: Props) {
  return (
    <div className="glass-card flex items-start gap-3 px-4 py-3">
      <div className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
      <p className="text-sm leading-relaxed font-light" style={{ color: 'var(--text-mid)' }}>{text}</p>
    </div>
  )
}
