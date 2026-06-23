import React from 'react'
import { cn } from '@/utils/cn'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  className?: string
  textClassName?: string
  textLight?: boolean
}

export function Logo({
  size = 'md',
  showText = true,
  className,
  textClassName,
  textLight = false,
}: LogoProps) {
  const containerSizes = {
    sm: 'w-8 h-8 rounded-md text-sm',
    md: 'w-9 h-9 rounded-lg text-lg',
    lg: 'w-16 h-16 rounded-2xl text-3xl',
  }

  const fontSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  }

  const subFontSizes = {
    sm: 'text-[9px] tracking-wide',
    md: 'text-[10px] tracking-wider',
    lg: 'text-xs tracking-widest',
  }

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        className={cn(
          'bg-gradient-to-br from-ced-600 to-ced-800 flex items-center justify-center font-extrabold text-white select-none',
          containerSizes[size]
        )}
      >
        <span>C</span>
      </div>
      {showText && (
        <div className={cn('flex flex-col justify-center', textClassName)}>
          <span
            className={cn(
              'font-bold leading-none tracking-tight',
              textLight ? 'text-white' : 'text-gray-900',
              fontSizes[size]
            )}
          >
            CED
          </span>
          <span
            className={cn(
              'font-semibold uppercase tracking-wider mt-0.5',
              textLight ? 'text-white/60' : 'text-gray-400',
              subFontSizes[size]
            )}
          >
            University of Abuja
          </span>
        </div>
      )}
    </div>
  )
}
