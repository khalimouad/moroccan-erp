'use client'

import React, { useEffect, useState } from 'react'
import { DataTableProps } from '@/types/table'
import { TableToolbar } from './TableToolbar'
import { TableContent } from './TableContent'
import { VirtualTableContent } from './VirtualTableContent'
import { TableFooter } from './TableFooter'
import { BulkActionsBar } from './BulkActionsBar'
import { AriaLiveRegion } from './AriaLiveRegion'
import { SkipLink } from './SkipLink'
import { useTableState } from '@/lib/hooks/useTableState'
import { useTableData } from '@/lib/hooks/useTableData'

/**
 * DataTable - A comprehensive, reusable table component with advanced features
 * 
 * Features:
 * - Sorting, filtering, pagination, search
 * - Bulk selection and actions
 * - Row click navigation
 * - Export functionality
 * - Module-specific theming
 * - Accessibility support
 */
export function DataTable<T extends { id: string }>(props: DataTableProps<T>) {
  const {
    data = [],
    columns,
    apiEndpoint,
    enableSorting = true,
    enableFiltering = true,
    enablePagination = true,
    enableSelection = true,
    enableRowClick = true,
    enableExport = true,
    enableVirtualScrolling = false,
    serverSide = false,
    totalItems,
    filterConfigs = [],
    onRowClick,
    onDelete,
    onBulkDelete,
    onExport,
    emptyState,
    loadingState,
    errorState,
    module = 'inventory',
    createRoute = '#',
    entityName = 'Entity',
    ariaLabel,
    ariaDescription,
  } = props

  // State for ARIA announcements
  const [announcement, setAnnouncement] = useState('')

  // Fetch data from API if endpoint is provided (with caching)
  const apiData = useTableData<T>({
    apiEndpoint,
    page: 1, // Will be updated by tableState
    itemsPerPage: 25, // Will be updated by tableState
    sortField: null,
    sortDirection: null,
    filters: {},
    searchQuery: '',
    enabled: !!apiEndpoint,
  })

  // Use API data if available, otherwise use provided data
  const displayData = apiEndpoint ? apiData.data : data
  const displayTotalItems = apiEndpoint ? apiData.totalItems : totalItems
  const displayIsLoading = apiEndpoint ? apiData.isLoading : false
  const displayIsError = apiEndpoint ? apiData.isError : false
  const displayError = apiEndpoint ? apiData.error : null

  // Automatically enable virtual scrolling for large datasets (>100 items)
  // unless pagination is explicitly enabled or server-side mode is active
  const shouldUseVirtualScrolling = enableVirtualScrolling || 
    (displayData.length > 100 && !enablePagination && !serverSide)

  // Use the table state hook for state management
  const tableState = useTableState<T>({
    data: displayData,
    columns,
    defaultItemsPerPage: 25,
    enableUrlSync: false,
    serverSide: !!apiEndpoint || serverSide,
    totalItems: displayTotalItems,
  })

  // Announce sort changes
  useEffect(() => {
    if (tableState.sortField && tableState.sortDirection) {
      const column = columns.find(c => c.id === tableState.sortField)
      const columnName = column?.header || tableState.sortField
      const direction = tableState.sortDirection === 'asc' ? 'croissant' : 'décroissant'
      setAnnouncement(`Tableau trié par ${columnName}, ordre ${direction}`)
    } else if (tableState.sortField === null) {
      setAnnouncement('Tri supprimé')
    }
  }, [tableState.sortField, tableState.sortDirection, columns])

  // Announce filter and result count changes
  useEffect(() => {
    const count = tableState.filteredData.length
    const hasFilters = tableState.searchQuery || Object.keys(tableState.filters).some(
      key => tableState.filters[key] !== undefined && tableState.filters[key] !== null && tableState.filters[key] !== ''
    )
    
    if (hasFilters) {
      setAnnouncement(`${count} ${count === 1 ? 'résultat trouvé' : 'résultats trouvés'}`)
    }
  }, [tableState.filteredData.length, tableState.searchQuery, tableState.filters])

  // Announce selection changes
  useEffect(() => {
    const count = tableState.selectedIds.length
    if (count > 0) {
      setAnnouncement(`${count} ${count === 1 ? 'élément sélectionné' : 'éléments sélectionnés'}`)
    }
  }, [tableState.selectedIds.length])

  return (
    <div className="w-full space-y-4" role="region" aria-label={ariaLabel} aria-description={ariaDescription}>
      {/* Skip link for accessibility */}
      <SkipLink targetId="table-content" label="Skip to table content" />
      
      {/* ARIA Live Region for announcements */}
      <AriaLiveRegion message={announcement} />

      <TableToolbar
        module={module}
        searchQuery={tableState.searchQuery}
        onSearchChange={tableState.setSearchQuery}
        filters={tableState.filters}
        onFilterChange={tableState.setFilter}
        onClearFilters={tableState.clearFilters}
        createRoute={createRoute}
        entityName={entityName}
        filterConfigs={filterConfigs}
      />

      {/* Bulk Actions Bar - shown when items are selected */}
      {enableSelection && tableState.selectedIds.length > 0 && (
        <BulkActionsBar
          selectedCount={tableState.selectedIds.length}
          onBulkDelete={onBulkDelete ? () => onBulkDelete(tableState.selectedIds) : undefined}
          onBulkExport={onExport ? () => onExport(tableState.selectedIds, 'csv') : undefined}
          onDeselect={tableState.clearSelection}
          module={module}
        />
      )}

      {shouldUseVirtualScrolling ? (
        <VirtualTableContent
          columns={columns}
          data={tableState.filteredData}
          isLoading={displayIsLoading}
          isError={displayIsError}
          error={displayError}
          emptyState={emptyState}
          loadingState={loadingState}
          errorState={errorState}
          onRowClick={onRowClick}
          onDelete={onDelete}
          enableRowClick={enableRowClick}
          enableSelection={enableSelection}
          selectedIds={tableState.selectedIds}
          onToggleSelect={tableState.toggleSelectOne}
          onToggleSelectAll={tableState.toggleSelectAll}
          isAllSelected={tableState.isAllSelected}
          module={module}
          sortField={tableState.sortField}
          sortDirection={tableState.sortDirection}
          onSort={tableState.toggleSort}
          entityName={entityName}
          createRoute={createRoute}
        />
      ) : (
        <TableContent
          columns={columns}
          data={tableState.paginatedData}
          isLoading={displayIsLoading}
          isError={displayIsError}
          error={displayError}
          emptyState={emptyState}
          loadingState={loadingState}
          errorState={errorState}
          onRowClick={onRowClick}
          onDelete={onDelete}
          enableRowClick={enableRowClick}
          enableSelection={enableSelection}
          selectedIds={tableState.selectedIds}
          onToggleSelect={tableState.toggleSelectOne}
          onToggleSelectAll={tableState.toggleSelectAll}
          isAllSelected={tableState.isAllSelected}
          module={module}
          sortField={tableState.sortField}
          sortDirection={tableState.sortDirection}
          onSort={tableState.toggleSort}
          entityName={entityName}
          createRoute={createRoute}
        />
      )}

      {enablePagination && !shouldUseVirtualScrolling && tableState.totalItems > 0 && (
        <TableFooter
          currentPage={tableState.currentPage}
          totalPages={tableState.totalPages}
          totalItems={tableState.totalItems}
          itemsPerPage={tableState.itemsPerPage}
          onPageChange={tableState.setPage}
          onItemsPerPageChange={tableState.setItemsPerPage}
        />
      )}
    </div>
  )
}
