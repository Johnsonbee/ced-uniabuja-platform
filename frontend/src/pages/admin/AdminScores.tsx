import React, { useState } from 'react'
import { useApiQuery } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Select } from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { Award, TrendingUp } from 'lucide-react'

export function AdminScores() {
  const [batchFilter, setBatchFilter] = useState('')
  const [offeringFilter, setOfferingFilter] = useState('')

  const { data: scores, isLoading: scoresLoading } = useApiQuery(
    ['admin', 'scores'],
    () => api.getAdminScores()
  )

  const { data: batches, isLoading: batchesLoading } = useApiQuery(
    ['admin', 'batches'],
    () => api.getBatches()
  )

  const { data: offerings, isLoading: offeringsLoading } = useApiQuery(
    ['admin', 'offerings'],
    () => api.getOfferings()
  )

  const filteredScores = scores?.filter((score: any) => {
    const matchesBatch = !batchFilter || score.offering?.batchId === batchFilter
    const matchesOffering = !offeringFilter || score.offeringId === offeringFilter
    return matchesBatch && matchesOffering
  })

  const publishedScores = filteredScores?.filter((s: any) => s.published) || []
  const avgScore = publishedScores.length
    ? Math.round(publishedScores.reduce((sum: number, s: any) => sum + (s.total || 0), 0) / publishedScores.length)
    : 0

  const isLoading = scoresLoading || batchesLoading || offeringsLoading

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading scores..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Score Reports"
        description="View and monitor student scores across all courses"
      />

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-ced-50 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-ced-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{filteredScores?.length || 0}</p>
                <p className="text-xs text-gray-500">Total Records</p>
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
                <p className="text-xs text-gray-500">Published</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-ced-50 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-ced-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{avgScore || 'N/A'}</p>
                <p className="text-xs text-gray-500">Average Score</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Select
              placeholder="All Batches"
              value={batchFilter}
              onChange={(e) => setBatchFilter(e.target.value)}
              options={[
                { value: '', label: 'All Batches' },
                ...(batches?.map((b: any) => ({ value: b.id, label: b.name })) || []),
              ]}
              className="sm:w-64"
            />
            <Select
              placeholder="All Offerings"
              value={offeringFilter}
              onChange={(e) => setOfferingFilter(e.target.value)}
              options={[
                { value: '', label: 'All Offerings' },
                ...(offerings?.map((o: any) => ({ value: o.id, label: o.course?.name })) || []),
              ]}
              className="sm:w-64"
            />
          </div>
        </CardContent>
      </Card>

      {/* Scores Table */}
      <Card>
        <CardContent className="pt-6">
          {filteredScores?.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Batch</TableHead>
                  <TableHead className="text-center">Project</TableHead>
                  <TableHead className="text-center">Assessment</TableHead>
                  <TableHead className="text-center">Attendance</TableHead>
                  <TableHead className="text-center">Total</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredScores.map((score: any) => (
                  <TableRow key={score.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-ced-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-ced-700">
                            {score.student?.name?.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900">{score.student?.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{score.offering?.course?.name}</TableCell>
                    <TableCell>{score.offering?.batch?.name}</TableCell>
                    <TableCell className="text-center">{score.project || 0}</TableCell>
                    <TableCell className="text-center">{score.assessment || 0}</TableCell>
                    <TableCell className="text-center">{score.attendance || 0}</TableCell>
                    <TableCell className="text-center">
                      <span className={`font-bold ${
                        (score.total || 0) >= 70 ? 'text-emerald-600' : 
                        (score.total || 0) >= 50 ? 'text-amber-600' : 'text-rose-600'
                      }`}>
                        {score.total || 0}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge status={score.published ? 'published' : 'draft'} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState
              title="No scores available"
              description="Scores will appear here once facilitators enter and publish them."
              icon={<Award className="w-8 h-8 text-gray-400" />}
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
