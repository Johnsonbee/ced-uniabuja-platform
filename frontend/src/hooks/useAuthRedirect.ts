import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export function useAuthRedirect() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      const redirectMap: Record<string, string> = {
        ADMIN: '/admin/dashboard',
        FACILITATOR: '/facilitator/dashboard',
        STUDENT: '/student/dashboard',
      }
      navigate(redirectMap[user.role] || '/')
    }
  }, [isLoading, isAuthenticated, user, navigate])
}

export function useRoleGuard(allowedRoles: string[]) {
  const { user, isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        navigate('/login')
      } else if (!allowedRoles.includes(user?.role || '')) {
        navigate('/unauthorized')
      }
    }
  }, [isLoading, isAuthenticated, user, allowedRoles, navigate])
}
