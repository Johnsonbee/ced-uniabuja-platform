import React from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { MapPin, Clock, Users } from 'lucide-react'

interface CourseCardProps {
  offering: any
  isRegistered: boolean
  isFull: boolean
  canRegister: boolean
  onRegister: () => void
}

export function CourseCard({ offering, isRegistered, isFull, canRegister, onRegister }: CourseCardProps) {
  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 h-full">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <Badge status={offering.status} />
          {offering.course?.category && (
            <span className="text-xs text-gray-400">{offering.course.category}</span>
          )}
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
          <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium w-full justify-center py-2 bg-emerald-50 rounded-lg">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Enrolled
          </div>
        ) : isFull ? (
          <div className="flex items-center gap-2 text-orange-600 text-sm font-medium w-full justify-center py-2 bg-orange-50 rounded-lg">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Class Full
          </div>
        ) : (
          <Button
            className="w-full"
            disabled={!canRegister}
            onClick={onRegister}
          >
            {canRegister ? 'Enroll Now' : 'Not Available'}
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}