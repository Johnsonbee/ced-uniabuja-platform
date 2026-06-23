import React from 'react'
import { useApiQuery } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { StatCard } from '@/components/ui/StatCard'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import {
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  TrendingUp,
  Award,
  BarChart3,
} from 'lucide-react'

export function Analytics() {
  const { data: analytics, isLoading } = useApiQuery(
    ['admin', 'analytics'],
    () => api.getAnalytics()
  )

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading analytics..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Analytics & Reports"
        description="Comprehensive insights into platform performance"
      />

      {/* Key Metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Students"
          value={analytics?.totalStudents || 0}
          icon={Users}
          color="blue"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Facilitators"
          value={analytics?.totalFacilitators || 0}
          icon={GraduationCap}
          color="green"
        />
        <StatCard
          title="Total Offerings"
          value={analytics?.totalOfferings || 0}
          icon={BookOpen}
          color="amber"
        />
        <StatCard
          title="Total Batches"
          value={analytics?.totalBatches || 0}
          icon={Calendar}
          color="purple"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Course Popularity */}
        <Card>
          <CardHeader>
            <CardTitle>Course Popularity</CardTitle>
            <CardDescription>Most enrolled courses by student count</CardDescription>
          </CardHeader>
          <CardContent>
            {analytics?.coursePopularity?.length > 0 ? (
              <div className="space-y-4">
                {analytics.coursePopularity.map((course: any, index: number) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700 font-medium">{course.courseName}</span>
                      <span className="text-gray-500">{course.enrollments} students</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div
                        className="bg-ced-500 h-2.5 rounded-full transition-all"
                        style={{
                          width: `${Math.min(100, (course.enrollments / (analytics.coursePopularity[0]?.enrollments || 1)) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No data available"
                description="Enrollment data will appear here once students register."
              />
            )}
          </CardContent>
        </Card>

        {/* Batch Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Batch Performance</CardTitle>
            <CardDescription>Average scores and attendance by batch</CardDescription>
          </CardHeader>
          <CardContent>
            {analytics?.batchPerformance?.length > 0 ? (
              <div className="space-y-4">
                {analytics.batchPerformance.map((batch: any, index: number) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-gray-900">{batch.batchName}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-500">Avg Score</span>
                          <span className="font-medium text-gray-900">{batch.avgScore}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-ced-500 h-1.5 rounded-full"
                            style={{ width: `${batch.avgScore}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-500">Attendance</span>
                          <span className="font-medium text-gray-900">{batch.attendanceRate}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-emerald-500 h-1.5 rounded-full"
                            style={{ width: `${batch.attendanceRate}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No data available"
                description="Batch performance data will appear once training cycles complete."
              />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Enrollment Trend */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Enrollment Trend</CardTitle>
          <CardDescription>Monthly student enrollment over time</CardDescription>
        </CardHeader>
        <CardContent>
          {analytics?.enrollmentTrend?.length > 0 ? (
            <div className="flex items-end gap-2 h-48">
              {analytics.enrollmentTrend.map((item: any, index: number) => {
                const maxCount = Math.max(...analytics.enrollmentTrend.map((i: any) => i.count))
                const height = maxCount > 0 ? (item.count / maxCount) * 100 : 0
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full bg-ced-500 rounded-t-lg transition-all hover:bg-ced-600"
                      style={{ height: `${height}%`, minHeight: '4px' }}
                    />
                    <span className="text-xs text-gray-500">{item.month}</span>
                  </div>
                )
              })}
            </div>
          ) : (
            <EmptyState
              title="No trend data"
              description="Enrollment trends will appear as students register over time."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
