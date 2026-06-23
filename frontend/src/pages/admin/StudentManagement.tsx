import React, { useState } from 'react'
import { useApiQuery } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { Search, Users, GraduationCap, Mail, Phone } from 'lucide-react'

export function StudentManagement() {
  const [searchQuery, setSearchQuery] = useState('')

  const { data: students, isLoading } = useApiQuery(
    ['admin', 'students'],
    () => api.getStudents()
  )

  const filteredStudents = students?.filter((student: any) => {
    const matchesSearch = !searchQuery ||
      student.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.matricNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading students..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Student Management"
        description="View and manage all registered students"
      />

      <div className="mb-6">
        <Input
          placeholder="Search by name, matric number, or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
          className="max-w-md"
        />
      </div>

      <Card>
        <CardContent className="pt-6">
          {filteredStudents?.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Matric Number</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Enrollments</TableHead>
                  <TableHead>Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student: any) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-ced-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-ced-700">
                            {student.name?.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{student.name}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-mono text-gray-600">{student.matricNumber}</span>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {student.email && (
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <Mail className="w-3 h-3" /> {student.email}
                          </p>
                        )}
                        {student.phone && (
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <Phone className="w-3 h-3" /> {student.phone}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge status="published">{student._count?.registrations || 0} courses</Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-500">
                        {new Date(student.createdAt).toLocaleDateString()}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState
              title="No students found"
              description={searchQuery ? "No students match your search." : "No students have registered yet."}
              icon={<Users className="w-8 h-8 text-gray-400" />}
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
