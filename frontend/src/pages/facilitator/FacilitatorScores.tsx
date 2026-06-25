import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useApiQuery, useApiMutation } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { Award, Users, Save, Send, Download } from 'lucide-react'
import toast from 'react-hot-toast'

interface ScoreInput {
  project: string
  assessment: string
  attendance: string
}

export function FacilitatorScores() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedOffering, setSelectedOffering] = useState(searchParams.get('offering') || '')
  const [scores, setScores] = useState<Record<string, ScoreInput>>({})
  const [publishMode, setPublishMode] = useState(false)

  const { data: offerings, isLoading: offeringsLoading } = useApiQuery(
    ['facilitator', 'offerings'],
    () => api.getFacilitatorOfferings()
  )

  const { data: students, isLoading: studentsLoading } = useApiQuery(
    ['facilitator', 'students', selectedOffering],
    () => api.getOfferingStudents(selectedOffering),
    { enabled: !!selectedOffering }
  )

  const { data: existingScores, isLoading: existingScoresLoading } = useApiQuery<any[]>(
    ['facilitator', 'scores', selectedOffering],
    () => api.request<any[]>('GET', `/facilitator/offerings/${selectedOffering}/scores`),
    { enabled: !!selectedOffering }
  )

  const submitScoresMutation = useApiMutation(
    ({ offeringId, data }: { offeringId: string; data: any[] }) => api.submitScores(offeringId, data),
    [['facilitator', 'scores', selectedOffering]]
  )

  useEffect(() => {
    if (selectedOffering) {
      setSearchParams({ offering: selectedOffering })
    }
  }, [selectedOffering, setSearchParams])

  useEffect(() => {
    if (existingScores) {
      const initialScores: Record<string, ScoreInput> = {}
      existingScores.forEach((s: any) => {
        initialScores[s.studentId] = {
          project: s.project?.toString() || '',
          assessment: s.assessment?.toString() || '',
          attendance: s.attendance?.toString() || '',
        }
      })
      setScores(initialScores)
    }
  }, [existingScores])

  const handleScoreChange = (studentId: string, field: keyof ScoreInput, value: string) => {
    const numValue = value === '' ? '' : Math.min(100, Math.max(0, parseInt(value) || 0)).toString()
    setScores((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], [field]: numValue },
    }))
  }

  const calculateTotal = (score: ScoreInput): number => {
    const p = parseInt(score.project) || 0
    const a = parseInt(score.assessment) || 0
    const att = parseInt(score.attendance) || 0
    return p + a + att
  }

  const handleSubmit = async (publish: boolean) => {
    if (!selectedOffering) return
    setPublishMode(publish)

    const data = Object.entries(scores)
      .filter(([_, score]) => score.project !== '' || score.assessment !== '' || score.attendance !== '')
      .map(([studentId, score]) => {
        const payload: any = {
          studentId,
          published: publish,
        }
        
        // Only attach fields that have been explicitly modified to avoid overwriting existing scores in database with null/0
        if (score.project !== '') payload.project = parseInt(score.project)
        if (score.assessment !== '') payload.assessment = parseInt(score.assessment)
        if (score.attendance !== '') payload.attendance = parseInt(score.attendance)

        return payload
      })

    try {
      await submitScoresMutation.mutateAsync({ offeringId: selectedOffering, data })
      toast.success(publish ? 'Scores published successfully!' : 'Scores saved as draft!')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to save scores')
    }
  }

  const handleDownloadCSV = () => {
    if (!students || students.length === 0) {
      toast.error('No student scores to export')
      return
    }

    const selectedOfferingData = offerings?.find((o: any) => o.id === selectedOffering)
    const courseName = selectedOfferingData?.course?.name || 'Course'
    const batchName = selectedOfferingData?.batch?.name || 'Batch'

    // CSV Headers
    const csvRows = [
      `CED platform Score Export - ${courseName} (${batchName})`,
      `Export Date: ${new Date().toLocaleDateString()}`,
      '',
      'Name,Matric Number,Project,Assessment,Attendance,Total'
    ]

    // CSV Data Rows
    students.forEach((student: any) => {
      const score = scores[student.id] || { project: '', assessment: '', attendance: '' }
      const total = calculateTotal(score)
      
      const escapedName = `"${student.name.replace(/"/g, '""')}"`
      const escapedMatric = `"${student.matricNumber || ''}"`
      
      csvRows.push(`${escapedName},${escapedMatric},${score.project || ''},${score.assessment || ''},${score.attendance || ''},${total}`)
    });

    const csvContent = csvRows.join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    
    link.setAttribute('href', url)
    link.setAttribute('download', `Scores_${courseName.replace(/\s+/g, '_')}_${batchName.replace(/\s+/g, '_')}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const isLoading = offeringsLoading || (selectedOffering && (studentsLoading || existingScoresLoading))

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Score Management"
        description="Enter and manage student scores for your course offerings"
      />

      {/* Offering Selector */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <Select
            label="Select Course Offering"
            value={selectedOffering}
            onChange={(e) => {
              setSelectedOffering(e.target.value)
              setScores({})
            }}
            options={[
              { value: '', label: 'Choose an offering...' },
              ...(offerings?.map((o: any) => ({
                value: o.id,
                label: `${o.course?.name} - ${o.batch?.name}`,
              })) || []),
            ]}
          />
        </CardContent>
      </Card>

      {selectedOffering && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Enter Scores</CardTitle>
                <CardDescription>
                  Enter project, assessment, and attendance scores for each student
                </CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadCSV}
                  leftIcon={<Download className="w-4 h-4" />}
                >
                  Download CSV
                </Button>
                <Badge status="draft">Draft Mode</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {students?.length > 0 ? (
              <>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead className="text-center">Project</TableHead>
                      <TableHead className="text-center">Assessment</TableHead>
                      <TableHead className="text-center">Attendance</TableHead>
                      <TableHead className="text-center">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student: any) => {
                      const score = scores[student.id] || { project: '', assessment: '', attendance: '' }
                      const total = calculateTotal(score)
                      return (
                        <TableRow key={student.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-ced-100 rounded-full flex items-center justify-center">
                                <span className="text-xs font-medium text-ced-700">
                                  {student.name?.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{student.name}</p>
                                <p className="text-xs text-gray-500">{student.matricNumber}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={score.project}
                              onChange={(e) => handleScoreChange(student.id, 'project', e.target.value)}
                              className="w-20 text-center mx-auto"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={score.assessment}
                              onChange={(e) => handleScoreChange(student.id, 'assessment', e.target.value)}
                              className="w-20 text-center mx-auto"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={score.attendance}
                              onChange={(e) => handleScoreChange(student.id, 'attendance', e.target.value)}
                              className="w-20 text-center mx-auto"
                            />
                          </TableCell>
                          <TableCell>
                            <div className="text-center">
                              <span className={`text-lg font-bold ${
                                total >= 70 ? 'text-emerald-600' : total >= 50 ? 'text-amber-600' : 'text-rose-600'
                              }`}>
                                {total}
                              </span>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>

                <div className="flex justify-end gap-3 mt-6">
                  <Button
                    variant="outline"
                    onClick={() => handleSubmit(false)}
                    isLoading={submitScoresMutation.isPending && !publishMode}
                    leftIcon={<Save className="w-4 h-4" />}
                  >
                    Save Draft
                  </Button>
                  <Button
                    onClick={() => handleSubmit(true)}
                    isLoading={submitScoresMutation.isPending && publishMode}
                    leftIcon={<Send className="w-4 h-4" />}
                  >
                    Publish Scores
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
      )}
    </div>
  )
}
