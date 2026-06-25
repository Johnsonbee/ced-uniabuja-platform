import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { StatCard } from '@/components/ui/StatCard'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { useApiQuery } from '@/hooks/useApi'
import api from '@/services/api'
import { formatDate } from '@/utils/format'
import {
  BookOpen,
  CalendarCheck,
  Award,
  Clock,
  ArrowRight,
  TrendingUp,
  AlertCircle,
} from 'lucide-react'

export function StudentDashboard() {
  const { user } = useAuth()

  const { data: registrations, isLoading: regLoading } = useApiQuery(
    ['student', 'registrations'],
    () => api.getStudentRegistrations()
  )

  const { data: attendance, isLoading: attLoading } = useApiQuery(
    ['student', 'attendance'],
    () => api.getStudentAttendance()
  )

  const { data: scores, isLoading: scoreLoading } = useApiQuery(
    ['student', 'scores'],
    () => api.getStudentScores()
  )

  const isLoading = regLoading || attLoading || scoreLoading

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading your dashboard..." />
  }

  const enrolledCount = registrations?.length || 0
  const attendanceRate = attendance?.length
    ? Math.round((attendance.filter((a: any) => a.status === 'present').length / attendance.length) * 100)
    : 0
  const publishedScores = scores?.filter((s: any) => s.published) || []
  const avgScore = publishedScores.length
    ? Math.round(publishedScores.reduce((sum: number, s: any) => sum + (s.total || 0), 0) / publishedScores.length)
    : 0

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'Student'}`}
        description="Here's an overview of your training progress"
      />

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Enrolled Courses"
          value={enrolledCount}
          icon={BookOpen}
          color="blue"
        />
        <StatCard
          title="Attendance Rate"
          value={`${attendanceRate}%`}
          icon={CalendarCheck}
          color="green"
        />
        <StatCard
          title="Average Score"
          value={avgScore || 'N/A'}
          icon={Award}
          color="amber"
        />
        <StatCard
          title="Active Sessions"
          value={registrations?.filter((r: any) => r.offering?.status === 'in_progress').length || 0}
          icon={Clock}
          color="purple"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* My Courses */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>My Courses</CardTitle>
                  <CardDescription>Courses you are currently enrolled in</CardDescription>
                </div>
                <Link to="/student/courses">
                  <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Browse All
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {registrations?.length > 0 ? (
                <div className="space-y-3">
                  {registrations.slice(0, 5).map((reg: any) => (
                    <div
                      key={reg.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-ced-100 rounded-lg flex items-center justify-center">
                          <BookOpen className="w-5 h-5 text-ced-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{reg.offering?.course?.name}</p>
                          <p className="text-xs text-gray-500">
                            {reg.offering?.batch?.name} • {reg.offering?.schedule}
                          </p>
                        </div>
                      </div>
                      <Badge status={reg.offering?.status || 'upcoming'} />
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No enrollments yet"
                  description="Browse available courses and enroll in a training program."
                  action={
                    <Link to="/student/courses">
                      <Button size="sm">Browse Courses</Button>
                    </Link>
                  }
                />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Scores */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Scores</CardTitle>
              <CardDescription>Your latest published results</CardDescription>
            </CardHeader>
            <CardContent>
              {publishedScores.length > 0 ? (
                <div className="space-y-3">
                  {publishedScores.slice(0, 5).map((score: any) => (
                    <div key={score.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{score.offering?.course?.name}</p>
                        <p className="text-xs text-gray-500">
                          Proj: {score.project || 0} | Asmt: {score.assessment || 0} | Attd: {score.attendance || 0}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-ced-700">{score.total}</p>
                        <p className="text-xs text-gray-400">Total</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No scores yet"
                  description="Scores will appear here once published by your facilitators."
                  icon={<AlertCircle className="w-8 h-8 text-gray-400" />}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-500 mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <Link to="/student/courses">
            <Button variant="outline" size="sm" leftIcon={<BookOpen className="w-4 h-4" />}>
              Browse Courses
            </Button>
          </Link>
          <Link to="/student/attendance">
            <Button variant="outline" size="sm" leftIcon={<CalendarCheck className="w-4 h-4" />}>
              Mark Attendance
            </Button>
          </Link>
          <Link to="/student/scores">
            <Button variant="outline" size="sm" leftIcon={<TrendingUp className="w-4 h-4" />}>
              View All Scores
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
