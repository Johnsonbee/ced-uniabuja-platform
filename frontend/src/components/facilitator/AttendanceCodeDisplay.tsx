import React from 'react'
import { Alert } from '@/components/ui/Alert'

interface AttendanceCodeDisplayProps {
  code: string
}

export function AttendanceCodeDisplay({ code }: AttendanceCodeDisplayProps) {
  return (
    <Alert variant="success" className="mb-6">
      <div className="flex items-center justify-between w-full">
        <div>
          <p className="font-semibold">Attendance Code Generated</p>
          <p className="text-sm">Share this code with students to mark their attendance.</p>
        </div>
        <div className="bg-white px-5 py-3 rounded-lg border-2 border-dashed border-emerald-300">
          <span className="text-3xl font-bold font-mono tracking-widest text-emerald-700">
            {code}
          </span>
        </div>
      </div>
    </Alert>
  )
}