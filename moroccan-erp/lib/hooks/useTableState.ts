import { useState, useMemo, useCallback, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { TableState } from '@/types/table'

/**
 * Configuration for the useTableState hook
 */
export interface TableStateConfig<T> {
  data: T[]
  columns?: Array<{ 
    id: string
    accessorKey?: string | keyof T
    accessorFn?: (row: T) => any 
  }>
  defaultSort?: { field: string; direction: 'asc' | 'desc' }
  defaultFilters?: Record<string, any>
  defaultItemsPerPage?: number
  enableUrlSync?: boolean
  searchableFields?: Array<keyof T | string>
  serverSide?: boolean
  totalItems?: number
}

/**
 * Custom hook for managing table state including sorting, filtering, pagination, and selection
 * 
 * @param config - Configuration object for the table state
 * @returns TableState object with data and state management functions
 */
export function useTableState<T extends { id: string }>(
  config: TableStateConfig<T>
): TableState<T> {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  // ============================================================================
  // State Initialization
  // ============================================================================
  
  // Sorting state
  const [sortField, setSortField] = useState<string | null>(
    config.enableUrlSync && searchParams.get('sortField') 
      ? searchParams.get('sortField')
      : config.defaultSort?.field || null
  )
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc' | null>(
    config.enableUrlSync && searchParams.get('sortDirection')
      ? (searchParams.get('sortDirection') as 'asc' | 'desc')
      : config.defaultSort?.direction || null
  )
  
  // Filtering state
  const [filters, setFilters] = useState<Record<string, any>>(
    config.defaultFilters || {}
  )
  const [searchQuery, setSearchQueryState] = useState<string>(
    config.enableUrlSync && searchParams.get('search')
      ? searchParams.get('search') || ''
      : ''
  )
  
  // Debounced search query
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>(searchQuery)
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(
    config.enableUrlSync && searchParams.get('page')
      ? parseInt(searchParams.get('page') || '1', 10)
      : 1
  )
  const [itemsPerPage, setItemsPerPage] = useState<number>(
    config.enableUrlSync && searchParams.get('perPage')
      ? parseInt(searchParams.get('perPage') || '25', 10)
      : config.defaultItemsPerPage || 25
  )
  
  // Selection state
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  
  // Loading states (for future API integration)
  const [isLoading] = useState<boolean>(false)
  const [isError] = useState<boolean>(false)
  const [error] = useState<Error | null>(null)
  
  // ============================================================================
  // Debounce Search Query (300ms)
  // ============================================================================
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery)
    }, 300)
    
    return () => clearTimeout(timer)
  }, [searchQuery])
  
  // ============================================================================
  // URL Synchronization
  // ============================================================================
  
  useEffect(() => {
    if (!config.enableUrlSync) return
    
    const params = new URLSearchParams()
    
    if (sortField) params.set('sortField', sortField)
    if (sortDirection) params.set('sortDirection', sortDirection)
    if (debouncedSearchQuery) params.set('search', debouncedSearchQuery)
    if (currentPage > 1) params.set('page', currentPage.toString())
    if (itemsPerPage !== 25) params.set('perPage', itemsPerPage.toString())
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.set(`filter_${key}`, String(value))
      }
    })
    
    const newUrl = params.toString() ? `?${params.toString()}` : window.location.pathname
    router.replace(newUrl, { scroll: false })
  }, [sortField, sortDirection, debouncedSearchQuery, currentPage, itemsPerPage, filters, config.enableUrlSync, router])
  
  // ============================================================================
  // Data Filtering (Client-Side Only)
  // ============================================================================
  
  const filteredData = useMemo(() => {
    // Skip client-side filtering in server-side mode
    if (config.serverSide) {
      return config.data
    }
    
    let result = [...config.data]
    
    // Apply search query
    if (debouncedSearchQuery) {
      const query = debouncedSearchQuery.toLowerCase()
      result = result.filter((row) => {
        // If searchableFields are specified, search only those fields
        if (config.searchableFields && config.searchableFields.length > 0) {
          return config.searchableFields.some((field) => {
            const value = row[field as keyof T]
            return value && String(value).toLowerCase().includes(query)
          })
        }
        
        // Otherwise, search all string fields
        return Object.values(row).some((value) => {
          if (typeof value === 'string') {
            return value.toLowerCase().includes(query)
          }
          return false
        })
      })
    }
    
    // Apply column filters (AND logic)
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        result = result.filter((row) => {
          const rowValue = row[key as keyof T]
          
          // Handle boolean filters
          if (typeof value === 'boolean') {
            return rowValue === value
          }
          
          // Handle string filters (case-insensitive partial match)
          if (typeof value === 'string') {
            // For exact match filters (like select dropdowns)
            if (value === 'true') return rowValue === true
            if (value === 'false') return rowValue === false
            
            // For text filters
            return String(rowValue).toLowerCase().includes(value.toLowerCase())
          }
          
          // Handle number filters
          if (typeof value === 'number') {
            return rowValue === value
          }
          
          return true
        })
      }
    })
    
    return result
  }, [config.data, config.serverSide, debouncedSearchQuery, filters, config.searchableFields])
  
  // ============================================================================
  // Data Sorting (Client-Side Only)
  // ============================================================================
  
  const sortedData = useMemo(() => {
    // Skip client-side sorting in server-side mode
    if (config.serverSide) {
      return filteredData
    }
    
    if (!sortField || !sortDirection) {
      return filteredData
    }
    
    return [...filteredData].sort((a, b) => {
      // Find the column definition to check for accessorFn
      const column = config.columns?.find((col) => col.id === sortField)
      
      let aValue: any
      let bValue: any
      
      if (column?.accessorFn) {
        aValue = column.accessorFn(a)
        bValue = column.accessorFn(b)
      } else if (column?.accessorKey) {
        aValue = a[column.accessorKey as keyof T]
        bValue = b[column.accessorKey as keyof T]
      } else {
        aValue = a[sortField as keyof T]
        bValue = b[sortField as keyof T]
      }
      
      // Handle null/undefined values
      if (aValue == null && bValue == null) return 0
      if (aValue == null) return sortDirection === 'asc' ? 1 : -1
      if (bValue == null) return sortDirection === 'asc' ? -1 : 1
      
      // Compare values
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const comparison = aValue.localeCompare(bValue)
        return sortDirection === 'asc' ? comparison : -comparison
      }
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue
      }
      
      if (typeof aValue === 'boolean' && typeof bValue === 'boolean') {
        return sortDirection === 'asc' 
          ? (aValue === bValue ? 0 : aValue ? 1 : -1)
          : (aValue === bValue ? 0 : aValue ? -1 : 1)
      }
      
      // Fallback to string comparison
      const aStr = String(aValue)
      const bStr = String(bValue)
      const comparison = aStr.localeCompare(bStr)
      return sortDirection === 'asc' ? comparison : -comparison
    })
  }, [filteredData, sortField, sortDirection, config.columns, config.serverSide])
  
  // ============================================================================
  // Pagination
  // ============================================================================
  
  // Use server-provided total or calculate from client-side data
  const totalItems = config.serverSide && config.totalItems !== undefined 
    ? config.totalItems 
    : sortedData.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  
  const paginatedData = useMemo(() => {
    // In server-side mode, data is already paginated
    if (config.serverSide) {
      return sortedData
    }
    
    // Client-side pagination
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return sortedData.slice(startIndex, endIndex)
  }, [sortedData, currentPage, itemsPerPage, config.serverSide])
  
  // ============================================================================
  // Selection
  // ============================================================================
  
  const isAllSelected = useMemo(() => {
    if (paginatedData.length === 0) return false
    return paginatedData.every((row) => selectedIds.includes(row.id))
  }, [paginatedData, selectedIds])
  
  // ============================================================================
  // Action Handlers
  // ============================================================================
  
  const toggleSort = useCallback((field: string) => {
    setSortField((prevField) => {
      if (prevField !== field) {
        // New field: start with ascending
        setSortDirection('asc')
        return field
      }
      
      // Same field: cycle through asc -> desc -> null
      setSortDirection((prevDirection) => {
        if (prevDirection === 'asc') return 'desc'
        if (prevDirection === 'desc') {
          setSortField(null)
          return null
        }
        return 'asc'
      })
      
      return prevField
    })
    
    // Reset to first page when sorting changes
    setCurrentPage(1)
  }, [])
  
  const setFilter = useCallback((key: string, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }))
    
    // Reset to first page when filters change
    setCurrentPage(1)
  }, [])
  
  const setSearchQuery = useCallback((query: string) => {
    setSearchQueryState(query)
    
    // Reset to first page when search changes
    setCurrentPage(1)
  }, [])
  
  const clearFilters = useCallback(() => {
    setFilters({})
    setSearchQueryState('')
    setDebouncedSearchQuery('')
    setCurrentPage(1)
  }, [])
  
  const setPage = useCallback((page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }, [totalPages])
  
  const setItemsPerPageHandler = useCallback((count: number) => {
    setItemsPerPage(count)
    setCurrentPage(1) // Reset to first page when items per page changes
  }, [])
  
  const toggleSelectAll = useCallback(() => {
    if (isAllSelected) {
      // Deselect all visible items
      setSelectedIds((prev) => 
        prev.filter((id) => !paginatedData.some((row) => row.id === id))
      )
    } else {
      // Select all visible items
      const visibleIds = paginatedData.map((row) => row.id)
      setSelectedIds((prev) => {
        const newIds = [...prev]
        visibleIds.forEach((id) => {
          if (!newIds.includes(id)) {
            newIds.push(id)
          }
        })
        return newIds
      })
    }
  }, [isAllSelected, paginatedData])
  
  const toggleSelectOne = useCallback((id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((selectedId) => selectedId !== id)
      }
      return [...prev, id]
    })
  }, [])
  
  const clearSelection = useCallback(() => {
    setSelectedIds([])
  }, [])
  
  const refresh = useCallback(async () => {
    // For now, this is a no-op since we're using client-side data
    // In the future, this will trigger a data refetch from the API
    return Promise.resolve()
  }, [])
  
  // ============================================================================
  // Return Table State
  // ============================================================================
  
  return {
    // Data
    data: config.data,
    filteredData: sortedData, // Return sorted data as filteredData
    paginatedData,
    
    // Loading states
    isLoading,
    isError,
    error,
    
    // Sorting
    sortField,
    sortDirection,
    toggleSort,
    
    // Filtering
    filters,
    searchQuery,
    setFilter,
    setSearchQuery,
    clearFilters,
    
    // Pagination
    currentPage,
    itemsPerPage,
    totalPages,
    totalItems,
    setPage,
    setItemsPerPage: setItemsPerPageHandler,
    
    // Selection
    selectedIds,
    isAllSelected,
    toggleSelectAll,
    toggleSelectOne,
    clearSelection,
    
    // Actions
    refresh,
  }
}
