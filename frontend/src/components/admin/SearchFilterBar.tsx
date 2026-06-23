import React from 'react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Search } from 'lucide-react'

interface FilterOption {
  value: string
  label: string
}

interface SearchFilterBarProps {
  searchValue: string
  onSearchChange: (value: string) => void
  searchPlaceholder?: string
  filters?: {
    value: string
    onChange: (value: string) => void
    options: FilterOption[]
    placeholder?: string
    label?: string
  }[]
  className?: string
}

export function SearchFilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  filters = [],
  className,
}: SearchFilterBarProps) {
  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      <div className="flex-1">
        <Input
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
        />
      </div>
      {filters.map((filter, index) => (
        <Select
          key={index}
          label={filter.label}
          value={filter.value}
          onChange={(e) => filter.onChange(e.target.value)}
          options={filter.options}
          className="sm:w-48"
        />
      ))}
    </div>
  )
}