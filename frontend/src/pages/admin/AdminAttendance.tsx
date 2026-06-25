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
import { ClipboardCheck, Calendar, Users } from 'lucide-react'
import { formatDate } from '@/utils/format'

export function AdminAttendance() {
  const [batchFilter, setBatchFilter] = useState('')
  const [offeringFilter, setOfferingFilter] = useState('')

  const { data: attendance, isLoading: attendanceLoading } = useApiQuery(
    ['admin', 'attendance'],
    () => api.getAdminAttendance()
  )

  const { data: batches, isLoading: batchesLoading } = useApiQuery(
    ['admin', 'batches'],
    () => api.getBatches()
  )

  const { data: offerings, isLoading: offeringsLoading } = useApiQuery(
    ['admin', 'offerings'],
    () => api.getOfferings()
  )

  const filteredAttendance = attendance?.filter((record: any) => {
    const matchesBatch = !batchFilter || record.offering?.batchId === batchFilter
    const matchesOffering = !offeringFilter || record.offeringId === offeringFilter
    return matchesBatch && matchesOffering
  })

  const attendanceStats = {
    present: filteredAttendance?.filter((a: any) => a.status === 'present').length || 0,
    absent: filteredAttendance?.filter((a: any) => a.status === 'absent').length || 0,
    late: filteredAttendance?.filter((a: any) => a.status === 'late').length || 0,
    total: filteredAttendance?.length || 0,
  }

  const isLoading = attendanceLoading || batchesLoading || offeringsLoading

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading attendance records..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Attendance Reports"
        description="View and monitor attendance across all courses"
      />

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-ced-50 rounded-lg flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5 text-ced-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{attendanceStats.total}</p>
                <p className="text-xs text-gray-500">Total Records</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{attendanceStats.present}</p>
                <p className="text-xs text-gray-500">Present</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{attendanceStats.absent}</p>
                <p className="text-xs text-gray-500">Absent</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{attendanceStats.late}</p>
                <p className="text-xs text-gray-500">Late</p>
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

      {/* Attendance Table */}
      <Card>
        <CardContent className="pt-6">
          {filteredAttendance?.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Batch</TableHead>
                  <TableHead>Session Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Marked By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAttendance.map((record: any) => (
                  <TableRow key={record.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-ced-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-ced-700">
                            {record.student?.name?.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900">{record.student?.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{record.offering?.course?.name}</TableCell>
                    <TableCell>{record.offering?.batch?.name}</TableCell>
                    <TableCell>{formatDate(record.sessionDate)}</TableCell>
                    <TableCell>
                      <Badge status={record.status} />
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{record.markedBy}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState
              title="No attendance records"
              description="Attendance records will appear here once sessions are marked."
              icon={<ClipboardCheck className="w-8 h-8 text-gray-400" />}
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
