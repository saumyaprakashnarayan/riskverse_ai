import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import {
  Shield, Zap, BarChart3, MapPin, ArrowRight,
  Droplets, Thermometer, Activity, Car, Brain,
  TrendingUp, Users, Globe, ChevronRight, CheckCircle,
  Bell, FileText, Star, Building2
} from 'lucide-react'

/* ── Atmospheric animated hero background ── */
const BG_IMAGES = [
  'https://images.unsplash.com/photo-1605118814468-b7a6bbf0a7b2?auto=format&fit=crop&w=1600&q=75', // dark stormy sky
  'https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1600&q=75', // lightning storm
  'https://images.unsplash.com/photo-1561553590-267fc716698a?auto=format&fit=crop&w=1600&q=75', // flood aerial dark
]

function HeroBackground() {
  const drops = useMemo(() =>
    Array.from({ length: 55 }, (_, i) => ({
      left:     Math.random() * 100,
      delay:    Math.random() * 4,
      duration: 0.7 + Math.random() * 1.4,
      opacity:  0.08 + Math.random() * 0.22,
      width:    0.8 + Math.random() * 0.8,
      height:   12 + Math.random() * 22,
    })), [])

  const orbs = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => ({
      left:     10 + Math.random() * 80,
      top:      5  + Math.random() * 80,
      size:     160 + Math.random() * 280,
      duration: 14  + Math.random() * 16,
      delay:    Math.random() * 8,
      color:    i % 3 === 0 ? 'rgba(34,211,238,' : i % 3 === 1 ? 'rgba(167,139,250,' : 'rgba(59,130,246,',
      opacity:  0.10 + Math.random() * 0.10,
    })), [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Panning atmospheric photo */}
      <img
        src="https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1600&q=75"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.55, animation: 'bgPan 28s ease-in-out infinite' }}
      />

      {/* Dark gradient overlay — light enough to see the photo, heavy at bottom for text legibility */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(3,7,18,0.25) 0%, rgba(3,7,18,0.15) 35%, rgba(3,7,18,0.60) 75%, #030712 100%)' }} />

      {/* Subtle lightning flash */}
      <div className="absolute inset-0 bg-white"
        style={{ animation: 'lightningFlash 9s ease-in-out infinite', animationDelay: '3s' }} />

      {/* Drifting colour orbs */}
      {orbs.map((o, i) => (
        <div key={i} className="absolute rounded-full"
          style={{
            left: `${o.left}%`, top: `${o.top}%`,
            width: o.size, height: o.size,
            background: `radial-gradient(circle, ${o.color}${o.opacity}) 0%, transparent 70%)`,
            filter: 'blur(60px)',
            animation: `orbitDrift ${o.duration}s ease-in-out ${o.delay}s infinite`,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      {/* Rain streaks */}
      {drops.map((d, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${d.left}%`,
          top: '-40px',
          width:  `${d.width}px`,
          height: `${d.height}px`,
          borderRadius: '2px',
          background: `linear-gradient(to bottom, transparent, rgba(147,210,237,${d.opacity}))`,
          animation: `rainFall ${d.duration}s linear ${d.delay}s infinite`,
        }} />
      ))}
    </div>
  )
}

/* ── Risk category cards with real Unsplash photos ── */
const RISKS = [
  {
    label: 'Flood Risk',
    icon: Droplets,
    color: 'cyan',
    score: 82,
    level: 'CRITICAL',
    desc: 'Monsoon flooding, river overflow, and urban inundation mapped to your street.',
    img: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=600&q=80',
  },
  {
    label: 'Heatwave',
    icon: Thermometer,
    color: 'orange',
    score: 74,
    level: 'HIGH',
    desc: 'Dangerous heat spells tracked using satellite land-surface temperature feeds.',
    img: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?auto=format&fit=crop&w=600&q=80',
  },
  {
    label: 'Disease Outbreak',
    icon: Activity,
    color: 'purple',
    score: 55,
    level: 'MEDIUM',
    desc: 'Vector-borne and waterborne disease signals aggregated from health networks.',
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
  },
  {
    label: 'Road Accidents',
    icon: Car,
    color: 'red',
    score: 48,
    level: 'MEDIUM',
    desc: 'Accident hotspot density scoring per commute corridor and intersection.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80',
  },
]

const LEVEL_COLOR = {
  CRITICAL: 'text-red-400 bg-red-500/20 border-red-500/30',
  HIGH:     'text-orange-400 bg-orange-500/20 border-orange-500/30',
  MEDIUM:   'text-yellow-400 bg-yellow-500/20 border-yellow-500/30',
}

const BAR_COLOR = { cyan: '#22d3ee', orange: '#fb923c', purple: '#a78bfa', red: '#f87171' }

/* ── How it works ── */
const STEPS = [
  {
    step: '01',
    title: 'Sign Up & Set Your City',
    desc: 'Create a free citizen account. Pick your city from 8 monitored Indian metros. Your personalised risk profile is ready in seconds.',
    img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=600&q=80',
    color: 'cyan',
  },
  {
    step: '02',
    title: 'AI Analyses Your Risk',
    desc: 'Our models — including Physics-Informed Neural Networks and Spatio-Temporal Graph Transformers — score 4 risk perils for your area in real-time.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    color: 'purple',
  },
  {
    step: '03',
    title: 'Act Before Disaster Strikes',
    desc: 'Receive smart alerts, get AI-matched insurance plans, and share risk intelligence with your community before the next flood or heatwave hits.',
    img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
    color: 'green',
  },
]

/* ── Insurers features ── */
const INSURER_FEATURES = [
  { icon: MapPin,    text: 'Regional risk matrix across 8 cities' },
  { icon: TrendingUp,text: 'Predictive claims forecast for Q3' },
  { icon: Brain,     text: 'AI underwriting recommendations' },
  { icon: FileText,  text: 'Dynamic pricing intelligence' },
  { icon: Bell,      text: 'Real-time catastrophe alerts' },
  { icon: BarChart3, text: '94% forecast accuracy on 90-day window' },
]

/* ── Citizen features ── */
const CITIZEN_FEATURES = [
  { icon: MapPin,      text: 'Hyperlocal 4-peril risk scores' },
  { icon: Bell,        text: 'Smart alerts before disasters' },
  { icon: Shield,      text: 'AI-matched insurance plans' },
  { icon: CheckCircle, text: 'Personalised coverage recommendations' },
  { icon: TrendingUp,  text: 'Monthly risk trend analysis' },
  { icon: Globe,       text: 'Community-level risk intelligence' },
]

/* ── Logos / Insurer partners ── */
const INSURERS = ['HDFC Ergo', 'Bajaj Allianz', 'Star Health', 'ICICI Lombard', 'LIC of India', 'New India']

/* ── Stats ── */
const STATS = [
  { value: '50M+', label: 'Citizens Protected', icon: Users },
  { value: '8',    label: 'Cities Monitored',   icon: Globe },
  { value: '94%',  label: 'Forecast Accuracy',  icon: TrendingUp },
  { value: '6',    label: 'Insurer Partners',    icon: Building2 },
]

export default function Landing() {
  return (
    <div className="bg-grid min-h-screen overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden">
        <HeroBackground />
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/20 text-sm text-cyan-300 mb-8 slide-up">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            AI-Powered Community Risk Intelligence Platform
          </div>

          <h1 className="text-6xl md:text-7xl font-extrabold leading-[1.08] tracking-tight mb-6 text-white slide-up" style={{ animationDelay: '0.1s' }}>
            Predict Risk.<br />
            <span className="gradient-text">Build Resilience.</span><br />
            Protect Communities.
          </h1>

          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-10 slide-up" style={{ animationDelay: '0.2s' }}>
            RiskVerse AI analyses hyperlocal flood, heatwave, disease, and accident risks —
            giving citizens and insurers the intelligence they need <em className="text-white/70 not-italic">before</em> disaster strikes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 slide-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/login"
              className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-base hover:opacity-90 transition-all glow-cyan">
              <Users className="w-4 h-4" />
              Get My Risk Report
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/login"
              className="group flex items-center gap-2 px-7 py-3.5 rounded-xl glass border border-purple-500/30 text-purple-300 font-semibold text-base hover:bg-purple-500/10 transition-all">
              <BarChart3 className="w-4 h-4" />
              Insurer Intelligence Suite
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Floating dashboard card */}
        <div className="relative max-w-2xl mx-auto mt-16 fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="glass rounded-3xl p-6 border border-white/10 shadow-2xl animate-float">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium text-white/80">Kanpur, Uttar Pradesh</span>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-red-500/20 text-red-300 font-bold border border-red-500/30">LIVE MONITORING</span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[['Flood',82,'#f87171'],['Heat',61,'#fb923c'],['Air',45,'#fbbf24'],['Disease',37,'#4ade80']].map(([label,score,color]) => (
                <div key={label} className="bg-white/[0.04] rounded-xl p-3 text-center">
                  <p className="text-xs text-white/40 mb-1">{label}</p>
                  <p className="text-2xl font-extrabold" style={{ color }}>{score}</p>
                  <div className="mt-2 h-1 rounded-full bg-white/10">
                    <div className="h-1 rounded-full transition-all" style={{ width: `${score}%`, background: color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20">
              <p className="text-xs text-red-300"><span className="font-bold">⚠ Alert:</span> Heavy rainfall expected next week. Flood risk elevated. Review your coverage now.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="py-12 px-6 border-y border-white/[0.05]">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ value, label, icon: Icon }) => (
            <div key={label} className="text-center">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/5 mb-3">
                <Icon className="w-5 h-5 text-cyan-400" />
              </div>
              <p className="text-3xl font-extrabold gradient-text">{value}</p>
              <p className="text-sm text-white/40 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── RISK CATEGORIES WITH PHOTOS ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">What We Monitor</p>
            <h2 className="text-4xl font-bold text-white">Four perils. One intelligence platform.</h2>
            <p className="text-white/40 mt-3 max-w-xl mx-auto text-base">
              Every day our AI models ingest satellite feeds, weather data, health signals, and traffic patterns to score risk across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {RISKS.map(({ label, icon: Icon, color, score, level, desc, img }) => {
              const bar = BAR_COLOR[color]
              const lc  = LEVEL_COLOR[level]
              return (
                <div key={label} className="group glass rounded-2xl overflow-hidden border border-white/[0.06] hover:border-white/15 transition-all hover:-translate-y-1">
                  {/* Photo */}
                  <div className="relative h-44 overflow-hidden">
                    <img src={img} alt={label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${lc}`}>{level}</span>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <div className="flex items-center gap-1.5">
                        <Icon className="w-4 h-4" style={{ color: bar }} />
                        <span className="text-sm font-semibold text-white">{label}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-white/40">Risk Score</span>
                      <span className="text-xl font-extrabold" style={{ color: bar }}>{score}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.06] mb-3">
                      <div className="h-1.5 rounded-full" style={{ width: `${score}%`, background: bar }} />
                    </div>
                    <p className="text-xs text-white/45 leading-relaxed">{desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-6 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-3">How It Works</p>
            <h2 className="text-4xl font-bold text-white">From sign-up to safe — in three steps</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map(({ step, title, desc, img, color }, i) => {
              const c = { cyan: 'from-cyan-500 to-blue-500', purple: 'from-purple-500 to-violet-500', green: 'from-green-500 to-teal-500' }[color]
              return (
                <div key={step} className="group relative">
                  {/* Connector line */}
                  {i < 2 && (
                    <div className="hidden md:block absolute top-16 left-[calc(100%+0px)] w-full h-px bg-gradient-to-r from-white/15 to-transparent -translate-y-1/2 z-10" />
                  )}

                  <div className="glass rounded-2xl overflow-hidden border border-white/[0.06] group-hover:border-white/15 transition-all">
                    <div className="relative h-48 overflow-hidden">
                      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/30 to-transparent" />
                      <div className={`absolute top-4 left-4 w-10 h-10 rounded-xl bg-gradient-to-br ${c} flex items-center justify-center text-white font-extrabold text-sm shadow-lg`}>
                        {step}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold text-white mb-2">{title}</h3>
                      <p className="text-sm text-white/45 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── FOR CITIZENS + FOR INSURERS ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

          {/* Citizens */}
          <div className="relative rounded-3xl overflow-hidden border border-cyan-500/20">
            <img
              src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80"
              alt="City at night"
              className="absolute inset-0 w-full h-full object-cover opacity-15"
            />
            <div className="relative p-8 bg-gradient-to-br from-cyan-500/8 to-transparent">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-5">
                <Shield className="w-6 h-6 text-cyan-400" />
              </div>
              <span className="text-xs text-cyan-400 font-bold tracking-widest uppercase">For Citizens</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3">Know before the flood hits</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                Get a personalised risk report for your neighbourhood. Our AI scores flood, heatwave, disease, and accident risk in real-time — so you can act before the season changes.
              </p>
              <ul className="space-y-2.5 mb-7">
                {CITIZEN_FEATURES.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2.5 text-sm text-white/60">
                    <Icon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
              <Link to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-all glow-cyan">
                Get My Free Risk Report <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Insurers */}
          <div className="relative rounded-3xl overflow-hidden border border-purple-500/20">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
              alt="Data analytics"
              className="absolute inset-0 w-full h-full object-cover opacity-15"
            />
            <div className="relative p-8 bg-gradient-to-br from-purple-500/8 to-transparent">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-5">
                <BarChart3 className="w-6 h-6 text-purple-400" />
              </div>
              <span className="text-xs text-purple-400 font-bold tracking-widest uppercase">For Insurers</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3">AI-grade portfolio intelligence</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                Access area-level risk matrices, predict next quarter's claim volumes, and let AI flag underwriting risks before they become losses — across 8 major Indian cities.
              </p>
              <ul className="space-y-2.5 mb-7">
                {INSURER_FEATURES.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2.5 text-sm text-white/60">
                    <Icon className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
              <Link to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 text-white font-semibold text-sm hover:opacity-90 transition-all glow-purple">
                Access Intelligence Suite <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── INSURER PARTNERS ── */}
      <section className="py-14 px-6 border-y border-white/[0.05]">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs text-white/25 uppercase tracking-widest font-semibold mb-8">Insurance Plans from India's Most Trusted Providers</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {INSURERS.map(name => (
              <div key={name} className="px-5 py-2.5 rounded-xl glass border border-white/[0.06] text-sm text-white/40 font-semibold">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGY SECTION ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-4">The Technology</p>
              <h2 className="text-4xl font-bold text-white mb-5 leading-tight">
                State-of-the-art AI <br />
                <span className="gradient-text">built for real risk</span>
              </h2>
              <p className="text-white/45 leading-relaxed mb-8">
                Our ensemble of specialised models combines Physics-Informed Neural Networks for flood dynamics, Spatio-Temporal Graph Transformers for risk propagation, and Temporal Fusion Transformers for multi-step forecasting — all fused by a Mixture-of-Experts architecture for maximum accuracy.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['Physics-Informed NN', 'Flood dynamics'],
                  ['Graph Transformer', 'Risk propagation'],
                  ['Neural ODE + SEIR', 'Disease spread'],
                  ['Neural Hawkes Process', 'Accident clusters'],
                  ['Temporal Fusion TFT', 'Multi-step forecasts'],
                  ['Mixture of Experts', 'Ensemble fusion'],
                ].map(([name, sub]) => (
                  <div key={name} className="flex items-start gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                    <Zap className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-white/80">{name}</p>
                      <p className="text-xs text-white/35">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
                alt="AI Technology"
                className="rounded-3xl w-full h-80 object-cover"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20" />
              <div className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                    <Brain className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">94% Forecast Accuracy</p>
                    <p className="text-xs text-white/40">Validated on 90-day rolling window</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass rounded-3xl p-12 border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/8 via-transparent to-purple-500/8" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/60 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Free for citizens · No credit card required
              </div>
              <h2 className="text-4xl font-extrabold text-white mb-4">
                Start protecting yourself <span className="gradient-text">today</span>
              </h2>
              <p className="text-white/45 mb-8 max-w-xl mx-auto">
                Join thousands of Indians who use RiskVerse AI to stay one step ahead of floods, heatwaves, and outbreaks.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/login"
                  className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-base hover:opacity-90 transition-all glow-cyan">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/login"
                  className="flex items-center gap-2 px-8 py-4 rounded-xl glass border border-white/15 text-white/70 font-semibold text-base hover:text-white hover:border-white/30 transition-all">
                  <Building2 className="w-4 h-4" />
                  Insurer Sign-up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/[0.05] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold gradient-text text-lg">RiskVerse AI</span>
          </div>
          <p className="text-white/25 text-sm text-center">Predict Risk · Build Resilience · Protect Communities</p>
          <p className="text-white/20 text-xs">© 2024 RiskVerse AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
