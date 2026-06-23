import React from 'react'
import { Input } from '@/components/ui/Input'

interface ScoreEntryRowProps {
  student: any
  score: { practical: string; theory: string; test: string }
  onChange: (field: 'practical' | 'theory' | 'test', value: string) => void
}

export function ScoreEntryRow({ student, score, onChange }: ScoreEntryRowProps) {
  const total = (parseInt(score.practical) || 0) + (parseInt(score.theory) || 0) + (parseInt(score.test) || 0)

  return (
    <tr className="bg-white hover:bg-gray-50/50 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-ced-100 rounded-full flex items-center justify-center">
            <span className="text-xs font-medium text-ced-700">
              {student.name?.charAt(0)}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{student.name}</p>
            <p className="text-xs text-gray-500">{student.matricNumber}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <Input
          type="number"
          min="0"
          max="100"
          value={score.practical}
          onChange={(e) => onChange('practical', e.target.value)}
          className="w-20 text-center mx-auto"
        />
      </td>
      <td className="px-6 py-4">
        <Input
          type="number"
          min="0"
          max="100"
          value={score.theory}
          onChange={(e) => onChange('theory', e.target.value)}
          className="w-20 text-center mx-auto"
        />
      </td>
      <td className="px-6 py-4">
        <Input
          type="number"
          min="0"
          max="100"
          value={score.test}
          onChange={(e) => onChange('test', e.target.value)}
          className="w-20 text-center mx-auto"
        />
      </td>
      <td className="px-6 py-4">
        <div className="text-center">
          <span className={`text-lg font-bold ${
            total >= 70 ? 'text-emerald-600' : total >= 50 ? 'text-amber-600' : 'text-rose-600'
          }`}>
            {total}
          </span>
        </div>
      </td>
    </tr>
  )
}