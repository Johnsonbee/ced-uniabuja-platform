import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useAuthRedirect } from '@/hooks/useAuthRedirect'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Alert } from '@/components/ui/Alert'
import { GraduationCap, Eye, EyeOff, Mail, Hash } from 'lucide-react'
import { validateMatricNumber } from '@/utils/format'
import { Logo } from '@/components/ui/Logo'
import { SystemNoticePage } from './SystemNoticePage'
import toast from 'react-hot-toast'

export function LoginPage() {
  return <SystemNoticePage />

  const { login } = useAuth()
  const navigate = useNavigate()
  useAuthRedirect()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [loginType, setLoginType] = useState<'student' | 'staff'>('student')


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (loginType === 'student' && !validateMatricNumber(identifier)) {
      setError('Invalid matric number format. Use: NN/NNNAAA/NNN (e.g., 24/207BUS/973)')
      return
    }

    setIsLoading(true)
    try {
      await login(identifier, password)
      toast.success('Welcome back!')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-ced-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8 flex flex-col items-center">
          <Logo size="lg" showText={false} className="mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mt-2">Welcome to CED</h1>
          <p className="text-sm text-gray-500 mt-1">Centre for Entrepreneurship Development</p>
        </div>

        <Card padding="lg" shadow="lg">
          {/* Login Type Toggle */}
          <div className="flex gap-1 p-1 bg-gray-100 rounded-lg mb-6">
            <button
              type="button"
              onClick={() => { setLoginType('student'); setIdentifier(''); setError('') }}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                loginType === 'student'
                  ? 'bg-ced-600 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => { setLoginType('staff'); setIdentifier(''); setError('') }}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                loginType === 'staff'
                  ? 'bg-ced-600 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Staff
            </button>
          </div>

          {error && (
            <Alert variant="error" className="mb-4">
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label={loginType === 'student' ? 'Matric Number' : 'Email Address'}
              type={loginType === 'student' ? 'text' : 'email'}
              placeholder={loginType === 'student' ? '24/207BUS/973' : 'admin@ced.uniabuja.edu.ng'}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              leftIcon={loginType === 'student' ? <Hash className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              isLoading={isLoading}
            >
              Sign In
            </Button>
          </form>

          {loginType === 'student' && (
            <p className="text-center text-sm text-gray-500 mt-6">
              Don't have an account?{' '}
              <Link to="/register" className="text-ced-600 font-medium hover:text-ced-700">
                Register here
              </Link>
            </p>
          )}
        </Card>

        <p className="text-center text-xs text-gray-400 mt-6">
          © {new Date().getFullYear()} Centre for Entrepreneurship Development, UniAbuja
        </p>
      </div>
    </div>
  )
}