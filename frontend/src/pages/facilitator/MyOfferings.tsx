import React from 'react'
import { Link } from 'react-router-dom'
import { useApiQuery } from '@/hooks/useApi'
import api from '@/services/api'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/layout/PageHeader'
import { formatDate } from '@/utils/format'
import { GraduationCap, Users, MapPin, Clock, ArrowRight } from 'lucide-react'

export function MyOfferings() {
  const { data: offerings, isLoading } = useApiQuery(
    ['facilitator', 'offerings'],
    () => api.getFacilitatorOfferings()
  )

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading your offerings..." />
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="My Offerings"
        description="All courses assigned to you as a facilitator"
      />

      {offerings?.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offerings.map((offering: any) => (
            <Card key={offering.id} className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge status={offering.status} />
                  <span className="text-xs text-gray-400">{offering.course?.category}</span>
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
                      {offering.capacity ? ` / ${offering.capacity}` : ''} students enrolled
                    </span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500">
                    Batch: <span className="font-medium text-gray-700">{offering.batch?.name}</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDate(offering.startDate)} - {formatDate(offering.endDate)}
                  </p>
                </div>
              </CardContent>
              <CardFooter>
                <div className="flex gap-2 w-full">
                  <Link to={`/facilitator/attendance?offering=${offering.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      Attendance
                    </Button>
                  </Link>
                  <Link to={`/facilitator/scores?offering=${offering.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      Scores
                    </Button>
                  </Link>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No offerings assigned"
          description="You don't have any course offerings assigned to you yet."
          icon={<GraduationCap className="w-8 h-8 text-gray-400" />}
        />
      )}
    </div>
  )
}
