import { AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react'

const CONFIG = {
  critical: { icon: XCircle,       border: 'border-red-500/30',    bg: 'bg-red-500/5',    icon_c: 'text-red-400',    badge: 'bg-red-500/20 text-red-300' },
  high:     { icon: AlertTriangle, border: 'border-orange-500/30', bg: 'bg-orange-500/5', icon_c: 'text-orange-400', badge: 'bg-orange-500/20 text-orange-300' },
  medium:   { icon: Info,          border: 'border-yellow-500/30', bg: 'bg-yellow-500/5', icon_c: 'text-yellow-400', badge: 'bg-yellow-500/20 text-yellow-300' },
  low:      { icon: CheckCircle,   border: 'border-green-500/30',  bg: 'bg-green-500/5',  icon_c: 'text-green-400',  badge: 'bg-green-500/20 text-green-300' },
}

export default function AlertCard({ title, message, severity = 'medium', time, tag }) {
  const { icon: Icon, border, bg, icon_c, badge } = CONFIG[severity] || CONFIG.medium

  return (
    <div className={`rounded-xl border ${border} ${bg} p-4 flex gap-3 transition-all duration-200 hover:scale-[1.01]`}>
      <div className="mt-0.5 shrink-0">
        <Icon className={`w-5 h-5 ${icon_c}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <p className="text-sm font-semibold text-white">{title}</p>
          {tag && (
            <span className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded-full ${badge}`}>
              {tag}
            </span>
          )}
        </div>
        <p className="text-xs text-white/55 leading-relaxed">{message}</p>
        {time && <p className="text-xs text-white/30 mt-1.5">{time}</p>}
      </div>
    </div>
  )
}
