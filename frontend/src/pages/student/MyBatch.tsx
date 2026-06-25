import React from 'react'
import { useApiQuery } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { formatDate } from '@/utils/format'
import { Users, Calendar, Clock, BookOpen } from 'lucide-react'

export function MyBatch() {
  const { data: batch, isLoading: batchLoading } = useApiQuery(
    ['student', 'batch'],
    () => api.getStudentBatch()
  )

  const { data: registrations, isLoading: registrationsLoading } = useApiQuery(
    ['student', 'registrations'],
    () => api.getStudentRegistrations()
  )

  const isLoading = batchLoading || registrationsLoading

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading batch information..." />
  }

  if (!batch) {
    return (
      <div className="animate-fade-in">
        <PageHeader title="My Batch" description="Your current training batch details" />
        <EmptyState
          title="No active batch"
          description="You are not currently assigned to any active training batch."
          icon={<Users className="w-8 h-8 text-gray-400" />}
        />
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <PageHeader title="My Batch" description="Your current training batch details" />

      {/* Batch Info Card */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{batch.name}</CardTitle>
              <CardDescription>Your current training cycle</CardDescription>
            </div>
            <Badge status={batch.status} size="md" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-ced-50 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-ced-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Start Date</p>
                <p className="text-sm font-medium text-gray-900">{formatDate(batch.startDate)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-ced-50 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-ced-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">End Date</p>
                <p className="text-sm font-medium text-gray-900">{formatDate(batch.endDate)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Registration Opens</p>
                <p className="text-sm font-medium text-gray-900">{formatDate(batch.registrationOpens)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Registration Closes</p>
                <p className="text-sm font-medium text-gray-900">{formatDate(batch.registrationCloses)}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* My Enrollments */}
      <Card>
        <CardHeader>
          <CardTitle>My Enrollments</CardTitle>
          <CardDescription>Courses you are registered for in this batch</CardDescription>
        </CardHeader>
        <CardContent>
          {registrations?.length > 0 ? (
            <div className="space-y-3">
              {registrations.map((reg: any) => (
                <div
                  key={reg.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-ced-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-ced-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{reg.offering?.course?.name}</p>
                      <p className="text-xs text-gray-500">
                        {reg.offering?.schedule} • {reg.offering?.venue}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge status={reg.offering?.status || 'upcoming'} />
                    <p className="text-xs text-gray-400 mt-1">
                      Facilitator: {reg.offering?.facilitator?.name || 'TBA'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No enrollments"
              description="You haven't enrolled in any courses for this batch yet."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
