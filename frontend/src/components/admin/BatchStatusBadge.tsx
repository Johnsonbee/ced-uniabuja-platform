import React from 'react'
import { cn } from '@/utils/cn'

interface BatchStatusBadgeProps {
  status: string
  className?: string
}

export function BatchStatusBadge({ status, className }: BatchStatusBadgeProps) {
  const colors: Record<string, string> = {
    UPCOMING: 'bg-slate-100 text-slate-700 border-slate-200',
    OPEN: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    ACTIVE: 'bg-ced-50 text-ced-700 border-ced-200',
    COMPLETED: 'bg-amber-50 text-amber-700 border-amber-200',
    ARCHIVED: 'bg-gray-100 text-gray-600 border-gray-200',
  }

  const labels: Record<string, string> = {
    UPCOMING: 'Upcoming',
    OPEN: 'Open for Registration',
    ACTIVE: 'Active',
    COMPLETED: 'Completed',
    ARCHIVED: 'Archived',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        colors[status] || 'bg-gray-100 text-gray-600',
        className
      )}
    >
      {labels[status] || status}
    </span>
  )
}