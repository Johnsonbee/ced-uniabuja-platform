import React from 'react'
import { useApiQuery } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { Award, TrendingUp, AlertCircle } from 'lucide-react'

export function StudentScores() {
  const { data: scores, isLoading } = useApiQuery(
    ['student', 'scores'],
    () => api.getStudentScores()
  )

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading scores..." />
  }

  const publishedScores = scores?.filter((s: any) => s.published) || []
  const unpublishedScores = scores?.filter((s: any) => !s.published) || []

  const avgTotal = publishedScores.length
    ? Math.round(publishedScores.reduce((sum: number, s: any) => sum + (s.total || 0), 0) / publishedScores.length)
    : 0

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="My Scores"
        description="View your published scores across all enrolled courses"
      />

      {/* Overall Stats */}
      {publishedScores.length > 0 && (
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-ced-50 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-ced-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{avgTotal}</p>
                  <p className="text-xs text-gray-500">Average Score</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{publishedScores.length}</p>
                  <p className="text-xs text-gray-500">Published Scores</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{unpublishedScores.length}</p>
                  <p className="text-xs text-gray-500">Pending Scores</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Scores List */}
      <Card>
        <CardHeader>
          <CardTitle>Score Details</CardTitle>
          <CardDescription>Breakdown of your performance in each course</CardDescription>
        </CardHeader>
        <CardContent>
          {scores?.length > 0 ? (
            <div className="space-y-4">
              {scores.map((score: any) => (
                <div
                  key={score.id}
                  className={`p-5 rounded-xl border ${
                    score.published
                      ? 'bg-white border-gray-200'
                      : 'bg-gray-50 border-gray-100'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">{score.offering?.course?.name}</h4>
                      <p className="text-xs text-gray-500">
                        {score.offering?.batch?.name} • {score.offering?.facilitator?.name}
                      </p>
                    </div>
                    <Badge status={score.published ? 'published' : 'draft'} />
                  </div>

                  {score.published ? (
                    <div className="grid grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-ced-50 rounded-lg">
                        <p className="text-lg font-bold text-ced-700">{score.project || 0}</p>
                        <p className="text-xs text-ced-600">Project</p>
                      </div>
                      <div className="text-center p-3 bg-emerald-50 rounded-lg">
                        <p className="text-lg font-bold text-emerald-700">{score.assessment || 0}</p>
                        <p className="text-xs text-emerald-600">Assessment</p>
                      </div>
                      <div className="text-center p-3 bg-amber-50 rounded-lg">
                        <p className="text-lg font-bold text-amber-700">{score.attendance || 0}</p>
                        <p className="text-xs text-amber-600">Attendance</p>
                      </div>
                      <div className="text-center p-3 bg-gray-900 rounded-lg">
                        <p className="text-lg font-bold text-white">{score.total || 0}</p>
                        <p className="text-xs text-gray-300">Total</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-sm text-gray-500 py-2">
                      <AlertCircle className="w-4 h-4" />
                      <span>Scores not yet published by facilitator</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No scores available"
              description="Your scores will appear here once they are entered and published by your facilitators."
              icon={<Award className="w-8 h-8 text-gray-400" />}
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
