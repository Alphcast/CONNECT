import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoginForm from '../components/auth/LoginForm'
import SignupForm from '../components/auth/SignupForm'
import AuthLayout from '../components/layout/AuthLayout'

export default function LoginPage() {
  const { isAuthenticated } = useAuth()
  const [showSignup, setShowSignup] = useState(false)

  if (isAuthenticated) return <Navigate to="/" replace />

  return (
    <AuthLayout>
      <div>
        <LoginForm onSwitchToSignup={() => setShowSignup(true)} />
      </div>
      {showSignup && <SignupForm onClose={() => setShowSignup(false)} />}
    </AuthLayout>
  )
}
