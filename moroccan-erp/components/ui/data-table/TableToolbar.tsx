'use client'

import React from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { ModuleName, FilterConfig } from '@/types/table'
import { SearchInput } from './SearchInput'
import { FilterControls } from './FilterControls'
import { getModuleThemeStyles } from '@/lib/utils/module-themes'

interface TableToolbarProps {
  module: ModuleName
  searchQuery: string
  onSearchChange: (query: string) => void
  filters: Record<string, any>
  onFilterChange: (key: string, value: any) => void
  onClearFilters: () => void
  createRoute: string
  entityName: string
  filterConfigs?: FilterConfig[]
}

/**
 * TableToolbar - Top section of the table with search, filters, and create button
 * 
 * Requirements:
 * - 1.1: Display "Create New" button in page header
 * - 1.3: Position Create button in top-right corner
 * - 1.4: Navigate to entity creation form on click
 * - 3.5: Integrate filters with toolbar
 */
export function TableToolbar(props: TableToolbarProps) {
  const {
    module,
    searchQuery,
    onSearchChange,
    filters,
    onFilterChange,
    onClearFilters,
    createRoute,
    entityName,
    filterConfigs = [],
  } = props

  // Get module theme styles
  const themeStyles = getModuleThemeStyles(module)

  return (
    <div className="space-y-4">
      {/* Top row: Search and Create button */}
      <div className="flex items-center justify-between gap-4">
        {/* Search Input - Requirements 3.4, 3.6, 8.2, 9.2 */}
        <SearchInput
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Rechercher..."
          className="flex-1 max-w-sm"
        />

        {/* Create Button - Requirements 1.1, 1.3, 1.4 */}
        <Link
          href={createRoute}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2"
          style={{
            backgroundColor: themeStyles.accent,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = themeStyles.text
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = themeStyles.accent
          }}
          aria-label={`Créer un nouveau ${entityName}`}
        >
          <Plus className="w-4 h-4" />
          <span>Nouveau {entityName}</span>
        </Link>
      </div>

      {/* Bottom row: Filter Controls - Requirements 3.4, 3.5 */}
      {filterConfigs.length > 0 && (
        <FilterControls
          filters={filterConfigs}
          values={filters}
          onChange={onFilterChange}
          onClear={onClearFilters}
        />
      )}
    </div>
  )
}
