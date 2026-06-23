import React from 'react'
import { cn } from '@/utils/cn'
import { getStatusColor, getStatusLabel } from '@/utils/format'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: string
  size?: 'sm' | 'md'
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, status, size = 'sm', children, ...props }, ref) => {
    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm',
    }

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full font-medium border',
          sizes[size],
          getStatusColor(status),
          className
        )}
        {...props}
      >
        {children || getStatusLabel(status)}
      </span>
    )
  }
)

Badge.displayName = 'Badge'
