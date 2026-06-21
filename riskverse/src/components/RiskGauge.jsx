import { useEffect, useRef } from 'react'

const COLOR_MAP = {
  critical: { stroke: '#f87171', bg: 'rgba(248,113,113,0.1)', label: 'CRITICAL', text: 'text-red-400' },
  high:     { stroke: '#fb923c', bg: 'rgba(251,146,60,0.1)',  label: 'HIGH',     text: 'text-orange-400' },
  medium:   { stroke: '#fbbf24', bg: 'rgba(251,191,36,0.1)', label: 'MEDIUM',   text: 'text-yellow-400' },
  low:      { stroke: '#4ade80', bg: 'rgba(74,222,128,0.1)', label: 'LOW',      text: 'text-green-400' },
}

function getLevel(score) {
  if (score >= 75) return 'critical'
  if (score >= 50) return 'high'
  if (score >= 25) return 'medium'
  return 'low'
}

export default function RiskGauge({ label, score, icon: Icon, delay = 0 }) {
  const circleRef = useRef(null)
  const level = getLevel(score)
  const { stroke, bg, label: levelLabel, text } = COLOR_MAP[level]

  const R = 45
  const circumference = 2 * Math.PI * R
  const offset = circumference - (score / 100) * circumference

  useEffect(() => {
    const el = circleRef.current
    if (!el) return
    el.style.strokeDasharray = circumference
    el.style.strokeDashoffset = circumference
    const timer = setTimeout(() => {
      el.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)'
      el.style.strokeDashoffset = offset
    }, delay)
    return () => clearTimeout(timer)
  }, [score, delay, circumference, offset])

  return (
    <div
      className="glass glass-hover rounded-2xl p-5 flex flex-col items-center gap-3"
      style={{ background: bg }}
    >
      <div className="relative w-28 h-28">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
          <circle
            ref={circleRef}
            cx="50" cy="50" r={R}
            fill="none"
            stroke={stroke}
            strokeWidth="8"
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${stroke})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {Icon && <Icon className="w-4 h-4 mb-0.5" style={{ color: stroke }} />}
          <span className="text-2xl font-bold text-white">{score}</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-white/70">{label}</p>
        <span className={`text-xs font-bold ${text} tracking-widest`}>{levelLabel}</span>
      </div>
    </div>
  )
}
