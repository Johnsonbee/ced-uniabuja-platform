import React, { useState } from 'react'
import { useApiQuery, useApiMutation } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Modal } from '@/components/ui/Modal'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { Search, Plus, User, GraduationCap, Mail, Phone } from 'lucide-react'
import toast from 'react-hot-toast'

export function FacilitatorManagement() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    password: '',
  })

  const { data: facilitators, isLoading: facilitatorsLoading } = useApiQuery(
    ['admin', 'facilitators'],
    () => api.getFacilitators()
  )

  const { data: courses, isLoading: coursesLoading } = useApiQuery(
    ['admin', 'courses'],
    () => api.getCourses()
  )

  const createMutation = useApiMutation(
    (data: any) => api.createFacilitator(data),
    [['admin', 'facilitators']]
  )

  const filteredFacilitators = facilitators?.filter((fac: any) => {
    const matchesSearch = !searchQuery ||
      fac.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.specialization?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createMutation.mutateAsync({
        ...formData,
        role: 'FACILITATOR',
      })
      toast.success('Facilitator created successfully!')
      setShowModal(false)
      setFormData({ name: '', email: '', phone: '', specialization: '', password: '' })
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create facilitator')
    }
  }

  const isLoading = facilitatorsLoading || coursesLoading

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading facilitators..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Facilitator Management"
        description="Manage course facilitators and their specializations"
      >
        <Button onClick={() => setShowModal(true)} leftIcon={<Plus className="w-4 h-4" />}>
          Add Facilitator
        </Button>
      </PageHeader>

      <div className="mb-6">
        <Input
          placeholder="Search facilitators..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
          className="max-w-md"
        />
      </div>

      <Card>
        <CardContent className="pt-6">
          {filteredFacilitators?.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Facilitator</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Specialization</TableHead>
                  <TableHead>Offerings</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFacilitators.map((fac: any) => (
                  <TableRow key={fac.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-emerald-50 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{fac.name}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{fac.email}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{fac.phone || 'N/A'}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{fac.specialization || 'N/A'}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{fac._count?.offerings || 0}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState
              title="No facilitators found"
              description="Add facilitators to assign them to course offerings."
              icon={<GraduationCap className="w-8 h-8 text-gray-400" />}
              action={
                <Button onClick={() => setShowModal(true)} leftIcon={<Plus className="w-4 h-4" />}>
                  Add Facilitator
                </Button>
              }
            />
          )}
        </CardContent>
      </Card>

      {/* Add Facilitator Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Facilitator"
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <Input
            label="Email"
            type="email"
            placeholder="john@ced.uniabuja.edu.ng"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <Input
            label="Phone"
            type="tel"
            placeholder="+234 800 000 0000"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          <Select
            label="Specialization"
            value={formData.specialization}
            onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
            options={[
              { value: '', label: 'Select specialization...' },
              ...(courses?.map((c: any) => ({ value: c.name, label: c.name })) || []),
            ]}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="Min. 8 characters"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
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
              isLoading={createMutation.isPending}
            >
              Create Facilitator
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
