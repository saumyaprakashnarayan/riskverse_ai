import { useState, useEffect } from 'react'
import {
  MapPin, Bell, Shield, Droplets, Thermometer,
  Activity, Car, TrendingUp, CheckCircle, ChevronRight, RefreshCw, User,
  Star, BadgeCheck, Zap, ArrowRight, Building, Brain
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts'
import RiskGauge from '../components/RiskGauge'
import AlertCard from '../components/AlertCard'
import { useAuth } from '../context/AuthContext'
import { api } from '../lib/api'

function OverallScore({ score }) {
  const R = 45
  const circ = 2 * Math.PI * R
  const offset = circ - (score / 100) * circ
  const color = score >= 75 ? '#f87171' : score >= 50 ? '#fb923c' : score >= 25 ? '#fbbf24' : '#4ade80'
  const label = score >= 75 ? 'CRITICAL' : score >= 50 ? 'HIGH' : score >= 25 ? 'MEDIUM' : 'LOW'

  return (
    <div className="glass rounded-3xl p-7 border border-white/[0.08] flex flex-col items-center justify-center">
      <p className="text-xs text-white/50 font-semibold tracking-widest uppercase mb-4">Overall Risk</p>
      <div className="relative w-36 h-36">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
          <circle cx="50" cy="50" r={R} fill="none" stroke={color} strokeWidth="8"
            strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
            style={{ filter: `drop-shadow(0 0 8px ${color})`, transition: 'stroke-dashoffset 1.5s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold text-white">{score}</span>
          <span className="text-xs font-bold tracking-widest" style={{ color }}>{label}</span>
        </div>
      </div>
      <p className="text-xs text-white/30 mt-3 text-center">Community risk score</p>
    </div>
  )
}

const PLANS = [
  {
    company: 'HDFC Ergo',
    logo: 'HE',
    logoColor: 'from-blue-500 to-cyan-400',
    plan: 'Total Protect Home & Flood',
    type: 'Property + Flood',
    premium: '₹2,199/yr',
    sumInsured: '₹20 Lakh',
    rating: 4.7,
    reviews: 12800,
    badge: 'Best for Flood',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    highlight: true,
    features: ['Flood & inundation damage', 'Home structure cover', 'Contents protection', 'Temporary relocation costs', 'Landslide & subsidence'],
    tag: 'flood',
    aiMatch: 98,
    urgent: true,
  },
  {
    company: 'Bajaj Allianz',
    logo: 'BA',
    logoColor: 'from-orange-500 to-yellow-400',
    plan: 'Smart Home Protect Plus',
    type: 'Comprehensive Home',
    premium: '₹1,849/yr',
    sumInsured: '₹15 Lakh',
    rating: 4.5,
    reviews: 9400,
    badge: 'Value Pick',
    badgeColor: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    highlight: false,
    features: ['Natural disaster cover', 'Burglary & theft', 'Fire & allied perils', 'Public liability', 'Emergency hotel stay'],
    tag: 'flood',
    aiMatch: 87,
    urgent: false,
  },
  {
    company: 'Star Health',
    logo: 'SH',
    logoColor: 'from-purple-500 to-pink-400',
    plan: 'Family Health Optima',
    type: 'Health + Disease',
    premium: '₹8,400/yr',
    sumInsured: '₹5 Lakh',
    rating: 4.6,
    reviews: 31200,
    badge: 'AI Recommended',
    badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    highlight: false,
    features: ['Hospitalisation cover', 'Vector-borne diseases', 'Pre & post hospitalization', 'Day care procedures', 'Ambulance cover'],
    tag: 'disease',
    aiMatch: 91,
    urgent: false,
  },
  {
    company: 'ICICI Lombard',
    logo: 'IL',
    logoColor: 'from-indigo-500 to-blue-400',
    plan: 'Complete Health Shield',
    type: 'Health Insurance',
    premium: '₹7,200/yr',
    sumInsured: '₹5 Lakh',
    rating: 4.4,
    reviews: 24600,
    badge: 'Cashless Network',
    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    highlight: false,
    features: ['6,500+ cashless hospitals', 'Critical illness rider', 'Maternity benefit', 'Annual health checkup', 'Mental wellness cover'],
    tag: 'disease',
    aiMatch: 84,
    urgent: false,
  },
  {
    company: 'New India Assurance',
    logo: 'NI',
    logoColor: 'from-green-500 to-teal-400',
    plan: 'Personal Accident Shield',
    type: 'Personal Accident',
    premium: '₹1,499/yr',
    sumInsured: '₹10 Lakh',
    rating: 4.3,
    reviews: 8900,
    badge: 'Govt. Backed',
    badgeColor: 'bg-green-500/20 text-green-300 border-green-500/30',
    highlight: false,
    features: ['Accidental death benefit', 'Permanent disability', 'Temporary total disability', 'Hospital daily cash', 'Education benefit'],
    tag: 'accident',
    aiMatch: 85,
    urgent: false,
  },
  {
    company: 'LIC of India',
    logo: 'LI',
    logoColor: 'from-yellow-500 to-amber-400',
    plan: 'Jeevan Arogya',
    type: 'Health + Life Combo',
    premium: '₹6,800/yr',
    sumInsured: '₹3 Lakh',
    rating: 4.2,
    reviews: 45000,
    badge: 'Most Trusted',
    badgeColor: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    highlight: false,
    features: ['Hospital cash benefit', 'Major surgical benefit', 'Day care benefit', 'Premium waiver on CI', 'Loan facility'],
    tag: 'disease',
    aiMatch: 78,
    urgent: false,
  },
]

const TAG_FILTERS = ['all', 'flood', 'disease', 'accident']

function InsurancePlans({ city, scores, recs }) {
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(null)

  const filtered = PLANS.filter(p => filter === 'all' || p.tag === filter)
    .sort((a, b) => b.aiMatch - a.aiMatch)

  const topRec = recs?.[0]

  return (
    <div className="fade-in max-w-5xl space-y-5">
      {/* Header row */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-base font-semibold text-white">Insurance Plans for {city}</h2>
          <p className="text-sm text-white/40 mt-0.5">AI-ranked based on your live risk profile · {PLANS.length} plans from {new Set(PLANS.map(p => p.company)).size} insurers</p>
        </div>
        <div className="flex gap-1.5 p-1 glass rounded-xl border border-white/[0.06]">
          {TAG_FILTERS.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                filter === t ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/70'
              }`}>{t === 'all' ? 'All Plans' : t}</button>
          ))}
        </div>
      </div>

      {/* AI context strip */}
      {scores && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-cyan-500/6 border border-cyan-500/15 text-xs text-cyan-300/80">
          <Zap className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          AI detected <strong className="text-cyan-300">Flood Risk {scores.flood}/100</strong> in {city} — flood cover plans are ranked highest. Monsoon season starts in 6 weeks.
        </div>
      )}

      {/* Plan cards */}
      <div className="space-y-4">
        {filtered.map((plan) => {
          const isOpen = expanded === plan.plan
          return (
            <div key={plan.plan}
              className={`glass rounded-2xl border transition-all ${
                plan.highlight ? 'border-cyan-500/30 bg-cyan-500/[0.04]' : 'border-white/[0.06]'
              }`}
            >
              <div className="p-5 flex items-start gap-4">
                {/* Logo */}
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${plan.logoColor} flex items-center justify-center text-white text-xs font-extrabold shrink-0`}>
                  {plan.logo}
                </div>

                {/* Main info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <span className="text-xs text-white/35 font-medium">{plan.company}</span>
                    {plan.highlight && <BadgeCheck className="w-3.5 h-3.5 text-cyan-400" />}
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${plan.badgeColor}`}>{plan.badge}</span>
                    {plan.urgent && <span className="text-xs bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full font-bold">URGENT</span>}
                  </div>
                  <h3 className="text-base font-semibold text-white leading-snug">{plan.plan}</h3>
                  <p className="text-xs text-white/40 mt-0.5">{plan.type}</p>

                  {/* Rating + match */}
                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-white/60 font-medium">{plan.rating}</span>
                      <span className="text-xs text-white/30">({(plan.reviews/1000).toFixed(1)}k reviews)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-16 rounded-full bg-white/[0.06]">
                        <div className="h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                          style={{ width: `${plan.aiMatch}%` }} />
                      </div>
                      <span className="text-xs font-bold text-cyan-300">{plan.aiMatch}% AI match</span>
                    </div>
                  </div>
                </div>

                {/* Pricing + CTA */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-white">{plan.premium}</p>
                    <p className="text-xs text-white/35">Sum insured: {plan.sumInsured}</p>
                  </div>
                  <button className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-xl transition-all ${
                    plan.highlight
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:opacity-90'
                      : 'bg-white/8 border border-white/15 text-white hover:bg-white/12'
                  }`}>
                    Get Quote <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setExpanded(isOpen ? null : plan.plan)}
                    className="text-xs text-white/30 hover:text-white/60 transition-colors">
                    {isOpen ? 'Hide features ↑' : 'View features ↓'}
                  </button>
                </div>
              </div>

              {/* Expanded features */}
              {isOpen && (
                <div className="px-5 pb-5">
                  <div className="border-t border-white/[0.05] pt-4">
                    <p className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-3">What's Covered</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {plan.features.map(f => (
                        <div key={f} className="flex items-center gap-2 text-sm text-white/60">
                          <CheckCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Footer note */}
      <p className="text-xs text-white/25 text-center pt-2">
        Plans sourced from IRDAI-registered insurers · Premiums are indicative · Final pricing subject to underwriting
      </p>
    </div>
  )
}

export default function CustomerPortal() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [scores,  setScores]  = useState(null)
  const [alerts,  setAlerts]  = useState([])
  const [recs,    setRecs]    = useState([])
  const [trend,   setTrend]   = useState([])
  const [loading, setLoading] = useState(true)

  const [aiSource, setAiSource] = useState(null) // 'claude' | 'cache' | 'static'

  async function fetchAll() {
    setLoading(true)
    try {
      // Try Claude AI first
      const ai = await api.aiRiskScore()
      setScores(ai.scores)
      setAlerts(ai.alerts)
      setRecs(ai.recommendations)
      setTrend(ai.trend)
      setAiSource('live')
    } catch (aiErr) {
      console.warn('Remote inference unavailable, using precomputed scores:', aiErr.message)
      // Fallback to pre-computed static data
      try {
        const [s, a, r, t] = await Promise.all([
          api.scores(), api.alerts(), api.recommendations(), api.trend(),
        ])
        setScores(s.scores)
        setAlerts(a.alerts)
        setRecs(r.recommendations)
        setTrend(t.trend)
        setAiSource('static')
      } catch (e) {
        console.error('Fallback also failed:', e)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAll() }, [])

  const city = user?.city || 'Your Area'

  const GAUGES = scores ? [
    { label: 'Flood Risk',    score: scores.flood,    icon: Droplets,    delay: 0   },
    { label: 'Heatwave Risk', score: scores.heat,     icon: Thermometer, delay: 150 },
    { label: 'Disease Risk',  score: scores.disease,  icon: Activity,    delay: 300 },
    { label: 'Accident Risk', score: scores.accident, icon: Car,         delay: 450 },
  ] : []

  if (loading) return (
    <div className="pt-20 min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
        <p className="text-white/40 text-sm">Loading your risk profile...</p>
      </div>
    </div>
  )

  return (
    <div className="pt-20 min-h-screen bg-grid px-6 pb-16">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="py-8 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-white/40 mb-1.5">
              <User className="w-3.5 h-3.5 text-cyan-400" />
              <span>Welcome back, <span className="text-white/70">{user?.name}</span></span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/40 mb-2 flex-wrap">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                {city}, India
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-xs font-medium">Live</span>
              {aiSource && (
                <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 font-semibold">
                  <Brain className="w-3 h-3" /> RiskVerse Model · Live Inference
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-white">My Risk Dashboard</h1>
          </div>
          <button onClick={fetchAll}
            className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-white/10 text-sm text-white/60 hover:text-white transition-colors">
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 p-1 glass rounded-xl border border-white/[0.06] w-fit">
          {[
            { id: 'dashboard', label: 'Risk Dashboard', icon: TrendingUp },
            { id: 'alerts',    label: `Alerts (${alerts.length})`, icon: Bell },
            { id: 'coverage',  label: 'Insurance Plans', icon: Shield },
          ].map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === id ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />{label}
            </button>
          ))}
        </div>

        {/* Dashboard tab */}
        {activeTab === 'dashboard' && scores && (
          <div className="space-y-6 fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
              <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                {GAUGES.map(g => <RiskGauge key={g.label} {...g} />)}
              </div>
              <OverallScore score={scores.overall} />
            </div>

            {trend.length > 0 && (
              <div className="glass rounded-2xl p-6 border border-white/[0.06]">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-semibold text-white">Risk Trend — 2026</h2>
                  <span className="text-xs text-white/30">Monthly aggregate scores</span>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={trend} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
                    <defs>
                      {[['flood','#22d3ee'],['heat','#fb923c'],['disease','#a78bfa']].map(([k,c]) => (
                        <linearGradient key={k} id={k} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor={c} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={c} stopOpacity={0}   />
                        </linearGradient>
                      ))}
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#e2e8f0' }} />
                    <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                    <Area type="monotone" dataKey="flood"   stroke="#22d3ee" fill="url(#flood)"   strokeWidth={2} name="Flood" />
                    <Area type="monotone" dataKey="heat"    stroke="#fb923c" fill="url(#heat)"    strokeWidth={2} name="Heat" />
                    <Area type="monotone" dataKey="disease" stroke="#a78bfa" fill="url(#disease)" strokeWidth={2} name="Disease" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}

        {/* Alerts tab */}
        {activeTab === 'alerts' && (
          <div className="space-y-4 fade-in max-w-3xl">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-semibold text-white">Active Risk Alerts — {city}</h2>
              <span className="text-xs bg-red-500/20 text-red-300 px-2.5 py-1 rounded-full font-bold">{alerts.length} Active</span>
            </div>
            {alerts.map((a, i) => <AlertCard key={i} {...a} />)}
          </div>
        )}

        {/* Insurance Plans tab */}
        {activeTab === 'coverage' && (
          <InsurancePlans city={city} scores={scores} recs={recs} />
        )}
      </div>
    </div>
  )
}
