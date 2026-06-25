import { format, parseISO, isValid } from 'date-fns'

export function formatDate(date: string | Date, pattern = 'MMM dd, yyyy') {
  const d = typeof date === 'string' ? parseISO(date) : date
  return isValid(d) ? format(d, pattern) : 'Invalid date'
}

export function formatDateTime(date: string | Date) {
  const d = typeof date === 'string' ? parseISO(date) : date
  return isValid(d) ? format(d, 'MMM dd, yyyy HH:mm') : 'Invalid date'
}

export function formatTime(date: string | Date) {
  const d = typeof date === 'string' ? parseISO(date) : date
  return isValid(d) ? format(d, 'h:mm a') : 'Invalid time'
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    // Batch statuses
    UPCOMING: 'bg-slate-100 text-slate-700 border-slate-200',
    OPEN: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    ACTIVE: 'bg-ced-50 text-ced-700 border-ced-200',
    COMPLETED: 'bg-amber-50 text-amber-700 border-amber-200',
    ARCHIVED: 'bg-gray-100 text-gray-600 border-gray-200',
    // Offering statuses
    open_for_registration: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    in_progress: 'bg-ced-50 text-ced-700 border-ced-200',
    completed: 'bg-amber-50 text-amber-700 border-amber-200',
    cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
    full: 'bg-orange-50 text-orange-700 border-orange-200',
    upcoming: 'bg-slate-100 text-slate-700 border-slate-200',
    // General
    present: 'bg-emerald-50 text-emerald-700',
    absent: 'bg-rose-50 text-rose-700',
    late: 'bg-amber-50 text-amber-700',
    published: 'bg-emerald-50 text-emerald-700',
    draft: 'bg-slate-100 text-slate-600',
  }
  return colors[status] || 'bg-gray-100 text-gray-600'
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    UPCOMING: 'Upcoming',
    OPEN: 'Open for Registration',
    ACTIVE: 'Active',
    COMPLETED: 'Completed',
    ARCHIVED: 'Archived',
    open_for_registration: 'Open for Registration',
    in_progress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
    full: 'Full',
    upcoming: 'Upcoming',
  }
  return labels[status] || status
}

export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

export function validateMatricNumber(matric: string): boolean {
  const regex = /^\d{2}\/\d{3}[A-Za-z]{3}\/\d{3}$/
  return regex.test(matric)
}
