import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Alert } from '@/components/ui/Alert'
import { GraduationCap, Eye, EyeOff, Hash, User, Mail } from 'lucide-react'
import { validateMatricNumber } from '@/utils/format'
import { Logo } from '@/components/ui/Logo'
import { useAuth } from '@/context/AuthContext'
import api from '@/services/api'
import { SystemNoticePage } from './SystemNoticePage'
import toast from 'react-hot-toast'

export function RegisterPage() {
  return <SystemNoticePage />

  const navigate = useNavigate()
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    matricNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!validateMatricNumber(formData.matricNumber)) {
      setError('Invalid matric number format. Use: NN/NNNAAA/NNN')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    try {
      await api.request('POST', '/auth/register', {
        name: formData.name,
        matricNumber: formData.matricNumber,
        email: formData.email,
        password: formData.password,
        role: 'STUDENT',
      })
      
      // Auto-login the student after successful registration
      await login(formData.matricNumber, formData.password)
      setIsRegistered(true)
      toast.success('Account created successfully!')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isRegistered) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-ced-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8 flex flex-col items-center animate-fade-in">
            <Logo size="lg" showText={false} className="mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mt-2">Registration Successful!</h1>
          </div>

          <Card padding="lg" shadow="lg" className="text-center py-8 px-6 animate-slide-up">
            <div className="mx-auto w-16 h-16 bg-ced-100 rounded-full flex items-center justify-center mb-6 animate-pulse-slow">
              <GraduationCap className="w-10 h-10 text-ced-600 animate-bounce" style={{ animationDuration: '3s' }} />
            </div>
            
            <h2 className="text-xl font-bold text-gray-900 mb-2">Welcome to CED, {formData.name}!</h2>
            <p className="text-sm text-gray-600 mb-8 leading-relaxed">
              Your account has been created successfully. You can now browse our vocational programs and register for a batch.
            </p>

            <Button
              onClick={() => navigate('/student/courses')}
              className="w-full bg-ced-600 hover:bg-ced-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              Browse Courses
            </Button>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-ced-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 flex flex-col items-center">
          <Logo size="lg" showText={false} className="mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mt-2">Create Account</h1>
          <p className="text-sm text-gray-500 mt-1">Join CED and start your entrepreneurial journey</p>
        </div>

        <Card padding="lg" shadow="lg">
          {error && (
            <Alert variant="error" className="mb-4">
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              placeholder="Simeon Kuneno"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              leftIcon={<User className="w-4 h-4" />}
              required
            />

            <Input
              label="Matric Number"
              placeholder="24/207BUS/973"
              value={formData.matricNumber}
              onChange={(e) => handleChange('matricNumber', e.target.value)}
              leftIcon={<Hash className="w-4 h-4" />}
              helperText="(e.g., 24/207BUS/973)"
              required
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="student@example.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              leftIcon={<Mail className="w-4 h-4" />}
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Min. 8 characters"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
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

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              required
            />

            <Button
              type="submit"
              className="w-full"
              size="lg"
              isLoading={isLoading}
            >
              Create Account
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-ced-600 font-medium hover:text-ced-700">
              Sign in
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}
