import React, { useState } from 'react'
import { useApiQuery, useApiMutation } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { formatDate } from '@/utils/format'
import { CalendarCheck, Hash, CheckCircle, XCircle, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

export function StudentAttendance() {
  const [attendanceCode, setAttendanceCode] = useState('')

  const { data: attendance, isLoading } = useApiQuery(
    ['student', 'attendance'],
    () => api.getStudentAttendance()
  )

  const markAttendanceMutation = useApiMutation(
    (code: string) => api.markAttendance(code),
    [['student', 'attendance']]
  )

  const handleMarkAttendance = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!attendanceCode.trim()) return

    try {
      await markAttendanceMutation.mutateAsync(attendanceCode)
      toast.success('Attendance marked successfully!')
      setAttendanceCode('')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to mark attendance')
    }
  }

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading attendance records..." />
  }

  const attendanceStats = {
    present: attendance?.filter((a: any) => a.status === 'present').length || 0,
    absent: attendance?.filter((a: any) => a.status === 'absent').length || 0,
    late: attendance?.filter((a: any) => a.status === 'late').length || 0,
    total: attendance?.length || 0,
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Attendance"
        description="View your attendance history and mark attendance for active sessions"
      />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Mark Attendance */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Mark Attendance</CardTitle>
              <CardDescription>Enter the session code provided by your facilitator</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleMarkAttendance} className="space-y-4">
                <Input
                  label="Attendance Code"
                  placeholder="Enter code..."
                  value={attendanceCode}
                  onChange={(e) => setAttendanceCode(e.target.value)}
                  leftIcon={<Hash className="w-4 h-4" />}
                  required
                />
                <Button
                  type="submit"
                  className="w-full"
                  isLoading={markAttendanceMutation.isPending}
                  leftIcon={<CheckCircle className="w-4 h-4" />}
                >
                  Mark Attendance
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span className="text-sm text-emerald-700">Present</span>
                  </div>
                  <span className="font-bold text-emerald-700">{attendanceStats.present}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-rose-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    <span className="text-sm text-rose-700">Absent</span>
                  </div>
                  <span className="font-bold text-rose-700">{attendanceStats.absent}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-600" />
                    <span className="text-sm text-amber-700">Late</span>
                  </div>
                  <span className="font-bold text-amber-700">{attendanceStats.late}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border-t border-gray-200">
                  <span className="text-sm font-medium text-gray-700">Total Sessions</span>
                  <span className="font-bold text-gray-900">{attendanceStats.total}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Attendance History */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Attendance History</CardTitle>
              <CardDescription>Your attendance records across all enrolled courses</CardDescription>
            </CardHeader>
            <CardContent>
              {attendance?.length > 0 ? (
                <div className="space-y-2">
                  {attendance.map((record: any) => (
                    <div
                      key={record.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          record.status === 'present'
                            ? 'bg-emerald-50'
                            : record.status === 'absent'
                            ? 'bg-rose-50'
                            : 'bg-amber-50'
                        }`}>
                          <CalendarCheck className={`w-5 h-5 ${
                            record.status === 'present'
                              ? 'text-emerald-600'
                              : record.status === 'absent'
                              ? 'text-rose-600'
                              : 'text-amber-600'
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{record.offering?.course?.name}</p>
                          <p className="text-xs text-gray-500">
                            {formatDate(record.sessionDate)}
                          </p>
                        </div>
                      </div>
                      <Badge status={record.status} />
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No attendance records"
                  description="Your attendance history will appear here once sessions begin."
                  icon={<CalendarCheck className="w-8 h-8 text-gray-400" />}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
