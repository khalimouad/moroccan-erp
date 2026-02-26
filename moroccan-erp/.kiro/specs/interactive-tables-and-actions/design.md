# Design Document: Interactive Tables and Actions

## Overview

This design document outlines the technical approach for implementing a comprehensive, reusable table component system that provides consistent interactive features across all entity list pages in the application. The system will support sorting, filtering, pagination, search, action buttons, clickable rows, and bulk operations while maintaining a uniform user experience across all modules (Inventory, Customers, Invoices, Purchases, HR, Accounting, Sales, and Settings).

### Goals

- Create a single, reusable `DataTable` component that can be configured for any entity type
- Implement consistent interaction patterns across all modules while allowing module-specific theming
- Provide advanced data management capabilities (sorting, filtering, pagination, search)
- Ensure accessibility compliance with WCAG 2.1 AA standards
- Optimize performance for large datasets (1000+ entities)
- Maintain type safety throughout the implementation

### Non-Goals

- Real-time collaborative editing features
- Advanced data visualization (charts, graphs)
- Custom column layout persistence per user
- Mobile-specific table implementations (responsive design will adapt the same component)

## Architecture

### Component Hierarchy

```
DataTable (Container)
├── TableToolbar
│   ├── SearchInput
│   ├── FilterControls
│   └── CreateButton
├── BulkActionsBar (conditional)
│   ├── SelectionCount
│   ├── BulkDeleteButton
│   ├── BulkExportButton
│   └── DeselectButton
├── TableContent
│   ├── TableHeader
│   │   ├── SelectAllCheckbox
│   │   ├── SortableColumnHeader (multiple)
│   │   └── ActionsColumnHeader
│   └── TableBody
│       └── TableRow (multiple)
│           ├── RowCheckbox
│           ├── DataCell (multiple)
│           └── ActionsCell
│               ├── ViewButton
│               ├── EditButton
│               └── DeleteButton
└── TableFooter
    ├── ResultsCount
    ├── ItemsPerPageSelector
    └── PaginationControls
```

### Data Flow Architecture

```mermaid
graph TD
    A[Page Component] -->|Entity Config| B[DataTable]
    B -->|Fetch Request| C[API Route]
    C -->|Data| B
    B -->|State| D[TableState Hook]
    D -->|Filters| E[Filter System]
    D -->|Sort| F[Sort System]
    D -->|Selection| G[Selection System]
    E -->|Filtered Data| H[Table Renderer]
    F -->|Sorted Data| H
    G -->|Selected IDs| I[Bulk Actions]
    H -->|Display| J[User Interface]
    I -->|Actions| C
```

### State Management Strategy

The table component will use a custom React hook (`useTableState`) to manage all table-related state:

- **Local State**: Sorting, filtering, pagination, selection (using React hooks)
- **Server State**: Entity data (using SWR for caching and revalidation)
- **URL State**: Current page, filters, sort order (using Next.js router for shareable URLs)

This approach avoids the complexity of global state management while providing efficient data fetching and caching.

## Components and Interfaces

### Core DataTable Component

```typescript
interface DataTableProps<T> {
  // Data configuration
  data?: T[]
  columns: ColumnDef<T>[]
  
  // API configuration (alternative to data prop)
  apiEndpoint?: string
  
  // Feature flags
  enableSorting?: boolean
  enableFiltering?: boolean
  enablePagination?: boolean
  enableSelection?: boolean
  enableRowClick?: boolean
  enableExport?: boolean
  
  // Callbacks
  onRowClick?: (row: T) => void
  onDelete?: (id: string) => Promise<void>
  onBulkDelete?: (ids: string[]) => Promise<void>
  onExport?: (ids: string[], format: ExportFormat) => Promise<void>
  
  // Customization
  emptyState?: React.ReactNode
  loadingState?: React.ReactNode
  errorState?: (error: Error) => React.ReactNode
  
  // Module theming
  module?: ModuleName
  
  // Accessibility
  ariaLabel?: string
  ariaDescription?: string
}

interface ColumnDef<T> {
  id: string
  header: string
  accessorKey: keyof T | string
  accessorFn?: (row: T) => any
  cell?: (info: CellContext<T>) => React.ReactNode
  sortable?: boolean
  filterable?: boolean
  filterType?: 'text' | 'select' | 'date' | 'number'
  filterOptions?: Array<{ value: string; label: string }>
  width?: string | number
  align?: 'left' | 'center' | 'right'
  hidden?: boolean
}

interface CellContext<T> {
  row: T
  value: any
  column: ColumnDef<T>
}

type ModuleName = 
  | 'inventory' 
  | 'customers' 
  | 'invoices' 
  | 'purchases' 
  | 'hr' 
  | 'accounting' 
  | 'sales' 
  | 'settings'

type ExportFormat = 'csv' | 'excel' | 'pdf'
```

### TableState Hook

```typescript
interface TableState<T> {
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

function useTableState<T extends { id: string }>(
  config: TableStateConfig<T>
): TableState<T>
```

### Filter System

```typescript
interface FilterConfig {
  type: 'text' | 'select' | 'date' | 'number' | 'boolean'
  field: string
  label: string
  placeholder?: string
  options?: Array<{ value: string; label: string }>
  defaultValue?: any
}

interface FilterSystemProps {
  filters: FilterConfig[]
  values: Record<string, any>
  onChange: (key: string, value: any) => void
  onClear: () => void
}
```

### Action Buttons

```typescript
interface ActionButtonsProps<T> {
  row: T
  onView?: (row: T) => void
  onEdit?: (row: T) => void
  onDelete?: (row: T) => void
  customActions?: Array<{
    icon: React.ComponentType
    label: string
    onClick: (row: T) => void
    variant?: 'default' | 'danger'
  }>
}
```

## Data Models

### Table Configuration Model

Each entity list page will define a table configuration that specifies how data should be displayed and interacted with:

```typescript
interface EntityTableConfig<T> {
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
  emptyStateRenderer?: () => React.ReactNode
  rowIconRenderer?: (row: T) => React.ReactNode
}
```

### Example Configuration (Customers)

```typescript
const customersTableConfig: EntityTableConfig<Customer> = {
  entityName: 'Client',
  entityNamePlural: 'Clients',
  module: 'customers',
  
  listEndpoint: '/api/customers',
  createEndpoint: '/customers/new',
  detailEndpoint: (id) => `/customers/${id}`,
  deleteEndpoint: (id) => `/api/customers/${id}`,
  bulkDeleteEndpoint: '/api/customers/bulk-delete',
  exportEndpoint: '/api/customers/export',
  
  columns: [
    {
      id: 'name',
      header: 'Client',
      accessorKey: 'name',
      sortable: true,
      filterable: true,
      filterType: 'text',
      cell: ({ row }) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{row.name}</p>
            <p className="text-xs text-gray-400">{row.code}</p>
          </div>
        </div>
      ),
    },
    {
      id: 'ice',
      header: 'ICE',
      accessorKey: 'ice',
      sortable: false,
      cell: ({ value }) => (
        <p className="text-sm font-mono text-gray-900">{value || '—'}</p>
      ),
    },
    {
      id: 'contact',
      header: 'Contact',
      accessorFn: (row) => row.email || row.phone,
      sortable: false,
      cell: ({ row }) => (
        <div>
          {row.email && <p className="text-sm text-gray-900">{row.email}</p>}
          {row.phone && <p className="text-xs text-gray-400">{row.phone}</p>}
          {!row.email && !row.phone && <p className="text-sm text-gray-400">—</p>}
        </div>
      ),
    },
    {
      id: 'city',
      header: 'Ville',
      accessorKey: 'city',
      sortable: true,
      filterable: true,
      filterType: 'text',
    },
    {
      id: 'active',
      header: 'Statut',
      accessorKey: 'active',
      sortable: true,
      filterable: true,
      filterType: 'select',
      filterOptions: [
        { value: 'true', label: 'Actif' },
        { value: 'false', label: 'Inactif' },
      ],
      align: 'center',
      cell: ({ value }) => (
        <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${
          value ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
        }`}>
          {value ? 'Actif' : 'Inactif'}
        </span>
      ),
    },
  ],
  
  defaultSort: { field: 'name', direction: 'asc' },
  defaultItemsPerPage: 25,
  
  features: {
    create: true,
    edit: true,
    delete: true,
    bulkDelete: true,
    export: true,
    rowClick: true,
  },
  
  emptyStateRenderer: () => (
    <div className="text-center py-12">
      <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun client</h3>
      <p className="text-gray-500 mb-6">Commencez par créer votre premier client</p>
    </div>
  ),
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property Reflection

After analyzing all acceptance criteria, I've identified several areas of redundancy:

1. **Action Button Properties (2.4, 2.5, 1.5)**: Properties about View and Edit button navigation can be combined into a single property about action button navigation working correctly for all button types.

2. **Hover Behavior (1.2, 2.2, 2.3)**: Properties about action buttons appearing on hover can be combined into one comprehensive property about hover-triggered visibility.

3. **Interactive Element Click Prevention (4.4, 4.5)**: These are duplicate - both test that clicking interactive elements doesn't trigger row navigation.

4. **Consistency Properties (6.1, 6.6, 4.6)**: Multiple properties about consistency can be combined into broader consistency properties.

5. **Empty/Loading/Error States (6.3, 6.4, 6.5)**: These can be combined into a single property about state rendering consistency.

6. **Export Format Support (10.4, 10.5, 10.6)**: These three properties about different export formats can be combined into one property about supporting all required formats.

7. **Bulk Actions Toolbar Elements (5.6, 5.7, 5.8, 10.1)**: Properties about toolbar buttons can be combined into one property about toolbar completeness.

8. **Styling Consistency (1.6, 2.8, 2.9)**: Properties about consistent styling can be combined.

After reflection, I'll write consolidated properties that provide unique validation value without redundancy.

### Property 1: Create Button Presence and Navigation

*For any* entity list page configuration, the DataTable component should display a "Create New" button that navigates to the correct entity creation route when clicked.

**Validates: Requirements 1.1, 1.4**

### Property 2: Action Buttons Visibility on Hover

*For any* table row, when the row is hovered, action buttons (View, Edit, Delete) should become visible with smooth transition, and when not hovered, they should be hidden.

**Validates: Requirements 1.2, 2.2, 2.3**

### Property 3: Action Button Navigation

*For any* entity and action button type (View or Edit), clicking the action button should navigate to the correct entity-specific route.

**Validates: Requirements 1.5, 2.4, 2.5**

### Property 4: Delete Confirmation and Execution

*For any* entity, clicking the Delete action button should trigger a confirmation dialog, and upon confirmation, the entity should be deleted and removed from the table.

**Validates: Requirements 2.6, 2.7**

### Property 5: Sort Cycle Behavior

*For any* sortable column, clicking the column header should cycle through ascending sort, descending sort, and no sort, with appropriate visual indicators displayed for each state.

**Validates: Requirements 3.1, 3.2, 3.3**

### Property 6: Search Filtering

*For any* search query and entity dataset, entering text in the search field should filter the displayed entities to only those matching the query in relevant text fields, with debouncing applied.

**Validates: Requirements 3.4, 3.6, 8.2**

### Property 7: Multiple Filter Combination

*For any* set of multiple filters applied simultaneously, the table should display only entities that match all filter criteria (AND logic).

**Validates: Requirements 3.11**

### Property 8: Pagination Controls and Items Per Page

*For any* entity dataset, the pagination system should display navigation controls and allow users to select items per page (25, 50, 100), with the displayed items updating accordingly.

**Validates: Requirements 3.7, 3.8**

### Property 9: Filtered Count Accuracy

*For any* filter state (including search and dropdown filters), the displayed entity count should exactly match the number of entities that pass all active filters.

**Validates: Requirements 3.9**

### Property 10: Row Click Navigation

*For any* table row, clicking on the row (but not on interactive elements like checkboxes, buttons, or links) should navigate to the entity detail page.

**Validates: Requirements 4.1, 4.4, 4.5**

### Property 11: Select All Behavior

*For any* filtered entity dataset, clicking the "select all" checkbox should select all currently visible/filtered entities, and the selection state should be reflected in individual row checkboxes.

**Validates: Requirements 5.3**

### Property 12: Bulk Actions Toolbar Visibility

*For any* selection state, when one or more entities are selected, the bulk actions toolbar should be visible and display the correct count of selected entities; when no entities are selected, the toolbar should be hidden.

**Validates: Requirements 5.4, 5.5**

### Property 13: Bulk Action Confirmation

*For any* bulk action (delete or export), clicking the action button should display a confirmation dialog before executing the operation.

**Validates: Requirements 5.9**

### Property 14: Bulk Delete Execution

*For any* set of selected entities, confirming bulk delete should remove all selected entities from the table and display a success message.

**Validates: Requirements 5.10**

### Property 15: Deselect Functionality

*For any* selection state with one or more entities selected, clicking the Deselect button should clear all selections and hide the bulk actions toolbar.

**Validates: Requirements 5.8**

### Property 16: Component State Rendering

*For any* data loading state (loading, error, empty), the table component should display the appropriate state-specific UI (skeleton loaders, error message, or empty state).

**Validates: Requirements 6.3, 6.4, 6.5, 8.4**

### Property 17: Module Theming Consistency

*For any* module configuration, the table component should apply module-specific color themes while maintaining identical structure, spacing, and interaction patterns.

**Validates: Requirements 6.1, 6.2, 6.6**

### Property 18: Keyboard Navigation Support

*For any* table state, users should be able to navigate using Tab, Shift+Tab, Arrow keys, Enter, and Escape, with focused rows highlighted and Enter key triggering navigation.

**Validates: Requirements 6.7, 9.1, 9.5, 9.6**

### Property 19: Pagination Strategy for Large Datasets

*For any* entity dataset with more than 100 entities, the table should implement pagination or virtual scrolling, and for datasets with more than 1000 entities, server-side pagination should be used.

**Validates: Requirements 8.1, 8.6**

### Property 20: Virtual Scrolling Efficiency

*For any* table using virtual scrolling, only the currently visible rows should be rendered in the DOM.

**Validates: Requirements 8.7**

### Property 21: Accessibility Attributes

*For any* interactive element in the table (buttons, checkboxes, sortable headers), appropriate ARIA labels and roles should be present.

**Validates: Requirements 9.2**

### Property 22: Screen Reader Announcements

*For any* state change (sort, filter, selection), the change should be announced to screen readers via ARIA live regions.

**Validates: Requirements 9.3, 9.4**

### Property 23: Export Selection Behavior

*For any* export action, if entities are selected, only selected entities should be exported; if no entities are selected, all filtered entities should be exported.

**Validates: Requirements 10.2, 10.3**

### Property 24: Export Format Support

*For any* export action, the application should support exporting data in CSV, Excel, and PDF formats.

**Validates: Requirements 10.4, 10.5, 10.6**

### Property 25: Export Content Accuracy

*For any* export operation, the exported file should include all visible columns and respect the current filter and sort state of the table.

**Validates: Requirements 10.9, 10.10**

### Property 26: Export Completion Feedback

*For any* export operation, upon completion, the application should automatically trigger a file download and display a success message.

**Validates: Requirements 10.8**


## Error Handling

### Error Categories

The table component system will handle four categories of errors:

1. **Data Fetching Errors**: Network failures, API errors, timeout errors
2. **User Action Errors**: Delete failures, export failures, bulk operation failures
3. **Validation Errors**: Invalid filter values, invalid sort parameters
4. **System Errors**: Component rendering errors, state management errors

### Error Handling Strategy

#### Data Fetching Errors

```typescript
interface ErrorState {
  type: 'fetch' | 'action' | 'validation' | 'system'
  message: string
  code?: string
  retryable: boolean
  timestamp: Date
}

// Error display component
function TableErrorState({ error, onRetry }: { error: ErrorState; onRetry: () => void }) {
  return (
    <div className="p-8 text-center">
      <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">
        Erreur de chargement
      </h3>
      <p className="text-gray-600 mb-4">{error.message}</p>
      {error.retryable && (
        <Button onClick={onRetry} variant="primary">
          Réessayer
        </Button>
      )}
    </div>
  )
}
```

**Handling Approach**:
- Display user-friendly error messages in the table area
- Provide retry button for retryable errors
- Log detailed error information to console for debugging
- Maintain last successful data state when possible

#### User Action Errors

```typescript
// Toast notification for action errors
function showActionError(action: string, error: Error) {
  toast.error(`Échec de l'action: ${action}`, {
    description: error.message,
    duration: 5000,
  })
}

// Example usage in delete handler
async function handleDelete(id: string) {
  try {
    await deleteEntity(id)
    toast.success('Entité supprimée avec succès')
    refresh()
  } catch (error) {
    showActionError('suppression', error)
    // Keep UI in current state, don't remove entity from view
  }
}
```

**Handling Approach**:
- Display toast notifications for action failures
- Keep the UI in its current state (don't optimistically update)
- Provide specific error messages based on error type
- Allow users to retry the action

#### Validation Errors

```typescript
// Validation error handling in filter system
function validateFilterValue(filter: FilterConfig, value: any): ValidationResult {
  if (filter.type === 'date' && value && !isValidDate(value)) {
    return { valid: false, error: 'Date invalide' }
  }
  if (filter.type === 'number' && value && isNaN(Number(value))) {
    return { valid: false, error: 'Nombre invalide' }
  }
  return { valid: true }
}
```

**Handling Approach**:
- Validate filter inputs before applying
- Display inline validation errors near the input
- Prevent invalid values from being applied to the table state
- Provide clear guidance on valid input formats

#### System Errors

```typescript
// Error boundary for table component
class TableErrorBoundary extends React.Component<Props, State> {
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Table component error:', error, errorInfo)
    logErrorToService(error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center">
          <AlertTriangle className="w-12 h-12 text-orange-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Erreur système
          </h3>
          <p className="text-gray-600 mb-4">
            Une erreur inattendue s'est produite. Veuillez rafraîchir la page.
          </p>
          <Button onClick={() => window.location.reload()}>
            Rafraîchir la page
          </Button>
        </div>
      )
    }
    return this.props.children
  }
}
```

**Handling Approach**:
- Wrap table component in error boundary
- Display fallback UI for unhandled errors
- Log errors to monitoring service
- Provide page refresh option

### Error Recovery Strategies

1. **Automatic Retry**: For transient network errors, implement exponential backoff retry
2. **Graceful Degradation**: If sorting fails, display unsorted data with a warning
3. **State Preservation**: Maintain user's filter/sort/selection state across errors
4. **Offline Support**: Cache last successful data for offline viewing

### Error Messages

All error messages will be:
- **User-friendly**: Avoid technical jargon
- **Actionable**: Suggest next steps when possible
- **Specific**: Indicate what went wrong
- **Bilingual**: Support French (primary) and English

Example error messages:
- "Impossible de charger les données. Vérifiez votre connexion internet."
- "La suppression a échoué. L'entité est peut-être utilisée ailleurs."
- "L'export a échoué. Le fichier est peut-être trop volumineux."

## Testing Strategy

### Overview

The testing strategy employs a dual approach combining unit tests for specific scenarios and property-based tests for comprehensive coverage of the table component system.

### Unit Testing

Unit tests will focus on:

1. **Component Rendering**: Verify components render correctly with various props
2. **User Interactions**: Test click handlers, keyboard events, hover states
3. **Edge Cases**: Empty states, single item, maximum items
4. **Integration Points**: API calls, navigation, state updates
5. **Accessibility**: ARIA attributes, keyboard navigation, focus management

**Testing Framework**: Vitest + React Testing Library

**Example Unit Tests**:

```typescript
describe('DataTable Component', () => {
  it('should render empty state when no data provided', () => {
    render(<DataTable data={[]} columns={mockColumns} />)
    expect(screen.getByText(/aucun/i)).toBeInTheDocument()
  })

  it('should navigate to create page when create button clicked', async () => {
    const mockPush = vi.fn()
    vi.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush }) }))
    
    render(<DataTable data={mockData} columns={mockColumns} createRoute="/customers/new" />)
    await userEvent.click(screen.getByText(/nouveau/i))
    expect(mockPush).toHaveBeenCalledWith('/customers/new')
  })

  it('should show confirmation dialog when delete button clicked', async () => {
    window.confirm = vi.fn(() => true)
    render(<DataTable data={mockData} columns={mockColumns} />)
    
    const row = screen.getAllByRole('row')[1]
    await userEvent.hover(row)
    await userEvent.click(screen.getByLabelText(/supprimer/i))
    
    expect(window.confirm).toHaveBeenCalled()
  })

  it('should have proper ARIA labels on interactive elements', () => {
    render(<DataTable data={mockData} columns={mockColumns} />)
    expect(screen.getByLabelText(/sélectionner tout/i)).toBeInTheDocument()
    expect(screen.getByRole('searchbox')).toHaveAttribute('aria-label')
  })
})
```

### Property-Based Testing

Property-based tests will verify universal behaviors across all possible inputs using fast-check library.

**Testing Framework**: Vitest + fast-check

**Configuration**: Minimum 100 iterations per property test

**Property Test Examples**:

```typescript
import fc from 'fast-check'

describe('DataTable Properties', () => {
  /**
   * Feature: interactive-tables-and-actions, Property 1: Create Button Presence and Navigation
   * For any entity list page configuration, the DataTable component should display 
   * a "Create New" button that navigates to the correct entity creation route when clicked.
   */
  it('should always display create button that navigates correctly', () => {
    fc.assert(
      fc.property(
        fc.record({
          entityName: fc.string({ minLength: 1 }),
          createRoute: fc.webPath(),
          data: fc.array(fc.record({ id: fc.uuid() })),
        }),
        (config) => {
          const { container } = render(
            <DataTable
              data={config.data}
              columns={mockColumns}
              createRoute={config.createRoute}
              entityName={config.entityName}
            />
          )
          
          const createButton = screen.getByRole('link', { name: new RegExp(config.entityName, 'i') })
          expect(createButton).toBeInTheDocument()
          expect(createButton).toHaveAttribute('href', config.createRoute)
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Feature: interactive-tables-and-actions, Property 5: Sort Cycle Behavior
   * For any sortable column, clicking the column header should cycle through 
   * ascending sort, descending sort, and no sort.
   */
  it('should cycle through sort states for any sortable column', async () => {
    fc.assert(
      fc.property(
        fc.record({
          columnId: fc.string({ minLength: 1 }),
          data: fc.array(fc.record({ id: fc.uuid(), value: fc.integer() }), { minLength: 2 }),
        }),
        async (config) => {
          const columns = [{
            id: config.columnId,
            header: config.columnId,
            accessorKey: 'value',
            sortable: true,
          }]
          
          render(<DataTable data={config.data} columns={columns} />)
          const header = screen.getByText(config.columnId)
          
          // First click: ascending
          await userEvent.click(header)
          expect(screen.getByTestId('sort-indicator')).toHaveAttribute('data-direction', 'asc')
          
          // Second click: descending
          await userEvent.click(header)
          expect(screen.getByTestId('sort-indicator')).toHaveAttribute('data-direction', 'desc')
          
          // Third click: no sort
          await userEvent.click(header)
          expect(screen.queryByTestId('sort-indicator')).not.toBeInTheDocument()
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Feature: interactive-tables-and-actions, Property 7: Multiple Filter Combination
   * For any set of multiple filters applied simultaneously, the table should display 
   * only entities that match all filter criteria (AND logic).
   */
  it('should combine multiple filters with AND logic', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              status: fc.constantFrom('active', 'inactive', 'pending'),
              category: fc.constantFrom('A', 'B', 'C'),
              value: fc.integer({ min: 0, max: 100 }),
            }),
            { minLength: 10 }
          ),
          statusFilter: fc.constantFrom('active', 'inactive', 'pending'),
          categoryFilter: fc.constantFrom('A', 'B', 'C'),
        }),
        (config) => {
          const columns = [
            { id: 'status', header: 'Status', accessorKey: 'status', filterable: true },
            { id: 'category', header: 'Category', accessorKey: 'category', filterable: true },
          ]
          
          render(<DataTable data={config.data} columns={columns} />)
          
          // Apply both filters
          const statusSelect = screen.getByLabelText(/status/i)
          const categorySelect = screen.getByLabelText(/category/i)
          
          userEvent.selectOptions(statusSelect, config.statusFilter)
          userEvent.selectOptions(categorySelect, config.categoryFilter)
          
          // Verify only matching entities are displayed
          const expectedCount = config.data.filter(
            item => item.status === config.statusFilter && item.category === config.categoryFilter
          ).length
          
          const displayedRows = screen.getAllByRole('row').length - 1 // Exclude header
          expect(displayedRows).toBe(expectedCount)
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Feature: interactive-tables-and-actions, Property 9: Filtered Count Accuracy
   * For any filter state, the displayed entity count should exactly match 
   * the number of entities that pass all active filters.
   */
  it('should display accurate count for any filter state', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1 }),
              active: fc.boolean(),
            }),
            { minLength: 5, maxLength: 50 }
          ),
          searchQuery: fc.string(),
          activeFilter: fc.boolean(),
        }),
        (config) => {
          render(<DataTable data={config.data} columns={mockColumns} />)
          
          // Apply filters
          if (config.searchQuery) {
            const searchInput = screen.getByRole('searchbox')
            userEvent.type(searchInput, config.searchQuery)
          }
          
          const activeSelect = screen.getByLabelText(/statut/i)
          userEvent.selectOptions(activeSelect, String(config.activeFilter))
          
          // Calculate expected count
          const expectedCount = config.data.filter(item => {
            const matchesSearch = !config.searchQuery || 
              item.name.toLowerCase().includes(config.searchQuery.toLowerCase())
            const matchesActive = item.active === config.activeFilter
            return matchesSearch && matchesActive
          }).length
          
          // Verify displayed count
          const countText = screen.getByText(new RegExp(`${expectedCount}.*entité`, 'i'))
          expect(countText).toBeInTheDocument()
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Feature: interactive-tables-and-actions, Property 10: Row Click Navigation
   * For any table row, clicking on the row (but not on interactive elements) 
   * should navigate to the entity detail page.
   */
  it('should navigate on row click but not on interactive elements', async () => {
    fc.assert(
      fc.property(
        fc.record({
          entity: fc.record({
            id: fc.uuid(),
            name: fc.string({ minLength: 1 }),
          }),
        }),
        async (config) => {
          const mockPush = vi.fn()
          vi.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush }) }))
          
          render(<DataTable data={[config.entity]} columns={mockColumns} />)
          
          const row = screen.getAllByRole('row')[1]
          const checkbox = within(row).getByRole('checkbox')
          
          // Click on checkbox should NOT navigate
          await userEvent.click(checkbox)
          expect(mockPush).not.toHaveBeenCalled()
          
          // Click on row should navigate
          await userEvent.click(row)
          expect(mockPush).toHaveBeenCalledWith(expect.stringContaining(config.entity.id))
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Feature: interactive-tables-and-actions, Property 11: Select All Behavior
   * For any filtered entity dataset, clicking the "select all" checkbox should 
   * select all currently visible/filtered entities.
   */
  it('should select all visible entities when select all is clicked', async () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              active: fc.boolean(),
            }),
            { minLength: 5, maxLength: 20 }
          ),
          filterActive: fc.boolean(),
        }),
        async (config) => {
          render(<DataTable data={config.data} columns={mockColumns} />)
          
          // Apply filter
          const activeSelect = screen.getByLabelText(/statut/i)
          await userEvent.selectOptions(activeSelect, String(config.filterActive))
          
          // Count visible entities
          const visibleCount = config.data.filter(item => item.active === config.filterActive).length
          
          // Click select all
          const selectAllCheckbox = screen.getByLabelText(/sélectionner tout/i)
          await userEvent.click(selectAllCheckbox)
          
          // Verify all visible checkboxes are checked
          const checkedBoxes = screen.getAllByRole('checkbox', { checked: true })
          expect(checkedBoxes.length).toBe(visibleCount + 1) // +1 for select all checkbox
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Feature: interactive-tables-and-actions, Property 23: Export Selection Behavior
   * For any export action, if entities are selected, only selected entities should be exported;
   * if no entities are selected, all filtered entities should be exported.
   */
  it('should export selected entities or all filtered entities', async () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({ id: fc.uuid(), name: fc.string() }),
            { minLength: 5, maxLength: 20 }
          ),
          selectCount: fc.integer({ min: 0, max: 5 }),
        }),
        async (config) => {
          const mockExport = vi.fn()
          render(
            <DataTable 
              data={config.data} 
              columns={mockColumns}
              onExport={mockExport}
            />
          )
          
          // Select some entities
          if (config.selectCount > 0) {
            const checkboxes = screen.getAllByRole('checkbox').slice(1, config.selectCount + 1)
            for (const checkbox of checkboxes) {
              await userEvent.click(checkbox)
            }
          }
          
          // Click export
          const exportButton = screen.getByText(/exporter/i)
          await userEvent.click(exportButton)
          
          // Verify correct entities are exported
          const expectedIds = config.selectCount > 0
            ? config.data.slice(0, config.selectCount).map(e => e.id)
            : config.data.map(e => e.id)
          
          expect(mockExport).toHaveBeenCalledWith(
            expect.arrayContaining(expectedIds),
            expect.any(String)
          )
        }
      ),
      { numRuns: 100 }
    )
  })
})
```

### Integration Testing

Integration tests will verify:

1. **API Integration**: Table component correctly fetches and displays data from API routes
2. **Navigation Integration**: Clicking actions correctly navigates using Next.js router
3. **State Persistence**: Filter/sort state persists across navigation
4. **Module Integration**: Table works correctly in all module contexts

**Example Integration Test**:

```typescript
describe('DataTable API Integration', () => {
  it('should fetch and display customer data from API', async () => {
    // Mock API response
    server.use(
      rest.get('/api/customers', (req, res, ctx) => {
        return res(ctx.json({ data: mockCustomers }))
      })
    )
    
    render(<CustomersPage />)
    
    // Wait for data to load
    await waitFor(() => {
      expect(screen.getByText(mockCustomers[0].name)).toBeInTheDocument()
    })
    
    // Verify all customers are displayed
    mockCustomers.forEach(customer => {
      expect(screen.getByText(customer.name)).toBeInTheDocument()
    })
  })
})
```

### Accessibility Testing

Accessibility tests will verify WCAG 2.1 AA compliance:

1. **Keyboard Navigation**: All functionality accessible via keyboard
2. **Screen Reader Support**: Proper ARIA labels and announcements
3. **Focus Management**: Focus indicators and logical tab order
4. **Color Contrast**: Sufficient contrast ratios for all text

**Testing Tools**: 
- axe-core for automated accessibility testing
- Manual testing with screen readers (NVDA, JAWS)

**Example Accessibility Test**:

```typescript
import { axe, toHaveNoViolations } from 'jest-axe'

expect.extend(toHaveNoViolations)

describe('DataTable Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(<DataTable data={mockData} columns={mockColumns} />)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('should support keyboard navigation', async () => {
    render(<DataTable data={mockData} columns={mockColumns} />)
    
    const firstRow = screen.getAllByRole('row')[1]
    firstRow.focus()
    
    // Tab should move to next interactive element
    await userEvent.tab()
    expect(screen.getByRole('checkbox')).toHaveFocus()
    
    // Arrow down should move to next row
    await userEvent.keyboard('{ArrowDown}')
    const secondRow = screen.getAllByRole('row')[2]
    expect(secondRow).toHaveFocus()
  })
})
```

### Performance Testing

Performance tests will verify:

1. **Render Performance**: Table renders within acceptable time for large datasets
2. **Memory Usage**: No memory leaks during filtering/sorting operations
3. **Virtual Scrolling**: Only visible rows are rendered
4. **Debouncing**: Search input is properly debounced

**Example Performance Test**:

```typescript
describe('DataTable Performance', () => {
  it('should render large dataset within 1 second', async () => {
    const largeDataset = Array.from({ length: 1000 }, (_, i) => ({
      id: `id-${i}`,
      name: `Entity ${i}`,
      value: i,
    }))
    
    const startTime = performance.now()
    render(<DataTable data={largeDataset} columns={mockColumns} />)
    const endTime = performance.now()
    
    expect(endTime - startTime).toBeLessThan(1000)
  })

  it('should only render visible rows with virtual scrolling', () => {
    const largeDataset = Array.from({ length: 1000 }, (_, i) => ({
      id: `id-${i}`,
      name: `Entity ${i}`,
    }))
    
    const { container } = render(
      <DataTable data={largeDataset} columns={mockColumns} enableVirtualScrolling />
    )
    
    // Should render approximately viewport height worth of rows (e.g., 20-30)
    const renderedRows = container.querySelectorAll('[data-row]')
    expect(renderedRows.length).toBeLessThan(50)
    expect(renderedRows.length).toBeGreaterThan(10)
  })
})
```

### Test Coverage Goals

- **Unit Test Coverage**: Minimum 80% code coverage
- **Property Test Coverage**: All 26 correctness properties implemented
- **Integration Test Coverage**: All API endpoints and navigation flows
- **Accessibility Test Coverage**: All interactive components tested with axe-core

### Continuous Integration

All tests will run automatically on:
- Every pull request
- Every commit to main branch
- Nightly builds for extended property test runs (1000+ iterations)

Failed tests will block merging to main branch.

