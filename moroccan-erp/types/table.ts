import { ReactNode } from 'react'

// ============================================================================
// Module and Format Types
// ============================================================================

/**
 * Module names for theming and configuration
 */
export type ModuleName =
  | 'inventory'
  | 'customers'
  | 'invoices'
  | 'purchases'
  | 'hr'
  | 'accounting'
  | 'sales'
  | 'settings'

/**
 * Supported export formats
 */
export type ExportFormat = 'csv' | 'excel' | 'pdf'

// ============================================================================
// Column Definition Types
// ============================================================================

/**
 * Context provided to cell render functions
 */
export interface CellContext<T> {
  row: T
  value: any
  column: ColumnDef<T>
}

/**
 * Column definition for table configuration
 */
export interface ColumnDef<T> {
  id: string
  header: string
  accessorKey?: keyof T | string
  accessorFn?: (row: T) => any
  cell?: (info: CellContext<T>) => ReactNode
  sortable?: boolean
  filterable?: boolean
  filterType?: 'text' | 'select' | 'date' | 'number' | 'boolean'
  filterOptions?: Array<{ value: string; label: string }>
  width?: string | number
  align?: 'left' | 'center' | 'right'
  hidden?: boolean
}

// ============================================================================
// Filter System Types
// ============================================================================

/**
 * Filter configuration for a single filter control
 */
export interface FilterConfig {
  type: 'text' | 'select' | 'date' | 'number' | 'boolean'
  field: string
  label: string
  placeholder?: string
  options?: Array<{ value: string; label: string }>
  defaultValue?: any
}

// ============================================================================
// Table State Types
// ============================================================================

/**
 * Complete table state including data, filters, sorting, pagination, and selection
 */
export interface TableState<T> {
  // Data
  data: T[]
  filteredData: T[]
  paginatedData: T[]

  // Loading states
  isLoading: boolean
  isError: boolean
  error: Error | null

  // Sorting
  sortField: string | null
  sortDirection: 'asc' | 'desc' | null
  toggleSort: (field: string) => void

  // Filtering
  filters: Record<string, any>
  searchQuery: string
  setFilter: (key: string, value: any) => void
  setSearchQuery: (query: string) => void
  clearFilters: () => void

  // Pagination
  currentPage: number
  itemsPerPage: number
  totalPages: number
  totalItems: number
  setPage: (page: number) => void
  setItemsPerPage: (count: number) => void

  // Selection
  selectedIds: string[]
  isAllSelected: boolean
  toggleSelectAll: () => void
  toggleSelectOne: (id: string) => void
  clearSelection: () => void

  // Actions
  refresh: () => Promise<void>
}

// ============================================================================
// DataTable Component Props
// ============================================================================

/**
 * Props for the main DataTable component
 */
export interface DataTableProps<T> {
  // Data configuration
  data?: T[]
  columns: ColumnDef<T>[]

  // API configuration (alternative to data prop)
  apiEndpoint?: string
  serverSide?: boolean
  totalItems?: number

  // Feature flags
  enableSorting?: boolean
  enableFiltering?: boolean
  enablePagination?: boolean
  enableSelection?: boolean
  enableRowClick?: boolean
  enableExport?: boolean
  enableVirtualScrolling?: boolean

  // Filter configuration
  filterConfigs?: FilterConfig[]

  // Callbacks
  onRowClick?: (row: T) => void
  onDelete?: (id: string) => Promise<void>
  onBulkDelete?: (ids: string[]) => Promise<void>
  onExport?: (ids: string[], format: ExportFormat) => Promise<void>

  // Customization
  emptyState?: ReactNode
  loadingState?: ReactNode
  errorState?: (error: Error) => ReactNode

  // Module theming
  module?: ModuleName

  // Entity configuration
  createRoute?: string
  entityName?: string

  // Accessibility
  ariaLabel?: string
  ariaDescription?: string
}

// ============================================================================
// Entity Table Configuration
// ============================================================================

/**
 * Complete configuration for an entity table page
 */
export interface EntityTableConfig<T> {
  // Entity identification
  entityName: string
  entityNamePlural: string
  module: ModuleName

  // API endpoints
  listEndpoint: string
  createEndpoint: string
  detailEndpoint: (id: string) => string
  deleteEndpoint: (id: string) => string
  bulkDeleteEndpoint: string
  exportEndpoint: string

  // Column definitions
  columns: ColumnDef<T>[]

  // Default settings
  defaultSort?: { field: string; direction: 'asc' | 'desc' }
  defaultFilters?: Record<string, any>
  defaultItemsPerPage?: number

  // Feature configuration
  features: {
    create: boolean
    edit: boolean
    delete: boolean
    bulkDelete: boolean
    export: boolean
    rowClick: boolean
  }

  // Custom renderers
  emptyStateRenderer?: () => ReactNode
  rowIconRenderer?: (row: T) => ReactNode
}

// ============================================================================
// Error Handling Types
// ============================================================================

/**
 * Error state with categorization and retry information
 */
export interface ErrorState {
  type: 'fetch' | 'action' | 'validation' | 'system'
  message: string
  code?: string
  retryable: boolean
  timestamp: Date
}

/**
 * Validation result for filter inputs
 */
export interface ValidationResult {
  valid: boolean
  error?: string
}
