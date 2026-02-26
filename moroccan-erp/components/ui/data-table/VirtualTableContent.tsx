'use client'

import React, { ReactNode, useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { TableRow } from './TableRow'
import { LoadingState } from './LoadingState'
import { ErrorState } from './ErrorState'
import { EmptyState } from './EmptyState'
import { ColumnDef, ModuleName } from '@/types/table'
import { ActionButtons } from './ActionButtons'
import { SortableColumnHeader } from './SortableColumnHeader'

interface VirtualTableContentProps<T> {
  columns: ColumnDef<T>[]
  data: T[]
  isLoading: boolean
  isError: boolean
  error: Error | null
  emptyState?: ReactNode
  loadingState?: ReactNode
  errorState?: (error: Error) => ReactNode
  onRowClick?: (row: T) => void
  onDelete?: (id: string) => Promise<void>
  enableRowClick: boolean
  enableSelection: boolean
  selectedIds: string[]
  onToggleSelect: (id: string) => void
  onToggleSelectAll: () => void
  isAllSelected: boolean
  module: ModuleName
  sortField: string | null
  sortDirection: 'asc' | 'desc' | null
  onSort: (field: string) => void
  entityName?: string
  createRoute?: string
}

/**
 * VirtualTableContent - Table with virtual scrolling for large datasets
 * 
 * Requirements:
 * - 8.1, 8.7: Virtual scrolling for large datasets (render only visible rows)
 */
export function VirtualTableContent<T extends { id: string }>(props: VirtualTableContentProps<T>) {
  const {
    columns,
    data,
    isLoading,
    isError,
    error,
    emptyState,
    loadingState,
    errorState,
    onRowClick,
    onDelete,
    enableRowClick,
    enableSelection,
    selectedIds,
    onToggleSelect,
    onToggleSelectAll,
    isAllSelected,
    module,
    sortField,
    sortDirection,
    onSort,
    entityName,
    createRoute,
  } = props

  const parentRef = useRef<HTMLDivElement>(null)

  // Set up virtualizer
  const rowVirtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 60, // Estimated row height in pixels
    overscan: 5, // Number of items to render outside visible area
  })

  // Show loading state
  if (isLoading) {
    return loadingState || <LoadingState />
  }

  // Show error state
  if (isError && error) {
    return errorState ? errorState(error) : <ErrorState error={error} />
  }

  // Show empty state
  if (!isLoading && data.length === 0) {
    return emptyState || <EmptyState entityName={entityName} createRoute={createRoute} />
  }

  return (
    <div 
      className="border border-gray-200 rounded-lg bg-white overflow-hidden"
      id="table-content"
      tabIndex={-1}
    >
      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
            <tr role="row">
              {/* Selection checkbox column */}
              {enableSelection && (
                <th className="w-12 px-4 py-3 text-left" role="columnheader">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={onToggleSelectAll}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    aria-label="Sélectionner tout"
                  />
                </th>
              )}

              {/* Column headers */}
              {columns.map((column) => (
                <th
                  key={column.id}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  style={{ width: column.width }}
                  role="columnheader"
                >
                  {column.sortable ? (
                    <SortableColumnHeader
                      columnId={column.id}
                      header={column.header}
                      sortField={sortField}
                      sortDirection={sortDirection}
                      onSort={onSort}
                    />
                  ) : (
                    column.header
                  )}
                </th>
              ))}

              {/* Actions column */}
              <th className="w-32 px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider" role="columnheader">
                Actions
              </th>
            </tr>
          </thead>
        </table>

        {/* Virtual scrolling container */}
        <div
          ref={parentRef}
          className="overflow-auto"
          style={{ height: '600px' }}
        >
          <table className="w-full">
            <tbody
              className="divide-y divide-gray-200"
              style={{
                height: `${rowVirtualizer.getTotalSize()}px`,
                position: 'relative',
              }}
            >
              {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const row = data[virtualRow.index]
                const isSelected = selectedIds.includes(row.id)

                return (
                  <tr
                    key={row.id}
                    data-index={virtualRow.index}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      transform: `translateY(${virtualRow.start}px)`,
                    }}
                  >
                    <td colSpan={columns.length + (enableSelection ? 2 : 1)} className="p-0">
                      <table className="w-full">
                        <tbody>
                          <TableRow
                            row={row}
                            columns={columns}
                            isSelected={isSelected}
                            enableRowClick={enableRowClick}
                            enableSelection={enableSelection}
                            onRowClick={onRowClick}
                            onToggleSelect={onToggleSelect}
                            actionButtons={
                              <ActionButtons
                                row={row}
                                onDelete={onDelete}
                                module={module}
                              />
                            }
                          />
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
