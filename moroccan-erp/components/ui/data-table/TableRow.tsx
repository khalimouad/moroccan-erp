'use client'

import React, { ReactNode, MouseEvent } from 'react'
import { ColumnDef } from '@/types/table'

interface TableRowProps<T> {
  row: T & { id: string }
  columns: ColumnDef<T>[]
  isSelected: boolean
  enableRowClick: boolean
  enableSelection: boolean
  onRowClick?: (row: T) => void
  onToggleSelect: (id: string) => void
  actionButtons: ReactNode
}

/**
 * TableRow - Individual table row with click handling and selection
 * 
 * Requirements:
 * - 4.1: Navigate to entity detail/edit page on row click
 * - 4.2: Provide visual feedback on row hover with background color change
 * - 4.3: Change cursor to pointer on row hover to indicate clickability
 * - 4.4: Do not trigger navigation when clicking on checkbox
 * - 4.5: Prevent navigation when clicking on interactive elements (links, buttons, inputs)
 * - 4.6: Maintain consistent row click behavior across all entity list pages
 */
export function TableRow<T extends { id: string }>(props: TableRowProps<T>) {
  const {
    row,
    columns,
    isSelected,
    enableRowClick,
    enableSelection,
    onRowClick,
    onToggleSelect,
    actionButtons,
  } = props

  const handleRowClick = (e: MouseEvent<HTMLTableRowElement>) => {
    // Don't trigger row click if clicking on interactive elements
    const target = e.target as HTMLElement
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'BUTTON' ||
      target.tagName === 'A' ||
      target.closest('button') ||
      target.closest('a') ||
      target.closest('input')
    ) {
      return
    }

    if (enableRowClick && onRowClick) {
      onRowClick(row)
    }
  }

  return (
    <tr
      className={`group hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset ${
        enableRowClick ? 'cursor-pointer' : ''
      } ${isSelected ? 'bg-blue-50' : ''}`}
      onClick={handleRowClick}
      role="row"
      tabIndex={enableRowClick ? 0 : undefined}
      onKeyDown={(e) => {
        // Handle Enter key for keyboard navigation
        if (e.key === 'Enter' && enableRowClick && onRowClick) {
          e.preventDefault()
          onRowClick(row)
        }
        // Handle arrow key navigation
        else if (e.key === 'ArrowDown') {
          e.preventDefault()
          const currentRow = e.currentTarget
          const nextRow = currentRow.nextElementSibling as HTMLElement
          if (nextRow) {
            nextRow.focus()
          }
        }
        else if (e.key === 'ArrowUp') {
          e.preventDefault()
          const currentRow = e.currentTarget
          const prevRow = currentRow.previousElementSibling as HTMLElement
          if (prevRow) {
            prevRow.focus()
          }
        }
      }}
    >
      {/* Selection checkbox */}
      {enableSelection && (
        <td className="px-4 py-3" role="cell">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggleSelect(row.id)}
            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            aria-label={`Sélectionner la ligne ${row.id}`}
            onClick={(e) => e.stopPropagation()}
          />
        </td>
      )}

      {/* Data cells */}
      {columns.map((column) => {
        const value = column.accessorFn
          ? column.accessorFn(row)
          : column.accessorKey
          ? (row as any)[column.accessorKey]
          : null

        const cellContent = column.cell
          ? column.cell({ row, value, column })
          : value

        return (
          <td
            key={column.id}
            className="px-4 py-3 text-sm text-gray-900"
            style={{ textAlign: column.align || 'left' }}
            role="cell"
          >
            {cellContent}
          </td>
        )
      })}

      {/* Actions cell */}
      <td className="px-4 py-3 text-right" role="cell">
        {actionButtons}
      </td>
    </tr>
  )
}
