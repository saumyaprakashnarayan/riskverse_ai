export default function StatCard({ value, label, sub, color = 'cyan', icon: Icon }) {
  const colors = {
    cyan:   'from-cyan-500/20 to-cyan-500/0 border-cyan-500/20 text-cyan-400',
    purple: 'from-purple-500/20 to-purple-500/0 border-purple-500/20 text-purple-400',
    orange: 'from-orange-500/20 to-orange-500/0 border-orange-500/20 text-orange-400',
    green:  'from-green-500/20 to-green-500/0 border-green-500/20 text-green-400',
  }
  const cls = colors[color] || colors.cyan

  return (
    <div className={`rounded-2xl border bg-gradient-to-br p-5 ${cls} backdrop-blur-sm`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-3xl font-bold text-white">{value}</p>
          <p className="text-sm text-white/60 mt-0.5">{label}</p>
        </div>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
            <Icon className={`w-5 h-5 ${cls.split(' ').pop()}`} />
          </div>
        )}
      </div>
      {sub && <p className="text-xs text-white/40">{sub}</p>}
    </div>
  )
}
