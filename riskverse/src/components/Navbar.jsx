import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Shield, LogOut, ChevronRight, Users, BarChart3, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate     = useNavigate()
  const { user, logout } = useAuth()

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  const isInsurer = user?.role === 'insurer'

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center glow-cyan">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            <span className="gradient-text">RiskVerse</span>
            <span className="text-white/60 font-light"> AI</span>
          </span>
        </Link>

        {/* Nav links — only show when logged in */}
        {user && (
          <div className="flex items-center gap-1">
            {user.role === 'customer' && (
              <Link
                to="/customer"
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === '/customer'
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/20'
                    : 'text-white/50 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <Users className="w-3.5 h-3.5" /> Dashboard
              </Link>
            )}
            {user.role === 'insurer' && (
              <Link
                to="/insurer"
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === '/insurer'
                    ? 'bg-purple-500/15 text-purple-300 border border-purple-500/20'
                    : 'text-white/50 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" /> Intelligence Suite
              </Link>
            )}
          </div>
        )}

        {/* Right side */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* User chip */}
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg glass border text-xs ${
                isInsurer ? 'border-purple-500/20' : 'border-cyan-500/20'
              }`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                  isInsurer ? 'bg-purple-500/30' : 'bg-cyan-500/30'
                }`}>
                  {(user.company || user.name || '?')[0].toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <p className="text-white/80 font-medium leading-none">
                    {user.company || user.name}
                  </p>
                  <p className={`text-xs leading-none mt-0.5 ${isInsurer ? 'text-purple-400' : 'text-cyan-400'}`}>
                    {isInsurer ? 'Insurer' : user.city || 'Citizen'}
                  </p>
                </div>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg text-sm text-white/50 hover:text-white transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/login"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity glow-cyan"
              >
                Get Started <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
