import React from 'react'

interface EnrollmentChartProps {
  data: { month: string; count: number }[]
}

export function EnrollmentChart({ data }: EnrollmentChartProps) {
  if (!data?.length) {
    return (
      <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
        No enrollment data available
      </div>
    )
  }

  const maxCount = Math.max(...data.map((d) => d.count))

  return (
    <div className="flex items-end gap-3 h-48 px-2">
      {data.map((item, index) => {
        const height = maxCount > 0 ? (item.count / maxCount) * 100 : 0
        return (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div className="relative w-full flex items-end justify-center" style={{ height: '160px' }}>
              <div
                className="w-full max-w-[40px] bg-ced-500 rounded-t-lg transition-all duration-500 hover:bg-ced-600"
                style={{ height: `${Math.max(height, 4)}%` }}
              />
              <div className="absolute -top-6 opacity-0 hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded">
                {item.count}
              </div>
            </div>
            <span className="text-xs text-gray-500 truncate w-full text-center">{item.month}</span>
          </div>
        )
      })}
    </div>
  )
}