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
import { Search, Plus, BookOpen, Pencil, Trash2, CheckCircle, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export function CourseCatalog() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingCourse, setEditingCourse] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    isActive: true,
  })

  const { data: courses, isLoading } = useApiQuery(
    ['admin', 'courses'],
    () => api.getCourses()
  )

  const createMutation = useApiMutation(
    (data: any) => api.createCourse(data),
    [['admin', 'courses']]
  )

  const updateMutation = useApiMutation(
    ({ id, data }: { id: string; data: any }) => api.updateCourse(id, data),
    [['admin', 'courses']]
  )

  const filteredCourses = courses?.filter((course: any) => {
    const matchesSearch = !searchQuery ||
      course.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.category?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const handleOpenModal = (course?: any) => {
    if (course) {
      setEditingCourse(course)
      setFormData({
        name: course.name,
        description: course.description,
        category: course.category,
        isActive: course.isActive,
      })
    } else {
      setEditingCourse(null)
      setFormData({ name: '', description: '', category: '', isActive: true })
    }
    setShowModal(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editingCourse) {
        await updateMutation.mutateAsync({ id: editingCourse.id, data: formData })
        toast.success('Course updated successfully!')
      } else {
        await createMutation.mutateAsync(formData)
        toast.success('Course created successfully!')
      }
      setShowModal(false)
      setFormData({ name: '', description: '', category: '', isActive: true })
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Operation failed')
    }
  }

  const categories = Array.from(new Set(courses?.map((c: any) => c.category).filter(Boolean) || []))

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading course catalog..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Course Catalog"
        description="Manage the 25 vocational skills offered by CED"
      >
        <Button onClick={() => handleOpenModal()} leftIcon={<Plus className="w-4 h-4" />}>
          Add Course
        </Button>
      </PageHeader>

      {/* Search */}
      <div className="mb-6">
        <Input
          placeholder="Search courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
          className="max-w-md"
        />
      </div>

      {/* Courses Table */}
      <Card>
        <CardContent className="pt-6">
          {filteredCourses?.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCourses.map((course: any) => (
                  <TableRow key={course.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-ced-50 rounded-lg flex items-center justify-center">
                          <BookOpen className="w-4 h-4 text-ced-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{course.name}</p>
                          <p className="text-xs text-gray-500 max-w-xs truncate">{course.description}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{course.category}</span>
                    </TableCell>
                    <TableCell>
                      <Badge status={course.isActive ? 'published' : 'draft'}>
                        {course.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenModal(course)}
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
              title="No courses found"
              description={searchQuery ? "No courses match your search." : "The course catalog is empty."}
              icon={<BookOpen className="w-8 h-8 text-gray-400" />}
              action={
                !searchQuery && (
                  <Button onClick={() => handleOpenModal()} leftIcon={<Plus className="w-4 h-4" />}>
                    Add First Course
                  </Button>
                )
              }
            />
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingCourse ? 'Edit Course' : 'Add New Course'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Course Name"
            placeholder="e.g., Web Development"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
            <textarea
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-ced-500 focus:border-transparent transition-all resize-none"
              rows={3}
              placeholder="Describe what students will learn..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>
          <Input
            label="Category"
            placeholder="e.g., Technology, Creative Arts"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            required
          />
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-ced-600 focus:ring-ced-500"
            />
            <label htmlFor="isActive" className="text-sm text-gray-700">Active Course</label>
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
              {editingCourse ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
