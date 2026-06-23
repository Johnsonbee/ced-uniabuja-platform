import React from 'react'
import { cn } from '@/utils/cn'
import { EmptyState } from './EmptyState'

interface TableProps {
  children: React.ReactNode
  className?: string
}

export function Table({ children, className }: TableProps) {
  return (
    <div className={cn('overflow-x-auto rounded-xl border border-gray-200', className)}>
      <table className="w-full text-sm text-left">
        {children}
      </table>
    </div>
  )
}

export function TableHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <thead className={cn('bg-gray-50 text-xs uppercase text-gray-500 font-semibold', className)}>
      {children}
    </thead>
  )
}

export function TableBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <tbody className={cn('divide-y divide-gray-100', className)}>{children}</tbody>
}

export function TableRow({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  return (
    <tr
      className={cn(
        'bg-white hover:bg-gray-50/50 transition-colors',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </tr>
  )
}

export function TableHead({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <th className={cn('px-6 py-3.5', className)}>
      {children}
    </th>
  )
}

export function TableCell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <td className={cn('px-6 py-4 text-gray-700', className)}>
      {children}
    </td>
  )
}

export function TableEmpty({ colSpan, title, description, action }: { 
  colSpan: number
  title?: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <tr>
      <td colSpan={colSpan} className="p-0">
        <EmptyState title={title} description={description} action={action} />
      </td>
    </tr>
  )
}
