import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Alert } from '@/components/ui/Alert'
import { GraduationCap, Eye, EyeOff, Hash, User, Phone } from 'lucide-react'
import { validateMatricNumber } from '@/utils/format'
import { Logo } from '@/components/ui/Logo'
import api from '@/services/api'
import toast from 'react-hot-toast'

export function RegisterPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    matricNumber: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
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
        phone: formData.phone,
        password: formData.password,
        role: 'STUDENT',
      })
      toast.success('Account created successfully!')
      navigate('/login')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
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
              label="Phone Number"
              type="tel"
              placeholder="+234 800 000 0000"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              leftIcon={<Phone className="w-4 h-4" />}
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
