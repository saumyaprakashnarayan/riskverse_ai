import { useState, useEffect } from 'react'
import {
  BarChart3, TrendingUp, MapPin, AlertTriangle, Brain,
  FileText, RefreshCw, ArrowUpRight, ArrowDownRight, Info, Building2
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, Legend, Cell
} from 'recharts'
import AlertCard from '../components/AlertCard'
import StatCard from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { api } from '../lib/api'

const LEVEL_COLORS = {
  CRITICAL: { bg: 'bg-red-500/15',    text: 'text-red-300',    border: 'border-red-500/30' },
  HIGH:     { bg: 'bg-orange-500/15', text: 'text-orange-300', border: 'border-orange-500/30' },
  MEDIUM:   { bg: 'bg-yellow-500/15', text: 'text-yellow-300', border: 'border-yellow-500/30' },
}

function RiskBar({ value }) {
  const color = value >= 75 ? '#f87171' : value >= 50 ? '#fb923c' : value >= 25 ? '#fbbf24' : '#4ade80'
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-mono w-6 text-right" style={{ color }}>{value}</span>
      <div className="flex-1 h-1.5 rounded-full bg-white/[0.06]">
        <div className="h-1.5 rounded-full" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  )
}

export default function InsurancePortal() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('risk')
  const [regions,  setRegions]  = useState([])
  const [claims,   setClaims]   = useState({ timeSeries: [], regional: [] })
  const [uw,       setUw]       = useState([])
  const [kpi,      setKpi]      = useState({})
  const [loading,  setLoading]  = useState(true)

  async function fetchAll() {
    setLoading(true)
    try {
      const [r, c, u, k] = await Promise.all([
        api.regions(), api.claimsForecast(), api.underwriting(), api.kpi(),
      ])
      setRegions(r.regions)
      setClaims(c)
      setUw(u.alerts)
      setKpi(k)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAll() }, [])

  if (loading) return (
    <div className="pt-20 min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-purple-400 border-t-transparent animate-spin" />
        <p className="text-white/40 text-sm">Loading intelligence suite...</p>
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
              <Building2 className="w-3.5 h-3.5 text-purple-400" />
              <span>{user?.company || user?.name}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-xs font-medium">AI Active</span>
            </div>
            <h1 className="text-3xl font-bold text-white">Risk Intelligence Portal</h1>
            <p className="text-white/40 text-sm mt-1">Portfolio-wide monitoring · India Coverage</p>
          </div>
          <button onClick={fetchAll}
            className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-white/10 text-sm text-white/60 hover:text-white transition-colors">
            <RefreshCw className="w-3.5 h-3.5" /> Sync Data
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard value={kpi.highRiskZones}      label="High-Risk Zones"        sub="3 added this month"   color="orange" icon={MapPin}       />
          <StatCard value={kpi.forecastedClaims}   label="Forecasted Claims Q3"   sub={kpi.claimsDelta + ' YoY'} color="red" icon={TrendingUp}  />
          <StatCard value={kpi.underwritingAlerts} label="Underwriting Alerts"    sub="Requires review"      color="purple" icon={AlertTriangle} />
          <StatCard value={kpi.forecastAccuracy}   label="Forecast Accuracy"      sub="Last 90 days"         color="green"  icon={Brain}         />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 p-1 glass rounded-xl border border-white/[0.06] w-fit">
          {[
            { id: 'risk',         label: 'Area Risk Intelligence',     icon: MapPin    },
            { id: 'forecast',     label: 'Claims Forecast',            icon: BarChart3 },
            { id: 'underwriting', label: 'Underwriting Intelligence',  icon: FileText  },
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

        {/* Area Risk */}
        {activeTab === 'risk' && (
          <div className="fade-in space-y-5">
            <div className="glass rounded-2xl border border-white/[0.06] overflow-hidden">
              <div className="px-6 py-4 border-b border-white/[0.05] flex items-center justify-between">
                <h2 className="text-sm font-semibold text-white">Regional Risk Matrix</h2>
                <span className="text-xs text-white/30">Scores out of 100</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.05]">
                      {['City','Flood','Heatwave','Disease','Accident','Overall','MoM'].map(h => (
                        <th key={h} className="px-5 py-3 text-left text-xs text-white/35 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {regions.map(({ city, state, flood, heat, disease, accident, overall, change }) => {
                      const lc = LEVEL_COLORS[overall] || LEVEL_COLORS.MEDIUM
                      return (
                        <tr key={city} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3.5 h-3.5 text-white/30" />
                              <span className="font-medium text-white">{city}</span>
                              <span className="text-xs text-white/30">{state}</span>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 w-28"><RiskBar value={flood} /></td>
                          <td className="px-5 py-3.5 w-28"><RiskBar value={heat} /></td>
                          <td className="px-5 py-3.5 w-28"><RiskBar value={disease} /></td>
                          <td className="px-5 py-3.5 w-28"><RiskBar value={accident} /></td>
                          <td className="px-5 py-3.5">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${lc.bg} ${lc.text} ${lc.border} border`}>{overall}</span>
                          </td>
                          <td className="px-5 py-3.5">
                            <div className={`flex items-center gap-1 text-xs font-semibold ${change > 0 ? 'text-red-400' : 'text-green-400'}`}>
                              {change > 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                              {Math.abs(change)}%
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 border border-white/[0.06]">
              <h2 className="text-sm font-semibold text-white mb-5">Forecasted Claims by City — Next Quarter</h2>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={claims.regional} margin={{ top: 0, right: 10, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="city" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#e2e8f0' }} formatter={v => [`${v} claims`, 'Forecast']} />
                  <Bar dataKey="claims" radius={[6,6,0,0]}>
                    {claims.regional.map(({ yoy }, i) => (
                      <Cell key={i} fill={yoy > 20 ? '#f87171' : yoy > 10 ? '#fb923c' : yoy > 0 ? '#fbbf24' : '#4ade80'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Claims Forecast */}
        {activeTab === 'forecast' && (
          <div className="fade-in space-y-5">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="glass rounded-2xl p-5 border border-red-500/20 bg-red-500/5 md:col-span-1">
                <p className="text-xs text-white/40 mb-1">Monsoon Season Forecast</p>
                <p className="text-3xl font-bold text-white">+25%</p>
                <p className="text-sm text-red-300 font-medium">Flood claims increase</p>
                <p className="text-xs text-white/35 mt-2">Expected Jul–Sep based on IMD forecasts and historical UP/Bihar flood patterns.</p>
              </div>
              <div className="glass rounded-2xl p-5 border border-orange-500/20 bg-orange-500/5">
                <p className="text-xs text-white/40 mb-1">Q3 2024 Health Claims</p>
                <p className="text-3xl font-bold text-white">+18%</p>
                <p className="text-sm text-orange-300 font-medium">Disease-related claims</p>
                <p className="text-xs text-white/35 mt-2">Elevated vector-borne disease risk across eastern India is the primary driver.</p>
              </div>
              <div className="glass rounded-2xl p-5 border border-yellow-500/20 bg-yellow-500/5">
                <p className="text-xs text-white/40 mb-1">Reserve Recommendation</p>
                <p className="text-3xl font-bold text-white">{kpi.reserveRec}</p>
                <p className="text-sm text-yellow-300 font-medium">Additional reserves</p>
                <p className="text-xs text-white/35 mt-2">AI recommends building buffer reserves ahead of expected Q3 claims spike.</p>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 border border-white/[0.06]">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-semibold text-white">Claim Volume Forecast — 2024</h2>
                <div className="flex items-center gap-4 text-xs text-white/40">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-purple-400 inline-block rounded" /> Actual</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-cyan-400 inline-block rounded" /> Forecast</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={claims.timeSeries} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#e2e8f0' }} />
                  <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                  <Line type="monotone" dataKey="actual"   stroke="#a78bfa" strokeWidth={2.5} dot={{ r: 4, fill: '#a78bfa' }} name="Actual Claims" connectNulls={false} />
                  <Line type="monotone" dataKey="forecast" stroke="#22d3ee" strokeWidth={2.5} strokeDasharray="6 3" dot={{ r: 4, fill: '#22d3ee' }} name="AI Forecast" />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 p-3 rounded-xl bg-cyan-500/8 border border-cyan-500/20 flex items-start gap-2">
                <Info className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <p className="text-xs text-cyan-300/80">
                  AI projects a <strong className="text-cyan-300">35% surge in claims</strong> during July–August driven by the monsoon flood corridor across Kanpur, Patna, and Kolkata. Recommended reserve adjustment: {kpi.reserveRec}.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Underwriting */}
        {activeTab === 'underwriting' && (
          <div className="fade-in space-y-4 max-w-4xl">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold text-white">AI Underwriting Recommendations</h2>
              <span className="text-xs bg-purple-500/20 text-purple-300 px-2.5 py-1 rounded-full font-bold">{uw.length} Recommendations</span>
            </div>
            {uw.map((u, i) => (
              <AlertCard key={i} title={u.region}
                message={`Finding: ${u.finding}\n\nRecommendation: ${u.action}`}
                severity={u.severity} tag={u.tag} />
            ))}
            <div className="glass rounded-2xl p-6 border border-purple-500/20 bg-purple-500/5 mt-6">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-semibold text-white">Portfolio-Level Strategy</h3>
              </div>
              <div className="space-y-3">
                {[
                  'Consider reinsurance treaties for the flood-prone northern belt ahead of monsoon season.',
                  `Implement dynamic pricing adjustments (+15–25%) for properties in CRITICAL flood zones.`,
                  'Launch awareness campaigns in high-risk cities to drive proactive policy renewals.',
                  `Build catastrophe reserves of ${kpi.reserveRec} for anticipated Q3 2024 weather-related claims.`,
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-white/60">
                    <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-300 text-xs flex items-center justify-center shrink-0 font-bold mt-0.5">{i+1}</span>
                    {pt}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
