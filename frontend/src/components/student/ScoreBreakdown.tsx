import React from 'react'
import { Badge } from '@/components/ui/Badge'
import { AlertCircle } from 'lucide-react'

interface ScoreBreakdownProps {
  score: any
}

export function ScoreBreakdown({ score }: ScoreBreakdownProps) {
  return (
    <div
      className={`p-5 rounded-xl border ${
        score.published
          ? 'bg-white border-gray-200'
          : 'bg-gray-50 border-gray-100'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-semibold text-gray-900">{score.offering?.course?.name}</h4>
          <p className="text-xs text-gray-500">
            {score.offering?.batch?.name} • {score.offering?.facilitator?.name}
          </p>
        </div>
        <Badge status={score.published ? 'published' : 'draft'} />
      </div>

      {score.published ? (
        <div className="grid grid-cols-4 gap-3">
          <div className="text-center p-3 bg-ced-50 rounded-lg">
            <p className="text-lg font-bold text-ced-700">{score.project || 0}</p>
            <p className="text-xs text-ced-600">Project</p>
          </div>
          <div className="text-center p-3 bg-emerald-50 rounded-lg">
            <p className="text-lg font-bold text-emerald-700">{score.assessment || 0}</p>
            <p className="text-xs text-emerald-600">Assessment</p>
          </div>
          <div className="text-center p-3 bg-amber-50 rounded-lg">
            <p className="text-lg font-bold text-amber-700">{score.attendance || 0}</p>
            <p className="text-xs text-amber-600">Attendance</p>
          </div>
          <div className="text-center p-3 bg-gray-900 rounded-lg">
            <p className="text-lg font-bold text-white">{score.total || 0}</p>
            <p className="text-xs text-gray-300">Total</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-sm text-gray-500 py-2">
          <AlertCircle className="w-4 h-4" />
          <span>Scores not yet published by facilitator</span>
        </div>
      )}
    </div>
  )
}