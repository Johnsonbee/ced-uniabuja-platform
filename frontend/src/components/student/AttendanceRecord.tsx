import React from 'react'
import { Badge } from '@/components/ui/Badge'
import { CalendarCheck } from 'lucide-react'
import { formatDate } from '@/utils/format'

interface AttendanceRecordProps {
  record: any
}

export function AttendanceRecordItem({ record }: AttendanceRecordProps) {
  const statusColors: Record<string, string> = {
    present: 'bg-emerald-50 text-emerald-600',
    absent: 'bg-rose-50 text-rose-600',
    late: 'bg-amber-50 text-amber-600',
  }

  const statusIconColors: Record<string, string> = {
    present: 'text-emerald-600',
    absent: 'text-rose-600',
    late: 'text-amber-600',
  }

  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${statusColors[record.status] || 'bg-gray-100'}`}>
          <CalendarCheck className={`w-5 h-5 ${statusIconColors[record.status] || 'text-gray-400'}`} />
        </div>
        <div>
          <p className="font-medium text-gray-900">{record.offering?.course?.name}</p>
          <p className="text-xs text-gray-500">
            {formatDate(record.sessionDate)}
          </p>
        </div>
      </div>
      <Badge status={record.status} />
    </div>
  )
}