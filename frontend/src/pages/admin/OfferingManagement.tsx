import React, { useState } from 'react'
import { useApiQuery, useApiMutation } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { Search, Plus, GraduationCap, Pencil, Users } from 'lucide-react'
import { formatDate } from '@/utils/format'
import toast from 'react-hot-toast'

export function OfferingManagement() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingOffering, setEditingOffering] = useState<any>(null)
  const [formData, setFormData] = useState({
    courseId: '',
    batchId: '',
    facilitatorId: '',
    schedule: '',
    venue: '',
    startDate: '',
    endDate: '',
    capacity: '',
    status: 'upcoming',
  })

  const { data: offerings, isLoading: offeringsLoading } = useApiQuery(
    ['admin', 'offerings'],
    () => api.getOfferings()
  )

  const { data: courses, isLoading: coursesLoading } = useApiQuery(
    ['admin', 'courses'],
    () => api.getCourses()
  )

  const { data: batches, isLoading: batchesLoading } = useApiQuery(
    ['admin', 'batches'],
    () => api.getBatches()
  )

  const { data: facilitators, isLoading: facilitatorsLoading } = useApiQuery(
    ['admin', 'facilitators'],
    () => api.getFacilitators()
  )

  const createMutation = useApiMutation(
    (data: any) => api.createOffering(data),
    [['admin', 'offerings']]
  )

  const updateMutation = useApiMutation(
    ({ id, data }: { id: string; data: any }) => api.updateOffering(id, data),
    [['admin', 'offerings']]
  )

  const filteredOfferings = offerings?.filter((offering: any) => {
    const matchesSearch = !searchQuery ||
      offering.course?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offering.batch?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offering.facilitator?.name?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const handleOpenModal = (offering?: any) => {
    if (offering) {
      setEditingOffering(offering)
      setFormData({
        courseId: offering.courseId,
        batchId: offering.batchId,
        facilitatorId: offering.facilitatorId || '',
        schedule: offering.schedule,
        venue: offering.venue,
        startDate: offering.startDate?.split('T')[0] || '',
        endDate: offering.endDate?.split('T')[0] || '',
        capacity: offering.capacity?.toString() || '',
        status: offering.status,
      })
    } else {
      setEditingOffering(null)
      setFormData({
        courseId: '',
        batchId: '',
        facilitatorId: '',
        schedule: '',
        venue: '',
        startDate: '',
        endDate: '',
        capacity: '',
        status: 'upcoming',
      })
    }
    setShowModal(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const data = {
      ...formData,
      capacity: formData.capacity ? parseInt(formData.capacity) : null,
    }
    try {
      if (editingOffering) {
        await updateMutation.mutateAsync({ id: editingOffering.id, data })
        toast.success('Offering updated successfully!')
      } else {
        await createMutation.mutateAsync(data)
        toast.success('Offering created successfully!')
      }
      setShowModal(false)
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Operation failed')
    }
  }

  const isLoading = offeringsLoading || coursesLoading || batchesLoading || facilitatorsLoading

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading offerings..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Offering Management"
        description="Create and manage course offerings within batches"
      >
        <Button onClick={() => handleOpenModal()} leftIcon={<Plus className="w-4 h-4" />}>
          Add Offering
        </Button>
      </PageHeader>

      <div className="mb-6">
        <Input
          placeholder="Search offerings..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
          className="max-w-md"
        />
      </div>

      <Card>
        <CardContent className="pt-6">
          {filteredOfferings?.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Batch</TableHead>
                  <TableHead>Facilitator</TableHead>
                  <TableHead>Schedule</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOfferings.map((offering: any) => (
                  <TableRow key={offering.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-ced-50 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-4 h-4 text-ced-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{offering.course?.name}</p>
                          <p className="text-xs text-gray-500">{offering.venue}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{offering.batch?.name}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{offering.facilitator?.name || 'Unassigned'}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{offering.schedule}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {offering.enrolledCount}/{offering.capacity || '∞'}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge status={offering.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenModal(offering)}
                        leftIcon={<Pencil className="w-4 h-4" />}
                      >
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState
              title="No offerings found"
              description="Create course offerings to assign them to batches."
              icon={<GraduationCap className="w-8 h-8 text-gray-400" />}
              action={
                <Button onClick={() => handleOpenModal()} leftIcon={<Plus className="w-4 h-4" />}>
                  Add Offering
                </Button>
              }
            />
          )}
        </CardContent>
      </Card>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingOffering ? 'Edit Offering' : 'Create New Offering'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Course"
              value={formData.courseId}
              onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
              options={[
                { value: '', label: 'Select a course...' },
                ...(courses?.map((c: any) => ({ value: c.id, label: c.name })) || []),
              ]}
              required
            />
            <Select
              label="Batch"
              value={formData.batchId}
              onChange={(e) => setFormData({ ...formData, batchId: e.target.value })}
              options={[
                { value: '', label: 'Select a batch...' },
                ...(batches?.map((b: any) => ({ value: b.id, label: b.name })) || []),
              ]}
              required
            />
          </div>
          <Select
            label="Facilitator"
            value={formData.facilitatorId}
            onChange={(e) => setFormData({ ...formData, facilitatorId: e.target.value })}
            options={[
              { value: '', label: 'Select a facilitator...' },
              ...(facilitators?.map((f: any) => ({ value: f.id, label: f.name })) || []),
            ]}
          />
          <Input
            label="Schedule"
            placeholder="e.g., Saturdays 10am - 2pm"
            value={formData.schedule}
            onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
            required
          />
          <Input
            label="Venue"
            placeholder="e.g., Block C Lab 1"
            value={formData.venue}
            onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              required
            />
            <Input
              label="End Date"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Capacity (optional)"
              type="number"
              placeholder="Leave empty for unlimited"
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
            />
            <Select
              label="Status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              options={[
                { value: 'upcoming', label: 'Upcoming' },
                { value: 'open_for_registration', label: 'Open for Registration' },
                { value: 'in_progress', label: 'In Progress' },
                { value: 'completed', label: 'Completed' },
                { value: 'cancelled', label: 'Cancelled' },
                { value: 'full', label: 'Full' },
              ]}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              isLoading={createMutation.isPending || updateMutation.isPending}
            >
              {editingOffering ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
