import React, { useState } from 'react'
import { useApiQuery, useApiMutation } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { Modal } from '@/components/ui/Modal'
import { Alert } from '@/components/ui/Alert'
import { PageHeader } from '@/components/layout/PageHeader'
import { Search, BookOpen, MapPin, Clock, Users, CheckCircle, AlertTriangle } from 'lucide-react'
import toast from 'react-hot-toast'

export function BrowseCourses() {
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [selectedOffering, setSelectedOffering] = useState<any>(null)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [successCourseName, setSuccessCourseName] = useState('')

  const { data: offerings, isLoading: offeringsLoading } = useApiQuery(
    ['student', 'offerings'],
    () => api.getStudentCourses()
  )

  const { data: registrations, isLoading: registrationsLoading } = useApiQuery(
    ['student', 'registrations'],
    () => api.getStudentRegistrations()
  )

  const isLoading = offeringsLoading || registrationsLoading

  const registerMutation = useApiMutation(
    (offeringId: string) => api.registerForOffering(offeringId),
    [['student', 'registrations'], ['student', 'offerings']]
  )

  const registeredOfferingIds = new Set(registrations?.map((r: any) => r.offeringId) || [])

  const categories = Array.from(
    new Set<string>(offerings?.map((o: any) => o.course?.category).filter(Boolean) || [])
  )

  const filteredOfferings = offerings?.filter((offering: any) => {
    const matchesSearch = !searchQuery ||
      offering.course?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offering.course?.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !categoryFilter || offering.course?.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleRegister = async () => {
    if (!selectedOffering) return
    try {
      await registerMutation.mutateAsync(selectedOffering.id)
      setSuccessCourseName(selectedOffering.course?.name || 'the course')
      setShowConfirmModal(false)
      setSelectedOffering(null)
      setShowSuccessModal(true)
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Registration failed')
    }
  }

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading courses..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Browse Courses"
        description="Explore available training programs and enroll in courses that interest you"
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1">
          <Input
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>
        <Select
          placeholder="All Categories"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          options={[
            { value: '', label: 'All Categories' },
            ...categories.map((c: string) => ({ value: c, label: c })),
          ]}
          className="sm:w-48"
        />
      </div>

      {/* Course Grid */}
      {filteredOfferings?.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOfferings.map((offering: any) => {
            const isRegistered = registeredOfferingIds.has(offering.id)
            const isFull = offering.capacity && offering.enrolledCount >= offering.capacity
            const canRegister = offering.status === 'open_for_registration' && !isRegistered && !isFull

            return (
              <Card key={offering.id} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge status={offering.status} />
                    {offering.course?.category && (
                      <span className="text-xs text-gray-400">{offering.course.category}</span>
                    )}
                  </div>
                  <CardTitle>{offering.course?.name}</CardTitle>
                  <CardDescription>{offering.course?.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{offering.venue}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{offering.schedule}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span>
                        {offering.enrolledCount}
                        {offering.capacity ? ` / ${offering.capacity}` : ''} enrolled
                      </span>
                    </div>
                  </div>
                  {offering.facilitator && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-500">
                        Facilitator: <span className="font-medium text-gray-700">{offering.facilitator.name}</span>
                      </p>
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  {isRegistered ? (
                    <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                      <CheckCircle className="w-4 h-4" />
                      Already Enrolled
                    </div>
                  ) : isFull ? (
                    <div className="flex items-center gap-2 text-orange-600 text-sm font-medium">
                      <AlertTriangle className="w-4 h-4" />
                      Class Full
                    </div>
                  ) : (
                    <Button
                      className="w-full"
                      disabled={!canRegister}
                      onClick={() => {
                        setSelectedOffering(offering)
                        setShowConfirmModal(true)
                      }}
                    >
                      {canRegister ? 'Enroll Now' : 'Not Available'}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            )
          })}
        </div>
      ) : (
        <EmptyState
          title="No courses available"
          description="There are no active course offerings at the moment. Check back later!"
          icon={<BookOpen className="w-8 h-8 text-gray-400" />}
        />
      )}

      {/* Confirmation Modal */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => { setShowConfirmModal(false); setSelectedOffering(null) }}
        title="Confirm Enrollment"
        size="sm"
      >
        <div className="space-y-4">
          <Alert variant="info">
            You are about to enroll in <strong>{selectedOffering?.course?.name}</strong>.
            Please confirm to proceed.
          </Alert>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
            <p><span className="text-gray-500">Schedule:</span> {selectedOffering?.schedule}</p>
            <p><span className="text-gray-500">Venue:</span> {selectedOffering?.venue}</p>
            <p><span className="text-gray-500">Batch:</span> {selectedOffering?.batch?.name}</p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => { setShowConfirmModal(false); setSelectedOffering(null) }}
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              isLoading={registerMutation.isPending}
              onClick={handleRegister}
            >
              Confirm Enrollment
            </Button>
          </div>
        </div>
      </Modal>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Enrollment Successful"
        size="sm"
      >
        <div className="space-y-4 text-center py-4">
          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Enrolled Successfully!</h3>
          <p className="text-sm text-gray-500">
            You have successfully enrolled in <strong>{successCourseName}</strong>.
          </p>
          <div className="pt-2">
            <Button
              className="w-full font-medium"
              onClick={() => setShowSuccessModal(false)}
            >
              Browse Available Courses
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
