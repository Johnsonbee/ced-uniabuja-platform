import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useApiQuery, useApiMutation } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { Alert } from '@/components/ui/Alert'
import { PageHeader } from '@/components/layout/PageHeader'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { formatDate } from '@/utils/format'
import { ClipboardCheck, Users, Hash, CheckCircle, XCircle, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

export function FacilitatorAttendance() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedOffering, setSelectedOffering] = useState(searchParams.get('offering') || '')
  const [attendanceData, setAttendanceData] = useState<Record<string, string>>({})
  const [sessionDate, setSessionDate] = useState(new Date().toISOString().split('T')[0])
  const [attendanceCode, setAttendanceCode] = useState('')

  const { data: offerings, isLoading: offeringsLoading } = useApiQuery(
    ['facilitator', 'offerings'],
    () => api.getFacilitatorOfferings()
  )

  const { data: students, isLoading: studentsLoading } = useApiQuery(
    ['facilitator', 'students', selectedOffering],
    () => api.getOfferingStudents(selectedOffering),
    { enabled: !!selectedOffering }
  )

  const openAttendanceMutation = useApiMutation(
    (offeringId: string) => api.openAttendance(offeringId),
    [['facilitator', 'offerings']]
  )

  const submitAttendanceMutation = useApiMutation(
    ({ offeringId, data }: { offeringId: string; data: any[] }) => api.submitAttendance(offeringId, data),
    [['facilitator', 'students', selectedOffering]]
  )

  useEffect(() => {
    if (selectedOffering) {
      setSearchParams({ offering: selectedOffering })
    }
  }, [selectedOffering, setSearchParams])

  const handleOpenAttendance = async () => {
    if (!selectedOffering) return
    try {
      const result = await openAttendanceMutation.mutateAsync(selectedOffering)
      setAttendanceCode(result.code || 'ABC123')
      toast.success('Attendance session opened!')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to open attendance')
    }
  }

  const handleStatusChange = (studentId: string, status: string) => {
    setAttendanceData((prev) => ({ ...prev, [studentId]: status }))
  }

  const handleSubmitAttendance = async () => {
    if (!selectedOffering) return
    const data = Object.entries(attendanceData).map(([studentId, status]) => ({
      studentId,
      status,
      sessionDate,
    }))

    try {
      await submitAttendanceMutation.mutateAsync({ offeringId: selectedOffering, data })
      toast.success('Attendance submitted successfully!')
      setAttendanceData({})
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to submit attendance')
    }
  }

  const isLoading = offeringsLoading || (selectedOffering && studentsLoading)

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading..." />
  }

  const selectedOfferingData = offerings?.find((o: any) => o.id === selectedOffering)

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Attendance Management"
        description="Mark attendance for your assigned course offerings"
      />

      {/* Offering Selector */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
              <Select
                label="Select Course Offering"
                value={selectedOffering}
                onChange={(e) => {
                  setSelectedOffering(e.target.value)
                  setAttendanceCode('')
                  setAttendanceData({})
                }}
                options={[
                  { value: '', label: 'Choose an offering...' },
                  ...(offerings?.map((o: any) => ({
                    value: o.id,
                    label: `${o.course?.name} - ${o.batch?.name}`,
                  })) || []),
                ]}
              />
            </div>
            {selectedOffering && (
              <Button
                onClick={handleOpenAttendance}
                isLoading={openAttendanceMutation.isPending}
                leftIcon={<Hash className="w-4 h-4" />}
              >
                Generate Code
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {selectedOffering && (
        <>
          {/* Attendance Code Display */}
          {attendanceCode && (
            <Alert variant="success" className="mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Attendance Code Generated</p>
                  <p className="text-sm">Share this code with students to mark their attendance.</p>
                </div>
                <div className="bg-white px-4 py-2 rounded-lg border-2 border-dashed border-emerald-300">
                  <span className="text-2xl font-bold font-mono tracking-widest text-emerald-700">
                    {attendanceCode}
                  </span>
                </div>
              </div>
            </Alert>
          )}

          {/* Attendance Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{selectedOfferingData?.course?.name}</CardTitle>
                  <CardDescription>
                    {selectedOfferingData?.batch?.name} • {students?.length || 0} students
                  </CardDescription>
                </div>
                <input
                  type="date"
                  value={sessionDate}
                  onChange={(e) => setSessionDate(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ced-500"
                />
              </div>
            </CardHeader>
            <CardContent>
              {students?.length > 0 ? (
                <>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Matric Number</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student: any) => (
                        <TableRow key={student.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-ced-100 rounded-full flex items-center justify-center">
                                <span className="text-xs font-medium text-ced-700">
                                  {student.name?.charAt(0)}
                                </span>
                              </div>
                              <span className="font-medium text-gray-900">{student.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>{student.matricNumber}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              {(['present', 'absent', 'late'] as const).map((status) => (
                                <button
                                  key={status}
                                  onClick={() => handleStatusChange(student.id, status)}
                                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                                    attendanceData[student.id] === status
                                      ? status === 'present'
                                        ? 'bg-emerald-100 text-emerald-700 ring-2 ring-emerald-500'
                                        : status === 'absent'
                                        ? 'bg-rose-100 text-rose-700 ring-2 ring-rose-500'
                                        : 'bg-amber-100 text-amber-700 ring-2 ring-amber-500'
                                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                  }`}
                                >
                                  {status.charAt(0).toUpperCase() + status.slice(1)}
                                </button>
                              ))}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  <div className="mt-4 flex justify-end">
                    <Button
                      onClick={handleSubmitAttendance}
                      isLoading={submitAttendanceMutation.isPending}
                      leftIcon={<ClipboardCheck className="w-4 h-4" />}
                    >
                      Submit Attendance
                    </Button>
                  </div>
                </>
              ) : (
                <EmptyState
                  title="No students enrolled"
                  description="There are no students registered for this offering yet."
                  icon={<Users className="w-8 h-8 text-gray-400" />}
                />
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
