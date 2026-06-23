import { Link } from 'react-router-dom'
import { BookOpen, Calendar, GraduationCap, Layers, BarChart3, Users } from 'lucide-react'
import { useApiQuery } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { StatCard } from '@/components/ui/StatCard'
import { Button } from '@/components/ui/Button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { PageHeader } from '@/components/layout/PageHeader'

export function AdminDashboard() {
  const { data: dashboard, isLoading } = useApiQuery(
    ['admin', 'dashboard'],
    () => api.getAdminDashboard()
  )

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading dashboard..." />
  }

  const actions = [
    {
      title: 'Course Catalog',
      description: 'Manage CED vocational skills and course descriptions.',
      href: '/admin/courses',
      icon: BookOpen,
    },
    {
      title: 'Batches',
      description: 'Create intakes, update registration windows, and archive cycles.',
      href: '/admin/batches',
      icon: Calendar,
    },
    {
      title: 'Offerings',
      description: 'Attach courses to batches, assign facilitators, and set capacity.',
      href: '/admin/offerings',
      icon: Layers,
    },
    {
      title: 'Analytics',
      description: 'Review enrollment, attendance, score, and completion trends.',
      href: '/admin/analytics',
      icon: BarChart3,
    },
  ]

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Admin Dashboard"
        description="Manage courses, batches, offerings, facilitators, students, and reports"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Students"
          value={dashboard?.totalStudents || 0}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Facilitators"
          value={dashboard?.totalFacilitators || 0}
          icon={GraduationCap}
          color="green"
        />
        <StatCard
          title="Offerings"
          value={dashboard?.totalOfferings || 0}
          icon={Layers}
          color="amber"
        />
        <StatCard
          title="Batches"
          value={dashboard?.totalBatches || 0}
          icon={Calendar}
          color="purple"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {actions.map((action) => {
          const Icon = action.icon

          return (
            <Card key={action.href} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-ced-50 text-ced-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle>{action.title}</CardTitle>
                    <CardDescription>{action.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Link to={action.href}>
                  <Button variant="outline">Open</Button>
                </Link>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
