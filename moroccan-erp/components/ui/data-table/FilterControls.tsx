'use client'

import React from 'react'
import { FilterConfig } from '@/types/table'
import { X } from 'lucide-react'

interface FilterControlsProps {
  filters: FilterConfig[]
  values: Record<string, any>
  onChange: (key: string, value: any) => void
  onClear: () => void
}

/**
 * FilterControls - Collection of filter inputs for table data
 * 
 * Requirements:
 * - 3.4: Provide dropdown filters for categorical fields
 * - 3.5: Provide filter controls for various field types
 */
export function FilterControls(props: FilterControlsProps) {
  const { filters, values, onChange, onClear } = props

  // Count active filters
  const activeFilterCount = Object.entries(values).filter(
    ([key, value]) => value !== undefined && value !== null && value !== ''
  ).length

  if (filters.length === 0) {
    return null
  }

  return (
    <div className="flex items-center gap-3">
      {filters.map((filter) => {
        const value = values[filter.field]

        switch (filter.type) {
          case 'text':
            return (
              <TextFilter
                key={filter.field}
                filter={filter}
                value={value || ''}
                onChange={(val) => onChange(filter.field, val)}
              />
            )

          case 'select':
            return (
              <SelectFilter
                key={filter.field}
                filter={filter}
                value={value || ''}
                onChange={(val) => onChange(filter.field, val)}
              />
            )

          case 'date':
            return (
              <DateFilter
                key={filter.field}
                filter={filter}
                value={value || ''}
                onChange={(val) => onChange(filter.field, val)}
              />
            )

          case 'number':
            return (
              <NumberFilter
                key={filter.field}
                filter={filter}
                value={value || ''}
                onChange={(val) => onChange(filter.field, val)}
              />
            )

          case 'boolean':
            return (
              <SelectFilter
                key={filter.field}
                filter={{
                  ...filter,
                  options: [
                    { value: 'true', label: 'Oui' },
                    { value: 'false', label: 'Non' },
                  ],
                }}
                value={value !== undefined ? String(value) : ''}
                onChange={(val) => onChange(filter.field, val === 'true')}
              />
            )

          default:
            return null
        }
      })}

      {/* Clear filters button */}
      {activeFilterCount > 0 && (
        <button
          onClick={onClear}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Effacer tous les filtres"
        >
          <X className="w-4 h-4" />
          <span>Effacer ({activeFilterCount})</span>
        </button>
      )}
    </div>
  )
}

/**
 * TextFilter - Text input filter for string fields
 */
interface TextFilterProps {
  filter: FilterConfig
  value: string
  onChange: (value: string) => void
}

function TextFilter({ filter, value, onChange }: TextFilterProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={`filter-${filter.field}`} className="text-xs font-medium text-gray-700">
        {filter.label}
      </label>
      <input
        id={`filter-${filter.field}`}
        type="text"
        placeholder={filter.placeholder || `Filtrer par ${filter.label.toLowerCase()}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[180px]"
        aria-label={`Filtrer par ${filter.label}`}
      />
    </div>
  )
}

/**
 * SelectFilter - Dropdown filter for categorical fields
 */
interface SelectFilterProps {
  filter: FilterConfig
  value: string
  onChange: (value: string) => void
}

function SelectFilter({ filter, value, onChange }: SelectFilterProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={`filter-${filter.field}`} className="text-xs font-medium text-gray-700">
        {filter.label}
      </label>
      <select
        id={`filter-${filter.field}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[180px] bg-white"
        aria-label={`Filtrer par ${filter.label}`}
      >
        <option value="">Tous</option>
        {filter.options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

/**
 * DateFilter - Date input filter for date fields
 */
interface DateFilterProps {
  filter: FilterConfig
  value: string
  onChange: (value: string) => void
}

function DateFilter({ filter, value, onChange }: DateFilterProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={`filter-${filter.field}`} className="text-xs font-medium text-gray-700">
        {filter.label}
      </label>
      <input
        id={`filter-${filter.field}`}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[180px]"
        aria-label={`Filtrer par ${filter.label}`}
      />
    </div>
  )
}

/**
 * NumberFilter - Number input filter for numeric fields
 */
interface NumberFilterProps {
  filter: FilterConfig
  value: string | number
  onChange: (value: string | number) => void
}

function NumberFilter({ filter, value, onChange }: NumberFilterProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={`filter-${filter.field}`} className="text-xs font-medium text-gray-700">
        {filter.label}
      </label>
      <input
        id={`filter-${filter.field}`}
        type="number"
        placeholder={filter.placeholder || `Filtrer par ${filter.label.toLowerCase()}`}
        value={value}
        onChange={(e) => onChange(e.target.value ? Number(e.target.value) : '')}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[180px]"
        aria-label={`Filtrer par ${filter.label}`}
      />
    </div>
  )
}
