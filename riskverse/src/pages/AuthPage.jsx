import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Shield, Users, BarChart3, Eye, EyeOff,
  ArrowLeft, MapPin, Building2, Mail, Lock, User, ChevronRight
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const CITIES = [
  // North India
  'Delhi', 'Kanpur', 'Lucknow', 'Agra', 'Varanasi', 'Patna', 'Amritsar', 'Chandigarh', 'Jodhpur',
  // West India
  'Mumbai', 'Pune', 'Ahmedabad', 'Surat', 'Nagpur', 'Indore', 'Bhopal',
  // South India
  'Chennai', 'Hyderabad', 'Bengaluru', 'Kochi', 'Coimbatore', 'Visakhapatnam',
  // East India
  'Kolkata', 'Bhubaneswar', 'Guwahati', 'Jaipur',
].sort()

const RISK_PREVIEW = [
  { label: 'Flood',   score: 82, color: '#f87171' },
  { label: 'Heat',    score: 61, color: '#fb923c' },
  { label: 'Disease', score: 55, color: '#fbbf24' },
  { label: 'AQI',     score: 48, color: '#4ade80' },
]

export default function AuthPage() {
  const navigate = useNavigate()
  const { login, register } = useAuth()

  const [mode,     setMode]     = useState('login')   // 'login' | 'signup'
  const [role,     setRole]     = useState('customer')
  const [showPwd,  setShowPwd]  = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  const [form, setForm] = useState({
    name: '', email: '', password: '', city: 'Kanpur',
    company: '', contactPerson: '',
  })

  function set(field) {
    return (e) => setForm(f => ({ ...f, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      let user
      if (mode === 'login') {
        user = await login(form.email, form.password)
      } else {
        const payload = {
          name:    role === 'insurer' ? (form.company || form.name) : form.name,
          email:   form.email,
          password:form.password,
          role,
          city:           role === 'customer' ? form.city : undefined,
          company:        role === 'insurer'  ? form.company : undefined,
          contactPerson:  role === 'insurer'  ? form.contactPerson : undefined,
        }
        user = await register(payload)
      }
      navigate(user.role === 'insurer' ? '/insurer' : '/customer', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const isInsurer = role === 'insurer'

  return (
    <div className="min-h-screen flex bg-[#030712] overflow-hidden">
      {/* Ambient blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-48 w-[500px] h-[500px] rounded-full bg-cyan-500/6 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-48 w-[500px] h-[500px] rounded-full bg-purple-500/6 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* ── Left panel — branding ── */}
      <div className="hidden lg:flex lg:w-[55%] flex-col justify-between p-12 relative bg-grid">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center glow-cyan">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl">
            <span className="gradient-text">RiskVerse</span>
            <span className="text-white/50 font-light"> AI</span>
          </span>
        </Link>

        <div className="max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-cyan-500/20 text-xs text-cyan-300 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            AI Risk Intelligence — Live
          </div>
          <h1 className="text-5xl font-extrabold text-white leading-tight mb-4">
            Predict risk<br />
            <span className="gradient-text">before it hits.</span>
          </h1>
          <p className="text-white/45 text-lg leading-relaxed mb-10">
            Real-time community risk intelligence powered by Neural ODE, Physics-Informed AI, and Spatio-Temporal Graph Networks.
          </p>

          {/* Live risk card preview */}
          <div className="glass rounded-2xl p-5 border border-white/[0.08] animate-float">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-xs text-white/60 font-medium">Kanpur, UP — Live</span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 font-bold">CRITICAL</span>
            </div>
            <div className="grid grid-cols-4 gap-2.5 mb-4">
              {RISK_PREVIEW.map(({ label, score, color }) => (
                <div key={label} className="bg-white/[0.04] rounded-xl p-2.5 text-center">
                  <p className="text-xs text-white/40 mb-1">{label}</p>
                  <p className="text-lg font-bold" style={{ color }}>{score}</p>
                  <div className="mt-1.5 h-1 rounded-full bg-white/[0.08]">
                    <div className="h-1 rounded-full transition-all" style={{ width: `${score}%`, background: color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20">
              <p className="text-xs text-red-300">
                <span className="font-bold">AI Alert:</span> Heavy rainfall (120mm+) forecast next week. Flood risk critical.
              </p>
            </div>
          </div>
        </div>

        <p className="text-white/20 text-xs">
          "Predict Risk. Build Resilience. Protect Communities."
        </p>
      </div>

      {/* ── Right panel — form ── */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 relative z-10">
        <div className="w-full max-w-[420px]">

          {/* Back link (mobile only shows logo) */}
          <Link to="/" className="flex lg:hidden items-center gap-2 mb-8">
            <ArrowLeft className="w-4 h-4 text-white/40" />
            <span className="text-sm text-white/40">Back to home</span>
          </Link>

          {/* Role switcher */}
          <div className="flex gap-2 p-1 glass rounded-xl border border-white/[0.06] mb-6">
            {[
              { id: 'customer', label: 'Citizen',  icon: Users },
              { id: 'insurer',  label: 'Insurer',   icon: BarChart3 },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => { setRole(id); setError('') }}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  role === id
                    ? id === 'customer'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    : 'text-white/40 hover:text-white/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          {/* Mode toggle */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-1">
              {mode === 'login'
                ? `Welcome back${isInsurer ? ', partner' : ''}`
                : `${isInsurer ? 'Partner' : 'Citizen'} sign up`}
            </h2>
            <p className="text-sm text-white/40">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}
                className={`font-semibold ${isInsurer ? 'text-purple-400' : 'text-cyan-400'} hover:underline`}
              >
                {mode === 'login' ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>

          {/* Error banner */}
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name / Company (signup only) */}
            {mode === 'signup' && (
              isInsurer ? (
                <>
                  <Field icon={Building2} placeholder="Company name" value={form.company} onChange={set('company')} required />
                  <Field icon={User} placeholder="Your name (contact person)" value={form.contactPerson} onChange={set('contactPerson')} required />
                </>
              ) : (
                <Field icon={User} placeholder="Full name" value={form.name} onChange={set('name')} required />
              )
            )}

            <Field icon={Mail} type="email" placeholder="Email address" value={form.email} onChange={set('email')} required />

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
              <input
                type={showPwd ? 'text' : 'password'}
                placeholder="Password"
                value={form.password}
                onChange={set('password')}
                required
                minLength={6}
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 pl-10 pr-11 text-sm text-white placeholder-white/25 focus:outline-none focus:border-white/20 focus:bg-white/[0.06] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPwd(v => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
              >
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* City picker (customer signup only) */}
            {mode === 'signup' && !isInsurer && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 px-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-xs text-white/50 font-medium">Your City — AI will analyse live risk for this location</span>
                </div>
                <CityPicker value={form.city} onChange={v => setForm(f => ({ ...f, city: v }))} />
              </div>
            )}

            {/* Demo hint */}
            {mode === 'login' && (
              <p className="text-xs text-white/25 text-center">
                Demo: {isInsurer ? 'insurer@demo.com' : 'customer@demo.com'} / demo123
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white transition-all ${
                loading ? 'opacity-60 cursor-not-allowed' : 'hover:opacity-90 active:scale-[0.98]'
              } ${isInsurer
                ? 'bg-gradient-to-r from-purple-500 to-violet-600 glow-purple'
                : 'bg-gradient-to-r from-cyan-500 to-blue-600 glow-cyan'
              }`}
            >
              {loading
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <>
                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                    <ChevronRight className="w-4 h-4" />
                  </>
              }
            </button>
          </form>

          {/* Terms */}
          {mode === 'signup' && (
            <p className="text-xs text-white/25 text-center mt-4">
              By creating an account you agree to our Terms of Service and Privacy Policy.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function CityPicker({ value, onChange }) {
  const [query, setQuery] = useState('')
  const filtered = CITIES.filter(c => c.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] overflow-hidden focus-within:border-cyan-500/40 focus-within:bg-white/[0.06] transition-all">
      {/* Search input */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-white/[0.06]">
        <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
        <input
          type="text"
          placeholder="Search city..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="flex-1 bg-transparent text-sm text-white placeholder-white/25 focus:outline-none"
        />
        {value && <span className="text-xs text-cyan-300 font-semibold shrink-0">{value}</span>}
      </div>
      {/* City grid */}
      <div className="max-h-36 overflow-y-auto p-2 grid grid-cols-3 gap-1 custom-scroll">
        {filtered.map(city => (
          <button
            key={city}
            type="button"
            onClick={() => { onChange(city); setQuery('') }}
            className={`text-xs px-2 py-1.5 rounded-lg text-left font-medium transition-all truncate ${
              value === city
                ? 'bg-cyan-500/25 text-cyan-300 border border-cyan-500/40'
                : 'text-white/50 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            {city}
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-3 text-xs text-white/25 text-center py-2">No cities found</p>
        )}
      </div>
    </div>
  )
}

// Reusable input field component
function Field({ icon: Icon, type = 'text', placeholder, value, onChange, required }) {
  return (
    <div className="relative">
      <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 pointer-events-none" />
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 pl-10 text-sm text-white placeholder-white/25 focus:outline-none focus:border-white/20 focus:bg-white/[0.06] transition-all"
      />
    </div>
  )
}
