import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { SystemNoticePage } from '@/pages/SystemNoticePage'
import { UnauthorizedPage } from '@/pages/UnauthorizedPage'

// ── LANDING PAGE (NEW) ──────────────────────
import CEDLandingPage from '@/pages/CEDLandingPage'

// Student Pages
import { StudentDashboard } from '@/pages/student/StudentDashboard'
import { BrowseCourses } from '@/pages/student/BrowseCourses'
import { MyBatch } from '@/pages/student/MyBatch'
import { StudentAttendance } from '@/pages/student/StudentAttendance'
import { StudentScores } from '@/pages/student/StudentScores'

// Facilitator Pages
import { FacilitatorDashboard } from '@/pages/facilitator/FacilitatorDashboard'
import { MyOfferings } from '@/pages/facilitator/MyOfferings'
import { FacilitatorAttendance } from '@/pages/facilitator/FacilitatorAttendance'
import { FacilitatorScores } from '@/pages/facilitator/FacilitatorScores'

// Admin Pages
import { AdminDashboard } from '@/pages/admin/AdminDashboard'
import { CourseCatalog } from '@/pages/admin/CourseCatalog'
import { BatchManagement } from '@/pages/admin/BatchManagement'
import { OfferingManagement } from '@/pages/admin/OfferingManagement'
import { StudentManagement } from '@/pages/admin/StudentManagement'
import { FacilitatorManagement } from '@/pages/admin/FacilitatorManagement'
import { AdminAttendance } from '@/pages/admin/AdminAttendance'
import { AdminScores } from '@/pages/admin/AdminScores'
import { Analytics } from '@/pages/admin/Analytics'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles: string[] }) {
  const { user, isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ced-600" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (!allowedRoles.includes(user?.role || '')) {
    return <Navigate to="/unauthorized" replace />
  }

  return <>{children}</>
}

function RoleRedirect() {
  const { user, isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ced-600" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  const redirectMap: Record<string, string> = {
    ADMIN: '/admin/dashboard',
    FACILITATOR: '/facilitator/dashboard',
    STUDENT: '/student/dashboard',
  }

  return <Navigate to={redirectMap[user?.role || ''] || '/'} replace />
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Landing page at root (outside PublicLayout to avoid double headers) */}
            <Route path="/" element={<CEDLandingPage />} />

            {/* ── PUBLIC ROUTES ───────────────── */}
            <Route path="/login" element={<SystemNoticePage />} />
            <Route path="/register" element={<SystemNoticePage />} />
            <Route path="/student/register" element={<SystemNoticePage />} />
            <Route path="/system-notice" element={<SystemNoticePage />} />

            <Route element={<PublicLayout />}>
              {/* Keep old home page accessible */}
              <Route path="/home" element={<HomePage />} />
            </Route>


            <Route path="/unauthorized" element={<UnauthorizedPage />} />

            {/* ── STUDENT ROUTES ──────────────── */}
            <Route element={<DashboardLayout />}>
              <Route
                path="/student/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['STUDENT']}>
                    <StudentDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/courses"
                element={
                  <ProtectedRoute allowedRoles={['STUDENT']}>
                    <BrowseCourses />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/batch"
                element={
                  <ProtectedRoute allowedRoles={['STUDENT']}>
                    <MyBatch />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/attendance"
                element={
                  <ProtectedRoute allowedRoles={['STUDENT']}>
                    <StudentAttendance />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/scores"
                element={
                  <ProtectedRoute allowedRoles={['STUDENT']}>
                    <StudentScores />
                  </ProtectedRoute>
                }
              />
            </Route>

            {/* ── FACILITATOR ROUTES ──────────── */}
            <Route element={<DashboardLayout />}>
              <Route
                path="/facilitator/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['FACILITATOR']}>
                    <FacilitatorDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/facilitator/offerings"
                element={
                  <ProtectedRoute allowedRoles={['FACILITATOR']}>
                    <MyOfferings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/facilitator/attendance"
                element={
                  <ProtectedRoute allowedRoles={['FACILITATOR']}>
                    <FacilitatorAttendance />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/facilitator/scores"
                element={
                  <ProtectedRoute allowedRoles={['FACILITATOR']}>
                    <FacilitatorScores />
                  </ProtectedRoute>
                }
              />
            </Route>

            {/* ── ADMIN ROUTES ────────────────── */}
            <Route element={<DashboardLayout />}>
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/courses"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <CourseCatalog />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/batches"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <BatchManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/offerings"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <OfferingManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/students"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <StudentManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/facilitators"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <FacilitatorManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/attendance"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <AdminAttendance />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/scores"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <AdminScores />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/analytics"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <Analytics />
                  </ProtectedRoute>
                }
              />
            </Route>

            {/* Catch-all redirect */}
            <Route path="*" element={<RoleRedirect />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  )
}

export default App