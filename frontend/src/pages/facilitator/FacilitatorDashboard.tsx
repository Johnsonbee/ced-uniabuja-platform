import React from 'react'
import { Link } from 'react-router-dom'
import { useApiQuery } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { StatCard } from '@/components/ui/StatCard'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { formatDate } from '@/utils/format'
import {
  GraduationCap,
  Users,
  ClipboardCheck,
  Award,
  ArrowRight,
  Clock,
  MapPin,
} from 'lucide-react'

export function FacilitatorDashboard() {
  const { data: offerings, isLoading } = useApiQuery(
    ['facilitator', 'offerings'],
    () => api.getFacilitatorOfferings()
  )

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading dashboard..." />
  }

  const activeOfferings = offerings?.filter((o: any) => o.status === 'in_progress') || []
  const upcomingOfferings = offerings?.filter((o: any) => o.status === 'open_for_registration' || o.status === 'upcoming') || []
  const completedOfferings = offerings?.filter((o: any) => o.status === 'completed') || []

  const totalStudents = offerings?.reduce((sum: number, o: any) => sum + (o.enrolledCount || 0), 0) || 0

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Facilitator Dashboard"
        description="Manage your assigned courses, attendance, and scores"
      />

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Active Courses"
          value={activeOfferings.length}
          icon={GraduationCap}
          color="blue"
        />
        <StatCard
          title="Total Students"
          value={totalStudents}
          icon={Users}
          color="green"
        />
        <StatCard
          title="Upcoming"
          value={upcomingOfferings.length}
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="Completed"
          value={completedOfferings.length}
          icon={Award}
          color="purple"
        />
      </div>

      {/* Active Offerings */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Active Courses</CardTitle>
              <CardDescription>Courses currently in progress</CardDescription>
            </div>
            <Link to="/facilitator/offerings">
              <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                View All
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {activeOfferings.length > 0 ? (
            <div className="space-y-3">
              {activeOfferings.map((offering: any) => (
                <div
                  key={offering.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-ced-100 rounded-lg flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-ced-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{offering.course?.name}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {offering.venue}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {offering.schedule}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{offering.enrolledCount}</p>
                      <p className="text-xs text-gray-500">Students</p>
                    </div>
                    <Link to={`/facilitator/attendance?offering=${offering.id}`}>
                      <Button size="sm" variant="outline" leftIcon={<ClipboardCheck className="w-4 h-4" />}>
                        Attendance
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No active courses"
              description="You don't have any courses currently in progress."
            />
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <Link to="/facilitator/attendance">
            <Button variant="outline" size="sm" leftIcon={<ClipboardCheck className="w-4 h-4" />}>
              Mark Attendance
            </Button>
          </Link>
          <Link to="/facilitator/scores">
            <Button variant="outline" size="sm" leftIcon={<Award className="w-4 h-4" />}>
              Enter Scores
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
