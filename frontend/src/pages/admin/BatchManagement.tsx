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
import { Search, Plus, Calendar, Pencil, Archive } from 'lucide-react'
import { formatDate } from '@/utils/format'
import toast from 'react-hot-toast'

export function BatchManagement() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingBatch, setEditingBatch] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    registrationOpens: '',
    registrationCloses: '',
    status: 'UPCOMING',
  })

  const { data: batches, isLoading } = useApiQuery(
    ['admin', 'batches'],
    () => api.getBatches()
  )

  const createMutation = useApiMutation(
    (data: any) => api.createBatch(data),
    [['admin', 'batches']]
  )

  const updateMutation = useApiMutation(
    ({ id, data }: { id: string; data: any }) => api.updateBatch(id, data),
    [['admin', 'batches']]
  )

  const filteredBatches = batches?.filter((batch: any) => {
    const matchesSearch = !searchQuery ||
      batch.name?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const handleOpenModal = (batch?: any) => {
    if (batch) {
      setEditingBatch(batch)
      setFormData({
        name: batch.name,
        startDate: batch.startDate?.split('T')[0] || '',
        endDate: batch.endDate?.split('T')[0] || '',
        registrationOpens: batch.registrationOpens?.split('T')[0] || '',
        registrationCloses: batch.registrationCloses?.split('T')[0] || '',
        status: batch.status,
      })
    } else {
      setEditingBatch(null)
      setFormData({
        name: '',
        startDate: '',
        endDate: '',
        registrationOpens: '',
        registrationCloses: '',
        status: 'UPCOMING',
      })
    }
    setShowModal(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editingBatch) {
        await updateMutation.mutateAsync({ id: editingBatch.id, data: formData })
        toast.success('Batch updated successfully!')
      } else {
        await createMutation.mutateAsync(formData)
        toast.success('Batch created successfully!')
      }
      setShowModal(false)
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Operation failed')
    }
  }

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading batches..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Batch Management"
        description="Create and manage training cycles"
      >
        <Button onClick={() => handleOpenModal()} leftIcon={<Plus className="w-4 h-4" />}>
          Create Batch
        </Button>
      </PageHeader>

      <div className="mb-6">
        <Input
          placeholder="Search batches..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
          className="max-w-md"
        />
      </div>

      <Card>
        <CardContent className="pt-6">
          {filteredBatches?.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch Name</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Registration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBatches.map((batch: any) => (
                  <TableRow key={batch.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-ced-50 rounded-lg flex items-center justify-center">
                          <Calendar className="w-4 h-4 text-ced-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{batch.name}</p>
                          <p className="text-xs text-gray-500">Created {formatDate(batch.createdAt)}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-gray-600">
                        {formatDate(batch.startDate)} - {formatDate(batch.endDate)}
                      </p>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-gray-600">
                        {formatDate(batch.registrationOpens)} - {formatDate(batch.registrationCloses)}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge status={batch.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenModal(batch)}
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
              title="No batches found"
              description="Create your first training batch to get started."
              icon={<Calendar className="w-8 h-8 text-gray-400" />}
              action={
                <Button onClick={() => handleOpenModal()} leftIcon={<Plus className="w-4 h-4" />}>
                  Create Batch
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
        title={editingBatch ? 'Edit Batch' : 'Create New Batch'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Batch Name"
            placeholder="e.g., CED Cohort 2026"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
              label="Registration Opens"
              type="date"
              value={formData.registrationOpens}
              onChange={(e) => setFormData({ ...formData, registrationOpens: e.target.value })}
              required
            />
            <Input
              label="Registration Closes"
              type="date"
              value={formData.registrationCloses}
              onChange={(e) => setFormData({ ...formData, registrationCloses: e.target.value })}
              required
            />
          </div>
          <Select
            label="Status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={[
              { value: 'UPCOMING', label: 'Upcoming' },
              { value: 'OPEN', label: 'Open for Registration' },
              { value: 'ACTIVE', label: 'Active' },
              { value: 'COMPLETED', label: 'Completed' },
              { value: 'ARCHIVED', label: 'Archived' },
            ]}
          />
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
              {editingBatch ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
