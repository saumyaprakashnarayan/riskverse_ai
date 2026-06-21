import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Landing from './pages/Landing'
import AuthPage from './pages/AuthPage'
import CustomerPortal from './pages/CustomerPortal'
import InsurancePortal from './pages/InsurancePortal'

function HomeRoute() {
  const { user, loading } = useAuth()
  if (loading) return null
  if (user) return <Navigate to={user.role === 'insurer' ? '/insurer' : '/customer'} replace />
  return <><Navbar /><Landing /></>
}

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#030712]">
        <Routes>
          {/* Public */}
          <Route path="/"      element={<HomeRoute />} />
          <Route path="/login" element={<AuthPage />} />

          {/* Protected — customer */}
          <Route path="/customer" element={
            <ProtectedRoute role="customer">
              <Navbar /><CustomerPortal />
            </ProtectedRoute>
          } />

          {/* Protected — insurer */}
          <Route path="/insurer" element={
            <ProtectedRoute role="insurer">
              <Navbar /><InsurancePortal />
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  )
}
