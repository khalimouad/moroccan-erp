'use client'

import React from 'react'
import { ArrowUp, ArrowDown } from 'lucide-react'

interface SortableColumnHeaderProps {
  columnId: string
  header: string
  sortField: string | null
  sortDirection: 'asc' | 'desc' | null
  onSort: (field: string) => void
}

/**
 * SortableColumnHeader - Column header with sort indicators and click handling
 * 
 * Requirements:
 * - 3.1: Provide column sorting functionality for all sortable columns
 * - 3.2: Toggle between ascending, descending, and no sort when clicked
 * - 3.3: Display sort direction indicators (up/down arrows) on sorted columns
 * - 9.2: Provide ARIA labels for all interactive elements
 * - 9.3: Announce sort changes to screen readers
 */
export function SortableColumnHeader({
  columnId,
  header,
  sortField,
  sortDirection,
  onSort,
}: SortableColumnHeaderProps) {
  const isSorted = sortField === columnId
  const isAscending = isSorted && sortDirection === 'asc'
  const isDescending = isSorted && sortDirection === 'desc'

  // Determine ARIA sort value
  const ariaSort = isSorted
    ? sortDirection === 'asc'
      ? 'ascending'
      : 'descending'
    : 'none'

  // Determine next sort state for aria-label
  const getNextSortLabel = () => {
    if (!isSorted) return 'Trier par ordre croissant'
    if (isAscending) return 'Trier par ordre décroissant'
    return 'Supprimer le tri'
  }

  return (
    <button
      type="button"
      onClick={() => onSort(columnId)}
      className="flex items-center gap-1.5 text-left w-full hover:text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded px-1 -mx-1"
      aria-label={`${header}: ${getNextSortLabel()}`}
      aria-sort={ariaSort as 'ascending' | 'descending' | 'none'}
    >
      <span>{header}</span>
      
      {/* Sort indicators */}
      <span className="flex flex-col" aria-hidden="true">
        {isSorted ? (
          <>
            {isAscending && (
              <ArrowUp 
                className="w-3.5 h-3.5 text-gray-700" 
                data-testid="sort-indicator"
                data-direction="asc"
              />
            )}
            {isDescending && (
              <ArrowDown 
                className="w-3.5 h-3.5 text-gray-700"
                data-testid="sort-indicator"
                data-direction="desc"
              />
            )}
          </>
        ) : (
          <span className="w-3.5 h-3.5 opacity-0 group-hover:opacity-30">
            <ArrowUp className="w-3.5 h-3.5 text-gray-400" />
          </span>
        )}
      </span>
    </button>
  )
}
