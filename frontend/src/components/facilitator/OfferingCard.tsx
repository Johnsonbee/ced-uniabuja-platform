import React from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { MapPin, Clock, Users } from 'lucide-react'
import { formatDate } from '@/utils/format'

interface OfferingCardProps {
  offering: any
}

export function OfferingCard({ offering }: OfferingCardProps) {
  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 h-full">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <Badge status={offering.status} />
          <span className="text-xs text-gray-400">{offering.course?.category}</span>
        </div>
        <CardTitle className="text-lg">{offering.course?.name}</CardTitle>
        <CardDescription className="line-clamp-2">{offering.course?.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
            <span>{offering.venue}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-gray-400 shrink-0" />
            <span>{offering.schedule}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="w-4 h-4 text-gray-400 shrink-0" />
            <span>
              {offering.enrolledCount}
              {offering.capacity ? ` / ${offering.capacity}` : ''} students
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
  )
}