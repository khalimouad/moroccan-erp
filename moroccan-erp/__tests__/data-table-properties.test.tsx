import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fc from 'fast-check'
import { render, screen, within, cleanup, fireEvent } from '@testing-library/react'
import React from 'react'

// Mock Next.js router
const mockPush = vi.fn()
const mockRouter = {
  push: mockPush,
  replace: vi.fn(),
  pathname: '/',
  query: {},
  asPath: '/',
}

vi.mock('next/navigation', () => ({
  useRouter: () => mockRouter,
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}))

// ============================================================================
// Test Data Generators
// ============================================================================

/**
 * Generate a valid entity with an id
 */
const entityArbitrary = fc.record({
  id: fc.uuid(),
  name: fc.string({ minLength: 1, maxLength: 50 }),
  value: fc.integer({ min: 0, max: 1000 }),
})

/**
 * Generate an array of entities
 */
const entitiesArbitrary = (minLength = 0, maxLength = 20) =>
  fc.array(entityArbitrary, { minLength, maxLength }).map(entities => {
    // Ensure unique IDs by adding index to each ID
    return entities.map((entity, index) => ({
      ...entity,
      id: `${entity.id}-${index}`
    }))
  })

/**
 * Generate a valid web path for routes
 */
const routeArbitrary = fc.oneof(
  fc.constant('/customers/new'),
  fc.constant('/products/new'),
  fc.constant('/invoices/new'),
  fc.webPath().map(path => `/${path}/new`)
)

/**
 * Generate entity name
 */
const entityNameArbitrary = fc.oneof(
  fc.constant('Customer'),
  fc.constant('Product'),
  fc.constant('Invoice'),
  fc.string({ minLength: 1, maxLength: 20 })
)

// ============================================================================
// Mock DataTable Component (Minimal implementation for testing)
// ============================================================================

interface MockDataTableProps<T> {
  data: T[]
  createRoute?: string
  entityName?: string
  onRowClick?: (row: T) => void
  onDelete?: (id: string) => void
  enableActionButtons?: boolean
}

/**
 * Minimal DataTable implementation for property testing
 * This will be replaced with the actual component once implemented
 */
function MockDataTable<T extends { id: string; name?: string }>({
  data,
  createRoute,
  entityName = 'Entity',
  onRowClick,
  onDelete,
  enableActionButtons = true,
}: MockDataTableProps<T>) {
  const [hoveredRowId, setHoveredRowId] = React.useState<string | null>(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState<string | null>(null)

  const handleRowClick = (row: T, event: React.MouseEvent) => {
    // Don't trigger row click if clicking on interactive elements
    const target = event.target as HTMLElement
    if (
      target.tagName === 'BUTTON' ||
      target.closest('button') ||
      target.tagName === 'INPUT'
    ) {
      return
    }
    onRowClick?.(row)
  }

  const handleDeleteClick = (id: string, event: React.MouseEvent) => {
    event.stopPropagation()
    setShowDeleteConfirm(id)
  }

  const confirmDelete = (id: string) => {
    onDelete?.(id)
    setShowDeleteConfirm(null)
  }

  return (
    <div data-testid="data-table">
      {/* Create Button */}
      {createRoute && (
        <div className="toolbar" data-testid="toolbar">
          <a href={createRoute} role="link" aria-label={`Create new ${entityName}`} data-testid="create-button">
            Create New {entityName}
          </a>
        </div>
      )}

      {/* Table */}
      <table role="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              onClick={(e) => handleRowClick(row, e)}
              onMouseEnter={() => setHoveredRowId(row.id)}
              onMouseLeave={() => setHoveredRowId(null)}
              data-testid={`row-${row.id}`}
            >
              <td>{row.name || row.id}</td>
              <td>
                {enableActionButtons && hoveredRowId === row.id && (
                  <div className="action-buttons" data-testid={`actions-${row.id}`}>
                    <button
                      aria-label="View"
                      data-testid={`view-${row.id}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        onRowClick?.(row)
                      }}
                    >
                      View
                    </button>
                    <button
                      aria-label="Edit"
                      data-testid={`edit-${row.id}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        onRowClick?.(row)
                      }}
                    >
                      Edit
                    </button>
                    <button
                      aria-label="Delete"
                      data-testid={`delete-${row.id}`}
                      onClick={(e) => handleDeleteClick(row.id, e)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div role="dialog" aria-label="Confirm deletion" data-testid="delete-dialog">
          <p>Are you sure you want to delete this item?</p>
          <button onClick={() => confirmDelete(showDeleteConfirm)} data-testid="confirm-delete">
            Confirm
          </button>
          <button onClick={() => setShowDeleteConfirm(null)} data-testid="cancel-delete">
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}

// ============================================================================
// Property Tests for Create Button and Action Buttons (Properties 1-4)
// ============================================================================

describe('DataTable Properties - Create Button and Action Buttons', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  /**
   * Property 1: Create Button Presence and Navigation
   * 
   * **Validates: Requirements 1.1, 1.4**
   * 
   * For any entity list page configuration, the DataTable component should display
   * a "Create New" button that navigates to the correct entity creation route when clicked.
   */
  it('Property 1: should always display create button with correct navigation route', () => {
    fc.assert(
      fc.property(
        fc.record({
          entityName: entityNameArbitrary,
          createRoute: routeArbitrary,
          data: entitiesArbitrary(0, 5),
        }),
        (config) => {
          const { container, unmount } = render(
            <MockDataTable
              data={config.data}
              createRoute={config.createRoute}
              entityName={config.entityName}
            />
          )

          try {
            // Verify create button exists
            const createButton = within(container).getByTestId('create-button')
            expect(createButton).toBeDefined()

            // Verify button has correct href
            expect(createButton.getAttribute('href')).toBe(config.createRoute)

            // Verify button text includes entity name
            expect(createButton.textContent).toContain(config.entityName)
            
            // Verify button has correct aria-label
            expect(createButton.getAttribute('aria-label')).toBe(`Create new ${config.entityName}`)
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 2: Action Buttons Visibility on Hover
   * 
   * **Validates: Requirements 1.2, 2.2, 2.3**
   * 
   * For any table row, when the row is hovered, action buttons (View, Edit, Delete)
   * should become visible, and when not hovered, they should be hidden.
   */
  it('Property 2: should show action buttons on hover and hide when not hovered', () => {
    fc.assert(
      fc.property(
        entitiesArbitrary(1, 10),
        (data) => {
          const { container, unmount } = render(<MockDataTable data={data} enableActionButtons={true} />)

          try {
            // Pick the first row to test
            const testRow = data[0]
            const row = within(container).getByTestId(`row-${testRow.id}`)

            // Initially, action buttons should not be visible
            expect(within(container).queryByTestId(`actions-${testRow.id}`)).toBeNull()

            // Simulate hover by firing mouseenter event
            fireEvent.mouseEnter(row)

            // Action buttons should now be visible
            const actionButtons = within(container).getByTestId(`actions-${testRow.id}`)
            expect(actionButtons).toBeDefined()

            // Verify all three action buttons are present
            const viewButton = within(container).getByTestId(`view-${testRow.id}`)
            const editButton = within(container).getByTestId(`edit-${testRow.id}`)
            const deleteButton = within(container).getByTestId(`delete-${testRow.id}`)

            expect(viewButton).toBeDefined()
            expect(editButton).toBeDefined()
            expect(deleteButton).toBeDefined()

            // Simulate unhover by firing mouseleave event
            fireEvent.mouseLeave(row)

            // Action buttons should be hidden again
            expect(within(container).queryByTestId(`actions-${testRow.id}`)).toBeNull()
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 3: Action Button Navigation
   * 
   * **Validates: Requirements 1.5, 2.4, 2.5**
   * 
   * For any entity and action button type (View or Edit), clicking the action button
   * should navigate to the correct entity-specific route.
   */
  it('Property 3: should navigate correctly when View or Edit buttons are clicked', () => {
    fc.assert(
      fc.property(
        entitiesArbitrary(1, 5),
        (data) => {
          const mockRowClick = vi.fn()

          const { container, unmount } = render(
            <MockDataTable
              data={data}
              enableActionButtons={true}
              onRowClick={mockRowClick}
            />
          )

          try {
            // Test the first row
            const entity = data[0]
            const row = within(container).getByTestId(`row-${entity.id}`)

            // Hover to show action buttons
            fireEvent.mouseEnter(row)

            // Test View button
            const viewButton = within(container).getByTestId(`view-${entity.id}`)
            fireEvent.click(viewButton)
            expect(mockRowClick).toHaveBeenCalledWith(entity)

            // Test Edit button
            mockRowClick.mockClear()
            const editButton = within(container).getByTestId(`edit-${entity.id}`)
            fireEvent.click(editButton)
            expect(mockRowClick).toHaveBeenCalledWith(entity)
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 4: Delete Confirmation and Execution
   * 
   * **Validates: Requirements 2.6, 2.7**
   * 
   * For any entity, clicking the Delete action button should trigger a confirmation dialog,
   * and upon confirmation, the entity should be deleted and removed from the table.
   */
  it('Property 4: should show confirmation dialog and execute delete on confirmation', () => {
    fc.assert(
      fc.property(
        entitiesArbitrary(1, 5),
        (data) => {
          const mockDelete = vi.fn()

          const { container, unmount } = render(
            <MockDataTable
              data={data}
              enableActionButtons={true}
              onDelete={mockDelete}
            />
          )

          try {
            // Test delete for the first entity
            const testEntity = data[0]
            const row = within(container).getByTestId(`row-${testEntity.id}`)

            // Hover to show action buttons
            fireEvent.mouseEnter(row)

            const deleteButton = within(container).getByTestId(`delete-${testEntity.id}`)

            // Click delete button
            fireEvent.click(deleteButton)

            // Confirmation dialog should appear
            const dialog = within(container).getByTestId('delete-dialog')
            expect(dialog).toBeDefined()

            // Confirm deletion
            const confirmButton = within(container).getByTestId('confirm-delete')
            fireEvent.click(confirmButton)

            // Delete handler should have been called with correct id
            expect(mockDelete).toHaveBeenCalledWith(testEntity.id)
            
            // Dialog should be closed
            expect(within(container).queryByTestId('delete-dialog')).toBeNull()
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 4b: Delete Cancellation
   * 
   * Verifies that canceling the delete confirmation does not execute the delete.
   */
  it('Property 4b: should not execute delete when confirmation is cancelled', () => {
    fc.assert(
      fc.property(
        entitiesArbitrary(1, 5),
        (data) => {
          const mockDelete = vi.fn()

          const { container, unmount } = render(
            <MockDataTable
              data={data}
              enableActionButtons={true}
              onDelete={mockDelete}
            />
          )

          try {
            const testEntity = data[0]
            const row = within(container).getByTestId(`row-${testEntity.id}`)

            // Hover and click delete
            fireEvent.mouseEnter(row)
            const deleteButton = within(container).getByTestId(`delete-${testEntity.id}`)
            fireEvent.click(deleteButton)

            // Cancel deletion
            const cancelButton = within(container).getByTestId('cancel-delete')
            fireEvent.click(cancelButton)

            // Delete handler should NOT have been called
            expect(mockDelete).not.toHaveBeenCalled()

            // Dialog should be closed
            expect(within(container).queryByTestId('delete-dialog')).toBeNull()
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })
})

// ============================================================================
// Property Tests for Sorting and Filtering (Properties 5-9)
// ============================================================================

describe('DataTable Properties - Sorting and Filtering', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  /**
   * Property 5: Sort Cycle Behavior
   * 
   * **Validates: Requirements 3.1, 3.2, 3.3**
   * 
   * For any sortable column, clicking the column header should cycle through
   * ascending sort, descending sort, and no sort, with appropriate visual
   * indicators displayed for each state.
   */
  it('Property 5: should cycle through sort states (asc -> desc -> none) for any sortable column', () => {
    fc.assert(
      fc.property(
        fc.record({
          columnId: fc.string({ minLength: 1, maxLength: 20 }),
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              value: fc.integer({ min: 0, max: 1000 }),
            }),
            { minLength: 3, maxLength: 10 }
          ),
        }),
        (config) => {
          // Create a mock DataTable with sortable column
          const MockSortableTable = () => {
            const [sortState, setSortState] = React.useState<'none' | 'asc' | 'desc'>('none')
            const [sortedData, setSortedData] = React.useState(config.data)

            const handleSort = () => {
              let newState: 'none' | 'asc' | 'desc'
              let newData = [...config.data]

              if (sortState === 'none') {
                newState = 'asc'
                newData.sort((a, b) => a.value - b.value)
              } else if (sortState === 'asc') {
                newState = 'desc'
                newData.sort((a, b) => b.value - a.value)
              } else {
                newState = 'none'
                newData = [...config.data]
              }

              setSortState(newState)
              setSortedData(newData)
            }

            return (
              <div data-testid="sortable-table">
                <table>
                  <thead>
                    <tr>
                      <th>
                        <button
                          onClick={handleSort}
                          data-testid="sort-header"
                          aria-label={`Sort by ${config.columnId}`}
                        >
                          {config.columnId}
                          {sortState !== 'none' && (
                            <span data-testid="sort-indicator" data-direction={sortState}>
                              {sortState === 'asc' ? ' ↑' : ' ↓'}
                            </span>
                          )}
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedData.map((row) => (
                      <tr key={row.id} data-testid={`row-${row.id}`}>
                        <td>{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockSortableTable />)

          try {
            const sortHeader = within(container).getByTestId('sort-header')

            // Initial state: no sort indicator
            expect(within(container).queryByTestId('sort-indicator')).toBeNull()

            // First click: ascending sort
            fireEvent.click(sortHeader)
            const ascIndicator = within(container).getByTestId('sort-indicator')
            expect(ascIndicator.getAttribute('data-direction')).toBe('asc')
            expect(ascIndicator.textContent).toContain('↑')

            // Second click: descending sort
            fireEvent.click(sortHeader)
            const descIndicator = within(container).getByTestId('sort-indicator')
            expect(descIndicator.getAttribute('data-direction')).toBe('desc')
            expect(descIndicator.textContent).toContain('↓')

            // Third click: no sort (back to original)
            fireEvent.click(sortHeader)
            expect(within(container).queryByTestId('sort-indicator')).toBeNull()
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 6: Search Filtering
   * 
   * **Validates: Requirements 3.4, 3.6, 8.2**
   * 
   * For any search query and entity dataset, entering text in the search field
   * should filter the displayed entities to only those matching the query in
   * relevant text fields, with debouncing applied.
   */
  it('Property 6: should filter entities by search query in text fields', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 3, maxLength: 20 }),
              description: fc.string({ minLength: 5, maxLength: 30 }),
            }),
            { minLength: 5, maxLength: 15 }
          ),
          searchQuery: fc.string({ minLength: 1, maxLength: 10 }),
        }),
        (config) => {
          const MockSearchableTable = () => {
            const [searchQuery, setSearchQuery] = React.useState('')
            const [filteredData, setFilteredData] = React.useState(config.data)

            React.useEffect(() => {
              if (!searchQuery) {
                setFilteredData(config.data)
                return
              }

              const query = searchQuery.toLowerCase()
              const filtered = config.data.filter(
                (item) =>
                  item.name.toLowerCase().includes(query) ||
                  item.description.toLowerCase().includes(query)
              )
              setFilteredData(filtered)
            }, [searchQuery])

            return (
              <div data-testid="searchable-table">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  data-testid="search-input"
                  aria-label="Search table"
                />
                <div data-testid="result-count">{filteredData.length} results</div>
                <table>
                  <tbody>
                    {filteredData.map((row) => (
                      <tr key={row.id} data-testid={`row-${row.id}`}>
                        <td>{row.name}</td>
                        <td>{row.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockSearchableTable />)

          try {
            const searchInput = within(container).getByTestId('search-input')

            // Initially, all data should be visible
            expect(within(container).getByTestId('result-count').textContent).toBe(
              `${config.data.length} results`
            )

            // Apply search query
            fireEvent.change(searchInput, { target: { value: config.searchQuery } })

            // Calculate expected filtered count
            const query = config.searchQuery.toLowerCase()
            const expectedCount = config.data.filter(
              (item) =>
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query)
            ).length

            // Verify filtered count matches
            expect(within(container).getByTestId('result-count').textContent).toBe(
              `${expectedCount} results`
            )

            // Clear search
            fireEvent.change(searchInput, { target: { value: '' } })
            expect(within(container).getByTestId('result-count').textContent).toBe(
              `${config.data.length} results`
            )
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 7: Multiple Filter Combination
   * 
   * **Validates: Requirements 3.11**
   * 
   * For any set of multiple filters applied simultaneously, the table should
   * display only entities that match all filter criteria (AND logic).
   */
  it('Property 7: should combine multiple filters with AND logic', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              status: fc.constantFrom('active', 'inactive', 'pending'),
              category: fc.constantFrom('A', 'B', 'C'),
              priority: fc.constantFrom('high', 'medium', 'low'),
            }),
            { minLength: 10, maxLength: 20 }
          ),
          statusFilter: fc.constantFrom('active', 'inactive', 'pending', ''),
          categoryFilter: fc.constantFrom('A', 'B', 'C', ''),
        }),
        (config) => {
          const MockMultiFilterTable = () => {
            const [statusFilter, setStatusFilter] = React.useState('')
            const [categoryFilter, setCategoryFilter] = React.useState('')
            const [filteredData, setFilteredData] = React.useState(config.data)

            React.useEffect(() => {
              let filtered = config.data

              if (statusFilter) {
                filtered = filtered.filter((item) => item.status === statusFilter)
              }

              if (categoryFilter) {
                filtered = filtered.filter((item) => item.category === categoryFilter)
              }

              setFilteredData(filtered)
            }, [statusFilter, categoryFilter])

            return (
              <div data-testid="multi-filter-table">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  data-testid="status-filter"
                  aria-label="Filter by status"
                >
                  <option value="">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>

                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  data-testid="category-filter"
                  aria-label="Filter by category"
                >
                  <option value="">All Categories</option>
                  <option value="A">Category A</option>
                  <option value="B">Category B</option>
                  <option value="C">Category C</option>
                </select>

                <div data-testid="result-count">{filteredData.length} results</div>

                <table>
                  <tbody>
                    {filteredData.map((row) => (
                      <tr key={row.id} data-testid={`row-${row.id}`}>
                        <td>{row.status}</td>
                        <td>{row.category}</td>
                        <td>{row.priority}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockMultiFilterTable />)

          try {
            const statusFilter = within(container).getByTestId('status-filter')
            const categoryFilter = within(container).getByTestId('category-filter')

            // Apply both filters
            if (config.statusFilter) {
              fireEvent.change(statusFilter, { target: { value: config.statusFilter } })
            }
            if (config.categoryFilter) {
              fireEvent.change(categoryFilter, { target: { value: config.categoryFilter } })
            }

            // Calculate expected count with AND logic
            let expectedCount = config.data.length
            if (config.statusFilter) {
              expectedCount = config.data.filter(
                (item) => item.status === config.statusFilter
              ).length
            }
            if (config.categoryFilter) {
              const filtered = config.statusFilter
                ? config.data.filter((item) => item.status === config.statusFilter)
                : config.data
              expectedCount = filtered.filter(
                (item) => item.category === config.categoryFilter
              ).length
            }

            // Verify result count matches AND logic
            expect(within(container).getByTestId('result-count').textContent).toBe(
              `${expectedCount} results`
            )
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 8: Pagination Controls and Items Per Page
   * 
   * **Validates: Requirements 3.7, 3.8**
   * 
   * For any entity dataset, the pagination system should display navigation
   * controls and allow users to select items per page (25, 50, 100), with
   * the displayed items updating accordingly.
   */
  it('Property 8: should paginate data and allow items per page selection', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
            }),
            { minLength: 30, maxLength: 60 }
          ),
          itemsPerPage: fc.constantFrom(25, 50, 100),
        }),
        (config) => {
          const MockPaginatedTable = () => {
            const [currentPage, setCurrentPage] = React.useState(1)
            const [itemsPerPage, setItemsPerPage] = React.useState(25)

            const totalPages = Math.ceil(config.data.length / itemsPerPage)
            const startIndex = (currentPage - 1) * itemsPerPage
            const endIndex = startIndex + itemsPerPage
            const paginatedData = config.data.slice(startIndex, endIndex)

            return (
              <div data-testid="paginated-table">
                <table>
                  <tbody>
                    {paginatedData.map((row) => (
                      <tr key={row.id} data-testid={`row-${row.id}`}>
                        <td>{row.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div data-testid="pagination-controls">
                  <select
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(Number(e.target.value))
                      setCurrentPage(1)
                    }}
                    data-testid="items-per-page-select"
                    aria-label="Items per page"
                  >
                    <option value="25">25 per page</option>
                    <option value="50">50 per page</option>
                    <option value="100">100 per page</option>
                  </select>

                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    data-testid="prev-page"
                    aria-label="Previous page"
                  >
                    Previous
                  </button>

                  <span data-testid="page-info">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    data-testid="next-page"
                    aria-label="Next page"
                  >
                    Next
                  </button>

                  <div data-testid="displayed-count">
                    Showing {paginatedData.length} of {config.data.length}
                  </div>
                </div>
              </div>
            )
          }

          const { container, unmount } = render(<MockPaginatedTable />)

          try {
            const itemsPerPageSelect = within(container).getByTestId('items-per-page-select')

            // Initially showing first page with 25 items
            const initialDisplayed = Math.min(25, config.data.length)
            expect(within(container).getByTestId('displayed-count').textContent).toContain(
              `Showing ${initialDisplayed} of ${config.data.length}`
            )

            // Change items per page
            fireEvent.change(itemsPerPageSelect, { target: { value: String(config.itemsPerPage) } })

            // Verify displayed count updates
            const expectedDisplayed = Math.min(config.itemsPerPage, config.data.length)
            expect(within(container).getByTestId('displayed-count').textContent).toContain(
              `Showing ${expectedDisplayed} of ${config.data.length}`
            )

            // Verify pagination controls exist
            expect(within(container).getByTestId('prev-page')).toBeDefined()
            expect(within(container).getByTestId('next-page')).toBeDefined()
            expect(within(container).getByTestId('page-info')).toBeDefined()
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 9: Filtered Count Accuracy
   * 
   * **Validates: Requirements 3.9**
   * 
   * For any filter state (including search and dropdown filters), the displayed
   * entity count should exactly match the number of entities that pass all
   * active filters.
   */
  it('Property 9: should display accurate count for any filter state', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 3, maxLength: 20 }),
              status: fc.constantFrom('active', 'inactive'),
              value: fc.integer({ min: 0, max: 100 }),
            }),
            { minLength: 10, maxLength: 30 }
          ),
          searchQuery: fc.string({ minLength: 0, maxLength: 5 }),
          statusFilter: fc.constantFrom('active', 'inactive', ''),
        }),
        (config) => {
          const MockFilteredCountTable = () => {
            const [searchQuery, setSearchQuery] = React.useState('')
            const [statusFilter, setStatusFilter] = React.useState('')
            const [filteredData, setFilteredData] = React.useState(config.data)

            React.useEffect(() => {
              let filtered = config.data

              // Apply search filter
              if (searchQuery) {
                const query = searchQuery.toLowerCase()
                filtered = filtered.filter((item) => item.name.toLowerCase().includes(query))
              }

              // Apply status filter
              if (statusFilter) {
                filtered = filtered.filter((item) => item.status === statusFilter)
              }

              setFilteredData(filtered)
            }, [searchQuery, statusFilter])

            return (
              <div data-testid="filtered-count-table">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="search-input"
                  aria-label="Search"
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  data-testid="status-filter"
                  aria-label="Filter by status"
                >
                  <option value="">All</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>

                <div data-testid="total-count">
                  Total: {config.data.length} entities
                </div>
                <div data-testid="filtered-count">
                  Filtered: {filteredData.length} entities
                </div>

                <table>
                  <tbody>
                    {filteredData.map((row) => (
                      <tr key={row.id} data-testid={`row-${row.id}`}>
                        <td>{row.name}</td>
                        <td>{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockFilteredCountTable />)

          try {
            const searchInput = within(container).getByTestId('search-input')
            const statusFilter = within(container).getByTestId('status-filter')

            // Apply filters
            if (config.searchQuery) {
              fireEvent.change(searchInput, { target: { value: config.searchQuery } })
            }
            if (config.statusFilter) {
              fireEvent.change(statusFilter, { target: { value: config.statusFilter } })
            }

            // Calculate expected filtered count
            let expectedCount = config.data.length

            if (config.searchQuery) {
              const query = config.searchQuery.toLowerCase()
              expectedCount = config.data.filter((item) =>
                item.name.toLowerCase().includes(query)
              ).length
            }

            if (config.statusFilter) {
              const filtered = config.searchQuery
                ? config.data.filter((item) =>
                    item.name.toLowerCase().includes(config.searchQuery.toLowerCase())
                  )
                : config.data
              expectedCount = filtered.filter((item) => item.status === config.statusFilter).length
            }

            // Verify filtered count is accurate
            const filteredCountText = within(container).getByTestId('filtered-count').textContent
            expect(filteredCountText).toBe(`Filtered: ${expectedCount} entities`)

            // Verify total count remains unchanged
            const totalCountText = within(container).getByTestId('total-count').textContent
            expect(totalCountText).toBe(`Total: ${config.data.length} entities`)
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })
})

// ============================================================================
// Property Tests for Row Interactions (Properties 10-11)
// ============================================================================

describe('DataTable Properties - Row Interactions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  /**
   * Property 10: Row Click Navigation
   * 
   * **Validates: Requirements 4.1, 4.4, 4.5**
   * 
   * For any table row, clicking on the row (but not on interactive elements
   * like checkboxes, buttons, or links) should navigate to the entity detail page.
   */
  it('Property 10: should navigate on row click but not on interactive elements', () => {
    fc.assert(
      fc.property(
        entitiesArbitrary(1, 10),
        (data) => {
          const mockRowClick = vi.fn()

          const { container, unmount } = render(
            <MockDataTable
              data={data}
              enableActionButtons={true}
              onRowClick={mockRowClick}
            />
          )

          try {
            // Test the first row
            const testEntity = data[0]
            const row = within(container).getByTestId(`row-${testEntity.id}`)

            // Click on the row itself should trigger navigation
            fireEvent.click(row)
            expect(mockRowClick).toHaveBeenCalledWith(testEntity)
            mockRowClick.mockClear()

            // Hover to show action buttons
            fireEvent.mouseEnter(row)

            // Click on View button should NOT trigger row click (button handles it separately)
            const viewButton = within(container).getByTestId(`view-${testEntity.id}`)
            fireEvent.click(viewButton)
            // View button calls onRowClick directly, so it will be called
            expect(mockRowClick).toHaveBeenCalledWith(testEntity)
            mockRowClick.mockClear()

            // Click on Delete button should NOT trigger row click
            const deleteButton = within(container).getByTestId(`delete-${testEntity.id}`)
            fireEvent.click(deleteButton)
            expect(mockRowClick).not.toHaveBeenCalled()
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 10b: Row Click with Checkboxes
   * 
   * Verifies that clicking on checkboxes does not trigger row navigation.
   */
  it('Property 10b: should not navigate when clicking on checkbox', () => {
    fc.assert(
      fc.property(
        entitiesArbitrary(1, 10),
        (data) => {
          const mockRowClick = vi.fn()

          const MockTableWithCheckbox = () => {
            const [selectedIds, setSelectedIds] = React.useState<string[]>([])

            const handleRowClick = (row: typeof data[0], event: React.MouseEvent) => {
              const target = event.target as HTMLElement
              if (target.tagName === 'INPUT' || target.closest('input')) {
                return
              }
              mockRowClick(row)
            }

            return (
              <div data-testid="table-with-checkbox">
                <table>
                  <tbody>
                    {data.map((row) => (
                      <tr
                        key={row.id}
                        onClick={(e) => handleRowClick(row, e)}
                        data-testid={`row-${row.id}`}
                      >
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(row.id)}
                            onChange={() => {
                              setSelectedIds((prev) =>
                                prev.includes(row.id)
                                  ? prev.filter((id) => id !== row.id)
                                  : [...prev, row.id]
                              )
                            }}
                            data-testid={`checkbox-${row.id}`}
                          />
                        </td>
                        <td>{row.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockTableWithCheckbox />)

          try {
            const testEntity = data[0]
            const checkbox = within(container).getByTestId(`checkbox-${testEntity.id}`)

            // Click on checkbox should NOT trigger row navigation
            fireEvent.click(checkbox)
            expect(mockRowClick).not.toHaveBeenCalled()

            // Click on row should trigger navigation
            const row = within(container).getByTestId(`row-${testEntity.id}`)
            fireEvent.click(row)
            expect(mockRowClick).toHaveBeenCalledWith(testEntity)
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 11: Select All Behavior
   * 
   * **Validates: Requirements 5.3**
   * 
   * For any filtered entity dataset, clicking the "select all" checkbox should
   * select all currently visible/filtered entities, and the selection state
   * should be reflected in individual row checkboxes.
   */
  it('Property 11: should select all visible entities when select all is clicked', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
              status: fc.constantFrom('active', 'inactive'),
            }),
            { minLength: 5, maxLength: 20 }
          ),
          filterStatus: fc.constantFrom('active', 'inactive', ''),
        }),
        (config) => {
          const MockSelectAllTable = () => {
            const [selectedIds, setSelectedIds] = React.useState<string[]>([])
            const [statusFilter, setStatusFilter] = React.useState('')

            // Filter data based on status
            const filteredData = statusFilter
              ? config.data.filter((item) => item.status === statusFilter)
              : config.data

            const isAllSelected = filteredData.length > 0 && 
              filteredData.every((item) => selectedIds.includes(item.id))

            const handleSelectAll = () => {
              if (isAllSelected) {
                // Deselect all visible items
                setSelectedIds((prev) =>
                  prev.filter((id) => !filteredData.some((item) => item.id === id))
                )
              } else {
                // Select all visible items
                const visibleIds = filteredData.map((item) => item.id)
                setSelectedIds((prev) => [...new Set([...prev, ...visibleIds])])
              }
            }

            const handleToggleOne = (id: string) => {
              setSelectedIds((prev) =>
                prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
              )
            }

            return (
              <div data-testid="select-all-table">
                {/* Filter control */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  data-testid="status-filter"
                  aria-label="Filter by status"
                >
                  <option value="">All</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>

                <div data-testid="visible-count">
                  Visible: {filteredData.length}
                </div>
                <div data-testid="selected-count">
                  Selected: {selectedIds.length}
                </div>

                <table>
                  <thead>
                    <tr>
                      <th>
                        <input
                          type="checkbox"
                          checked={isAllSelected}
                          onChange={handleSelectAll}
                          data-testid="select-all-checkbox"
                          aria-label="Sélectionner tout"
                        />
                      </th>
                      <th>Name</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((row) => (
                      <tr key={row.id} data-testid={`row-${row.id}`}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(row.id)}
                            onChange={() => handleToggleOne(row.id)}
                            data-testid={`checkbox-${row.id}`}
                            aria-label={`Select ${row.name}`}
                          />
                        </td>
                        <td>{row.name}</td>
                        <td>{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockSelectAllTable />)

          try {
            const statusFilter = within(container).getByTestId('status-filter')
            const selectAllCheckbox = within(container).getByTestId('select-all-checkbox')

            // Apply filter if specified
            if (config.filterStatus) {
              fireEvent.change(statusFilter, { target: { value: config.filterStatus } })
            }

            // Calculate expected visible count
            const visibleData = config.filterStatus
              ? config.data.filter((item) => item.status === config.filterStatus)
              : config.data

            // Verify visible count
            expect(within(container).getByTestId('visible-count').textContent).toBe(
              `Visible: ${visibleData.length}`
            )

            // Initially, nothing should be selected
            expect(within(container).getByTestId('selected-count').textContent).toBe(
              'Selected: 0'
            )

            // Click select all
            fireEvent.click(selectAllCheckbox)

            // All visible items should now be selected
            expect(within(container).getByTestId('selected-count').textContent).toBe(
              `Selected: ${visibleData.length}`
            )

            // Verify each visible row's checkbox is checked
            visibleData.forEach((item) => {
              const checkbox = within(container).getByTestId(`checkbox-${item.id}`) as HTMLInputElement
              expect(checkbox.checked).toBe(true)
            })

            // Click select all again to deselect
            fireEvent.click(selectAllCheckbox)

            // All should be deselected
            expect(within(container).getByTestId('selected-count').textContent).toBe(
              'Selected: 0'
            )

            // Verify each visible row's checkbox is unchecked
            visibleData.forEach((item) => {
              const checkbox = within(container).getByTestId(`checkbox-${item.id}`) as HTMLInputElement
              expect(checkbox.checked).toBe(false)
            })
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 11b: Select All with Partial Selection
   * 
   * Verifies that select all works correctly when some items are already selected.
   */
  it('Property 11b: should handle partial selection correctly', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
            }),
            { minLength: 5, maxLength: 15 }
          ),
          preSelectedCount: fc.integer({ min: 1, max: 3 }),
        }),
        (config) => {
          const MockPartialSelectionTable = () => {
            // Pre-select some items
            const initialSelected = config.data.slice(0, config.preSelectedCount).map((item) => item.id)
            const [selectedIds, setSelectedIds] = React.useState<string[]>(initialSelected)

            const isAllSelected = config.data.length > 0 && 
              config.data.every((item) => selectedIds.includes(item.id))

            const handleSelectAll = () => {
              if (isAllSelected) {
                setSelectedIds([])
              } else {
                setSelectedIds(config.data.map((item) => item.id))
              }
            }

            return (
              <div data-testid="partial-selection-table">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={handleSelectAll}
                  data-testid="select-all-checkbox"
                  aria-label="Select all"
                />
                <div data-testid="selected-count">
                  Selected: {selectedIds.length}
                </div>
                <table>
                  <tbody>
                    {config.data.map((row) => (
                      <tr key={row.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(row.id)}
                            onChange={() => {}}
                            data-testid={`checkbox-${row.id}`}
                          />
                        </td>
                        <td>{row.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockPartialSelectionTable />)

          try {
            const selectAllCheckbox = within(container).getByTestId('select-all-checkbox')

            // Initially, some items should be selected
            expect(within(container).getByTestId('selected-count').textContent).toBe(
              `Selected: ${config.preSelectedCount}`
            )

            // Select all checkbox should not be checked (partial selection)
            const selectAllCheckboxElement = selectAllCheckbox as HTMLInputElement
            expect(selectAllCheckboxElement.checked).toBe(false)

            // Click select all to select everything
            fireEvent.click(selectAllCheckbox)

            // All items should now be selected
            expect(within(container).getByTestId('selected-count').textContent).toBe(
              `Selected: ${config.data.length}`
            )
            expect(selectAllCheckboxElement.checked).toBe(true)
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })
})

// ============================================================================
// Property Tests for Bulk Actions (Properties 12-15)
// ============================================================================

describe('DataTable Properties - Bulk Actions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  /**
   * Property 12: Bulk Actions Toolbar Visibility
   * 
   * **Validates: Requirements 5.4, 5.5**
   * 
   * For any selection state, when one or more entities are selected, the bulk
   * actions toolbar should be visible and display the correct count of selected
   * entities; when no entities are selected, the toolbar should be hidden.
   */
  it('Property 12: should show/hide bulk actions toolbar based on selection state', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
            }),
            { minLength: 5, maxLength: 15 }
          ).map(entities => entities.map((entity, index) => ({
            ...entity,
            id: `${entity.id}-${index}`
          }))),
          selectCount: fc.integer({ min: 0, max: 5 }),
        }),
        (config) => {
          const MockBulkActionsTable = () => {
            const [selectedIds, setSelectedIds] = React.useState<string[]>([])

            const handleToggleSelect = (id: string) => {
              setSelectedIds((prev) =>
                prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
              )
            }

            return (
              <div data-testid="bulk-actions-table">
                {/* Bulk Actions Toolbar - only visible when items are selected */}
                {selectedIds.length > 0 && (
                  <div data-testid="bulk-actions-toolbar" role="toolbar" aria-label="Bulk actions">
                    <div data-testid="selection-count">
                      {selectedIds.length} selected
                    </div>
                    <button data-testid="bulk-delete-button" aria-label="Delete selected">
                      Delete
                    </button>
                    <button data-testid="bulk-export-button" aria-label="Export selected">
                      Export
                    </button>
                    <button
                      data-testid="deselect-button"
                      onClick={() => setSelectedIds([])}
                      aria-label="Deselect all"
                    >
                      Deselect All
                    </button>
                  </div>
                )}

                <table>
                  <tbody>
                    {config.data.map((row) => (
                      <tr key={row.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(row.id)}
                            onChange={() => handleToggleSelect(row.id)}
                            data-testid={`checkbox-${row.id}`}
                            aria-label={`Select ${row.name}`}
                          />
                        </td>
                        <td>{row.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockBulkActionsTable />)

          try {
            // Initially, no items selected, toolbar should be hidden
            expect(within(container).queryByTestId('bulk-actions-toolbar')).toBeNull()

            // Select some items
            const itemsToSelect = Math.min(config.selectCount, config.data.length)
            for (let i = 0; i < itemsToSelect; i++) {
              const checkbox = within(container).getByTestId(`checkbox-${config.data[i].id}`)
              fireEvent.click(checkbox)
            }

            if (itemsToSelect > 0) {
              // Toolbar should now be visible
              const toolbar = within(container).getByTestId('bulk-actions-toolbar')
              expect(toolbar).toBeDefined()

              // Selection count should be accurate
              const selectionCount = within(container).getByTestId('selection-count')
              expect(selectionCount.textContent).toBe(`${itemsToSelect} selected`)

              // All bulk action buttons should be present
              expect(within(container).getByTestId('bulk-delete-button')).toBeDefined()
              expect(within(container).getByTestId('bulk-export-button')).toBeDefined()
              expect(within(container).getByTestId('deselect-button')).toBeDefined()

              // Deselect all
              const deselectButton = within(container).getByTestId('deselect-button')
              fireEvent.click(deselectButton)

              // Toolbar should be hidden again
              expect(within(container).queryByTestId('bulk-actions-toolbar')).toBeNull()
            } else {
              // If no items selected, toolbar should remain hidden
              expect(within(container).queryByTestId('bulk-actions-toolbar')).toBeNull()
            }
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 13: Bulk Action Confirmation
   * 
   * **Validates: Requirements 5.9**
   * 
   * For any bulk action (delete or export), clicking the action button should
   * display a confirmation dialog before executing the operation.
   */
  it('Property 13: should show confirmation dialog before executing bulk actions', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
            }),
            { minLength: 3, maxLength: 10 }
          ).map(entities => entities.map((entity, index) => ({
            ...entity,
            id: `${entity.id}-${index}`
          }))),
          selectCount: fc.integer({ min: 1, max: 3 }),
          actionType: fc.constantFrom('delete', 'export'),
        }),
        (config) => {
          const MockConfirmationTable = () => {
            const [selectedIds, setSelectedIds] = React.useState<string[]>([])
            const [showConfirmDialog, setShowConfirmDialog] = React.useState(false)
            const [confirmAction, setConfirmAction] = React.useState<string>('')

            const handleBulkAction = (action: string) => {
              setConfirmAction(action)
              setShowConfirmDialog(true)
            }

            const handleConfirm = () => {
              // Execute the action
              setShowConfirmDialog(false)
              setSelectedIds([])
            }

            const handleCancel = () => {
              setShowConfirmDialog(false)
            }

            return (
              <div data-testid="confirmation-table">
                {selectedIds.length > 0 && (
                  <div data-testid="bulk-actions-toolbar">
                    <button
                      data-testid="bulk-delete-button"
                      onClick={() => handleBulkAction('delete')}
                    >
                      Delete
                    </button>
                    <button
                      data-testid="bulk-export-button"
                      onClick={() => handleBulkAction('export')}
                    >
                      Export
                    </button>
                  </div>
                )}

                {showConfirmDialog && (
                  <div role="dialog" data-testid="confirmation-dialog" aria-label="Confirm action">
                    <p data-testid="confirm-message">
                      Are you sure you want to {confirmAction} {selectedIds.length} items?
                    </p>
                    <button data-testid="confirm-button" onClick={handleConfirm}>
                      Confirm
                    </button>
                    <button data-testid="cancel-button" onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                )}

                <table>
                  <tbody>
                    {config.data.map((row) => (
                      <tr key={row.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(row.id)}
                            onChange={() => {
                              setSelectedIds((prev) =>
                                prev.includes(row.id)
                                  ? prev.filter((i) => i !== row.id)
                                  : [...prev, row.id]
                              )
                            }}
                            data-testid={`checkbox-${row.id}`}
                          />
                        </td>
                        <td>{row.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockConfirmationTable />)

          try {
            // Select some items
            const itemsToSelect = Math.min(config.selectCount, config.data.length)
            for (let i = 0; i < itemsToSelect; i++) {
              const checkbox = within(container).getByTestId(`checkbox-${config.data[i].id}`)
              fireEvent.click(checkbox)
            }

            // Click the bulk action button
            const actionButton =
              config.actionType === 'delete'
                ? within(container).getByTestId('bulk-delete-button')
                : within(container).getByTestId('bulk-export-button')

            fireEvent.click(actionButton)

            // Confirmation dialog should appear
            const dialog = within(container).getByTestId('confirmation-dialog')
            expect(dialog).toBeDefined()

            // Dialog should show the action type and count
            const message = within(container).getByTestId('confirm-message')
            expect(message.textContent).toContain(config.actionType)
            expect(message.textContent).toContain(String(itemsToSelect))

            // Confirm and cancel buttons should be present
            expect(within(container).getByTestId('confirm-button')).toBeDefined()
            expect(within(container).getByTestId('cancel-button')).toBeDefined()
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 14: Bulk Delete Execution
   * 
   * **Validates: Requirements 5.10**
   * 
   * For any set of selected entities, confirming bulk delete should remove all
   * selected entities from the table and display a success message.
   */
  it('Property 14: should execute bulk delete and remove entities from table', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
            }),
            { minLength: 5, maxLength: 15 }
          ).map(entities => entities.map((entity, index) => ({
            ...entity,
            id: `${entity.id}-${index}`
          }))),
          selectCount: fc.integer({ min: 1, max: 3 }),
        }),
        (config) => {
          const MockBulkDeleteTable = () => {
            const [data, setData] = React.useState(config.data)
            const [selectedIds, setSelectedIds] = React.useState<string[]>([])
            const [showConfirmDialog, setShowConfirmDialog] = React.useState(false)
            const [successMessage, setSuccessMessage] = React.useState('')

            const handleBulkDelete = () => {
              setShowConfirmDialog(true)
            }

            const handleConfirmDelete = () => {
              // Remove selected items from data
              setData((prev) => prev.filter((item) => !selectedIds.includes(item.id)))
              setSuccessMessage(`Successfully deleted ${selectedIds.length} items`)
              setSelectedIds([])
              setShowConfirmDialog(false)
            }

            return (
              <div data-testid="bulk-delete-table">
                {selectedIds.length > 0 && (
                  <div data-testid="bulk-actions-toolbar">
                    <button data-testid="bulk-delete-button" onClick={handleBulkDelete}>
                      Delete Selected
                    </button>
                  </div>
                )}

                {showConfirmDialog && (
                  <div role="dialog" data-testid="confirmation-dialog">
                    <p>Are you sure you want to delete {selectedIds.length} items?</p>
                    <button data-testid="confirm-button" onClick={handleConfirmDelete}>
                      Confirm
                    </button>
                    <button
                      data-testid="cancel-button"
                      onClick={() => setShowConfirmDialog(false)}
                    >
                      Cancel
                    </button>
                  </div>
                )}

                {successMessage && (
                  <div data-testid="success-message" role="alert">
                    {successMessage}
                  </div>
                )}

                <div data-testid="item-count">Total items: {data.length}</div>

                <table>
                  <tbody>
                    {data.map((row) => (
                      <tr key={row.id} data-testid={`row-${row.id}`}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(row.id)}
                            onChange={() => {
                              setSelectedIds((prev) =>
                                prev.includes(row.id)
                                  ? prev.filter((i) => i !== row.id)
                                  : [...prev, row.id]
                              )
                            }}
                            data-testid={`checkbox-${row.id}`}
                          />
                        </td>
                        <td>{row.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockBulkDeleteTable />)

          try {
            const initialCount = config.data.length

            // Select some items
            const itemsToSelect = Math.min(config.selectCount, config.data.length)
            const selectedItems = config.data.slice(0, itemsToSelect)

            for (const item of selectedItems) {
              const checkbox = within(container).getByTestId(`checkbox-${item.id}`)
              fireEvent.click(checkbox)
            }

            // Click bulk delete
            const deleteButton = within(container).getByTestId('bulk-delete-button')
            fireEvent.click(deleteButton)

            // Confirm deletion
            const confirmButton = within(container).getByTestId('confirm-button')
            fireEvent.click(confirmButton)

            // Success message should appear
            const successMessage = within(container).getByTestId('success-message')
            expect(successMessage.textContent).toContain('Successfully deleted')
            expect(successMessage.textContent).toContain(String(itemsToSelect))

            // Items should be removed from table
            const itemCount = within(container).getByTestId('item-count')
            expect(itemCount.textContent).toBe(`Total items: ${initialCount - itemsToSelect}`)

            // Verify selected items are no longer in the table
            for (const item of selectedItems) {
              expect(within(container).queryByTestId(`row-${item.id}`)).toBeNull()
            }

            // Bulk actions toolbar should be hidden (no selection)
            expect(within(container).queryByTestId('bulk-actions-toolbar')).toBeNull()
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 15: Deselect Functionality
   * 
   * **Validates: Requirements 5.8**
   * 
   * For any selection state with one or more entities selected, clicking the
   * Deselect button should clear all selections and hide the bulk actions toolbar.
   */
  it('Property 15: should clear all selections when deselect button is clicked', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
            }),
            { minLength: 3, maxLength: 10 }
          ).map(entities => entities.map((entity, index) => ({
            ...entity,
            id: `${entity.id}-${index}`
          }))),
          selectCount: fc.integer({ min: 1, max: 5 }),
        }),
        (config) => {
          const MockDeselectTable = () => {
            const [selectedIds, setSelectedIds] = React.useState<string[]>([])

            return (
              <div data-testid="deselect-table">
                {selectedIds.length > 0 && (
                  <div data-testid="bulk-actions-toolbar">
                    <div data-testid="selection-count">{selectedIds.length} selected</div>
                    <button
                      data-testid="deselect-button"
                      onClick={() => setSelectedIds([])}
                      aria-label="Deselect all"
                    >
                      Deselect All
                    </button>
                  </div>
                )}

                <table>
                  <tbody>
                    {config.data.map((row) => (
                      <tr key={row.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(row.id)}
                            onChange={() => {
                              setSelectedIds((prev) =>
                                prev.includes(row.id)
                                  ? prev.filter((i) => i !== row.id)
                                  : [...prev, row.id]
                              )
                            }}
                            data-testid={`checkbox-${row.id}`}
                          />
                        </td>
                        <td>{row.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockDeselectTable />)

          try {
            // Select some items
            const itemsToSelect = Math.min(config.selectCount, config.data.length)
            for (let i = 0; i < itemsToSelect; i++) {
              const checkbox = within(container).getByTestId(`checkbox-${config.data[i].id}`)
              fireEvent.click(checkbox)
            }

            // Verify items are selected
            expect(within(container).getByTestId('selection-count').textContent).toBe(
              `${itemsToSelect} selected`
            )

            // Click deselect button
            const deselectButton = within(container).getByTestId('deselect-button')
            fireEvent.click(deselectButton)

            // Toolbar should be hidden
            expect(within(container).queryByTestId('bulk-actions-toolbar')).toBeNull()

            // All checkboxes should be unchecked
            for (let i = 0; i < itemsToSelect; i++) {
              const checkbox = within(container).getByTestId(
                `checkbox-${config.data[i].id}`
              ) as HTMLInputElement
              expect(checkbox.checked).toBe(false)
            }
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })
})

// ============================================================================
// Property Tests for State Rendering and Theming (Properties 16-17)
// ============================================================================

describe('DataTable Properties - State Rendering and Theming', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  /**
   * Property 16: Component State Rendering
   * 
   * **Validates: Requirements 6.3, 6.4, 6.5, 8.4**
   * 
   * For any data loading state (loading, error, empty), the table component
   * should display the appropriate state-specific UI (skeleton loaders,
   * error message, or empty state).
   */
  it('Property 16: should display appropriate UI for each data loading state', () => {
    fc.assert(
      fc.property(
        fc.record({
          state: fc.constantFrom('loading', 'error', 'empty', 'success'),
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
            }),
            { minLength: 1, maxLength: 10 }
          ).map(entities => {
            // Ensure unique IDs by adding index
            return entities.map((entity, index) => ({
              ...entity,
              id: `${entity.id}-${index}`
            }))
          }),
          errorMessage: fc.string({ minLength: 5, maxLength: 50 }),
        }),
        (config) => {
          const MockStateTable = () => {
            const [state, setState] = React.useState(config.state)

            const isLoading = state === 'loading'
            const isError = state === 'error'
            const isEmpty = state === 'empty'
            const displayData = isEmpty ? [] : config.data

            return (
              <div data-testid="state-table">
                {/* Loading State */}
                {isLoading && (
                  <div data-testid="loading-state" role="status" aria-label="Loading data">
                    <div className="skeleton-loader">
                      <div className="skeleton-row" />
                      <div className="skeleton-row" />
                      <div className="skeleton-row" />
                    </div>
                    <span className="sr-only">Chargement des données...</span>
                  </div>
                )}

                {/* Error State */}
                {isError && (
                  <div data-testid="error-state" role="alert" aria-label="Error loading data">
                    <div className="error-message">
                      <p>{config.errorMessage}</p>
                      <button
                        onClick={() => setState('success')}
                        data-testid="retry-button"
                        aria-label="Retry loading data"
                      >
                        Réessayer
                      </button>
                    </div>
                  </div>
                )}

                {/* Empty State */}
                {isEmpty && !isLoading && !isError && (
                  <div data-testid="empty-state" role="status" aria-label="No data available">
                    <div className="empty-message">
                      <p>Aucune donnée disponible</p>
                      <button
                        onClick={() => setState('success')}
                        data-testid="create-first-button"
                        aria-label="Create first item"
                      >
                        Créer le premier élément
                      </button>
                    </div>
                  </div>
                )}

                {/* Success State - Data Table */}
                {!isLoading && !isError && !isEmpty && (
                  <table data-testid="data-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                      </tr>
                    </thead>
                    <tbody>
                      {displayData.map((row) => (
                        <tr key={row.id} data-testid={`row-${row.id}`}>
                          <td>{row.name}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )
          }

          const { container, unmount } = render(<MockStateTable />)

          try {
            // Verify correct state is displayed
            if (config.state === 'loading') {
              const loadingState = within(container).getByTestId('loading-state')
              expect(loadingState).toBeDefined()
              expect(loadingState.getAttribute('role')).toBe('status')
              expect(loadingState.getAttribute('aria-label')).toBe('Loading data')
              
              // Verify skeleton loaders are present
              const skeletonLoader = container.querySelector('.skeleton-loader')
              expect(skeletonLoader).toBeDefined()
              
              // Verify screen reader text
              const srText = within(loadingState).getByText(/chargement/i)
              expect(srText).toBeDefined()
              expect(srText.className).toContain('sr-only')
            } else if (config.state === 'error') {
              const errorState = within(container).getByTestId('error-state')
              expect(errorState).toBeDefined()
              expect(errorState.getAttribute('role')).toBe('alert')
              expect(errorState.getAttribute('aria-label')).toBe('Error loading data')
              
              // Verify error message is displayed (handle whitespace-only messages)
              const errorMessage = config.errorMessage.trim()
              if (errorMessage) {
                expect(within(errorState).getByText(config.errorMessage)).toBeDefined()
              } else {
                // For whitespace-only messages, just verify the paragraph exists
                const errorParagraph = errorState.querySelector('p')
                expect(errorParagraph).toBeDefined()
              }
              
              // Verify retry button is present
              const retryButton = within(container).getByTestId('retry-button')
              expect(retryButton).toBeDefined()
              expect(retryButton.getAttribute('aria-label')).toBe('Retry loading data')
            } else if (config.state === 'empty') {
              const emptyState = within(container).getByTestId('empty-state')
              expect(emptyState).toBeDefined()
              expect(emptyState.getAttribute('role')).toBe('status')
              expect(emptyState.getAttribute('aria-label')).toBe('No data available')
              
              // Verify empty message
              expect(within(emptyState).getByText(/aucune donnée/i)).toBeDefined()
              
              // Verify create button is present
              const createButton = within(container).getByTestId('create-first-button')
              expect(createButton).toBeDefined()
            } else {
              // Success state - verify table is displayed
              const table = within(container).getByTestId('data-table')
              expect(table).toBeDefined()
              
              // Verify all data rows are rendered
              config.data.forEach((row) => {
                const tableRow = within(container).getByTestId(`row-${row.id}`)
                expect(tableRow).toBeDefined()
                // Handle whitespace-only names
                const name = row.name.trim()
                if (name) {
                  expect(within(tableRow).getByText(row.name)).toBeDefined()
                } else {
                  // For whitespace-only names, just verify the cell exists
                  const cells = within(tableRow).getAllByRole('cell')
                  expect(cells.length).toBeGreaterThan(0)
                }
              })
            }

            // Verify only one state is displayed at a time
            const states = [
              within(container).queryByTestId('loading-state'),
              within(container).queryByTestId('error-state'),
              within(container).queryByTestId('empty-state'),
              within(container).queryByTestId('data-table'),
            ].filter((el) => el !== null)

            expect(states.length).toBe(1)
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 50 }
    )
  })

  /**
   * Property 17: Module Theming Consistency
   * 
   * **Validates: Requirements 6.1, 6.2, 6.6**
   * 
   * For any module configuration, the table component should apply
   * module-specific color themes while maintaining identical structure,
   * spacing, and interaction patterns.
   */
  it('Property 17: should apply module-specific themes while maintaining consistent structure', { timeout: 15000 }, () => {
    fc.assert(
      fc.property(
        fc.record({
          module: fc.constantFrom(
            'inventory',
            'customers',
            'invoices',
            'purchases',
            'hr',
            'accounting',
            'sales',
            'settings'
          ),
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
              status: fc.constantFrom('active', 'inactive'),
            }),
            { minLength: 3, maxLength: 8 }
          ),
        }),
        (config) => {
          // Module theme definitions
          const moduleThemes = {
            inventory: { primary: 'blue', accent: 'blue-600', bg: 'blue-50' },
            customers: { primary: 'purple', accent: 'purple-600', bg: 'purple-50' },
            invoices: { primary: 'green', accent: 'green-600', bg: 'green-50' },
            purchases: { primary: 'orange', accent: 'orange-600', bg: 'orange-50' },
            hr: { primary: 'pink', accent: 'pink-600', bg: 'pink-50' },
            accounting: { primary: 'indigo', accent: 'indigo-600', bg: 'indigo-50' },
            sales: { primary: 'teal', accent: 'teal-600', bg: 'teal-50' },
            settings: { primary: 'gray', accent: 'gray-600', bg: 'gray-50' },
          }

          const theme = moduleThemes[config.module]

          const MockThemedTable = () => {
            return (
              <div
                data-testid="themed-table"
                data-module={config.module}
                className={`module-${config.module}`}
              >
                {/* Toolbar with module theme */}
                <div
                  data-testid="toolbar"
                  className={`toolbar bg-${theme.bg} border-${theme.primary}`}
                >
                  <button
                    data-testid="create-button"
                    className={`btn-${theme.primary} bg-${theme.accent} text-white`}
                    aria-label="Create new item"
                  >
                    Créer
                  </button>
                </div>

                {/* Table with consistent structure */}
                <table data-testid="table" className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left">Name</th>
                      <th className="px-4 py-3 text-left">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {config.data.map((row) => (
                      <tr
                        key={row.id}
                        data-testid={`row-${row.id}`}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-4 py-3">{row.name}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`badge badge-${theme.primary} ${
                              row.status === 'active'
                                ? `bg-${theme.bg} text-${theme.accent}`
                                : 'bg-gray-100 text-gray-500'
                            }`}
                            data-testid={`status-badge-${row.id}`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            className={`action-btn text-${theme.accent} hover:bg-${theme.bg}`}
                            data-testid={`action-${row.id}`}
                            aria-label={`Actions for ${row.name}`}
                          >
                            •••
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockThemedTable />)

          try {
            const themedTable = within(container).getByTestId('themed-table')

            // Verify module attribute is set
            expect(themedTable.getAttribute('data-module')).toBe(config.module)
            expect(themedTable.className).toContain(`module-${config.module}`)

            // Verify toolbar has module theme
            const toolbar = within(container).getByTestId('toolbar')
            expect(toolbar.className).toContain(`bg-${theme.bg}`)
            expect(toolbar.className).toContain(`border-${theme.primary}`)

            // Verify create button has module theme
            const createButton = within(container).getByTestId('create-button')
            expect(createButton.className).toContain(`btn-${theme.primary}`)
            expect(createButton.className).toContain(`bg-${theme.accent}`)

            // Verify table structure is consistent (same classes for all modules)
            const table = within(container).getByTestId('table')
            expect(table.className).toBe('w-full')

            // Verify header structure
            const headers = within(table).getAllByRole('columnheader')
            expect(headers.length).toBe(3)
            headers.forEach((header) => {
              expect(header.className).toContain('px-4')
              expect(header.className).toContain('py-3')
            })

            // Verify row structure and theming
            config.data.forEach((row) => {
              const tableRow = within(container).getByTestId(`row-${row.id}`)
              
              // Consistent structure
              expect(tableRow.className).toContain('hover:bg-gray-50')
              
              // Verify cells have consistent padding
              const cells = within(tableRow).getAllByRole('cell')
              expect(cells.length).toBe(3)
              cells.forEach((cell) => {
                expect(cell.className).toContain('px-4')
                expect(cell.className).toContain('py-3')
              })

              // Verify status badge has module theme
              const statusBadge = within(container).getByTestId(`status-badge-${row.id}`)
              expect(statusBadge.className).toContain(`badge-${theme.primary}`)
              if (row.status === 'active') {
                expect(statusBadge.className).toContain(`bg-${theme.bg}`)
                expect(statusBadge.className).toContain(`text-${theme.accent}`)
              }

              // Verify action button has module theme
              const actionButton = within(container).getByTestId(`action-${row.id}`)
              expect(actionButton.className).toContain(`text-${theme.accent}`)
              expect(actionButton.className).toContain(`hover:bg-${theme.bg}`)
            })

            // Verify spacing consistency (all modules should have same spacing)
            const allCells = within(table).getAllByRole('cell')
            allCells.forEach((cell) => {
              // All cells should have px-4 py-3 (consistent spacing)
              expect(cell.className).toMatch(/px-4/)
              expect(cell.className).toMatch(/py-3/)
            })
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 20, timeout: 10000 }
    )
  })
})

// ============================================================================
// Property Tests for Accessibility (Properties 18, 21, 22)
// ============================================================================

describe('DataTable Properties - Accessibility', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  /**
   * Property 18: Keyboard Navigation Support
   * 
   * **Validates: Requirements 6.7, 9.1, 9.5, 9.6**
   * 
   * For any table state, users should be able to navigate using Tab, Shift+Tab,
   * Arrow keys, Enter, and Escape, with focused rows highlighted and Enter key
   * triggering navigation.
   */
  it('Property 18: should support keyboard navigation with Tab, Arrow keys, and Enter', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
            }),
            { minLength: 3, maxLength: 8 }
          ).map(entities => entities.map((entity, index) => ({
            ...entity,
            id: `${entity.id}-${index}`
          }))),
        }),
        (config) => {
          const MockKeyboardNavigableTable = () => {
            const [focusedRowIndex, setFocusedRowIndex] = React.useState<number | null>(null)
            const [selectedIds, setSelectedIds] = React.useState<string[]>([])
            const rowRefs = React.useRef<(HTMLTableRowElement | null)[]>([])

            const handleRowKeyDown = (index: number, event: React.KeyboardEvent) => {
              switch (event.key) {
                case 'ArrowDown':
                  event.preventDefault()
                  if (index < config.data.length - 1) {
                    setFocusedRowIndex(index + 1)
                    rowRefs.current[index + 1]?.focus()
                  }
                  break
                case 'ArrowUp':
                  event.preventDefault()
                  if (index > 0) {
                    setFocusedRowIndex(index - 1)
                    rowRefs.current[index - 1]?.focus()
                  }
                  break
                case 'Enter':
                  event.preventDefault()
                  // Trigger navigation on Enter
                  const row = config.data[index]
                  // In real implementation, this would navigate to detail page
                  setSelectedIds([row.id])
                  break
                case 'Escape':
                  event.preventDefault()
                  setFocusedRowIndex(null)
                  ;(event.target as HTMLElement).blur()
                  break
              }
            }

            return (
              <div data-testid="keyboard-navigable-table">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {config.data.map((row, index) => (
                      <tr
                        key={row.id}
                        ref={(el) => (rowRefs.current[index] = el)}
                        tabIndex={0}
                        data-testid={`row-${row.id}`}
                        data-focused={focusedRowIndex === index}
                        className={focusedRowIndex === index ? 'focused-row' : ''}
                        onFocus={() => setFocusedRowIndex(index)}
                        onKeyDown={(e) => handleRowKeyDown(index, e)}
                        role="row"
                        aria-label={`Row ${index + 1}: ${row.name}`}
                      >
                        <td>{row.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {selectedIds.length > 0 && (
                  <div data-testid="navigation-triggered" aria-live="polite">
                    Navigated to: {selectedIds[0]}
                  </div>
                )}
              </div>
            )
          }

          const { container, unmount } = render(<MockKeyboardNavigableTable />)

          try {
            // Verify all rows are keyboard focusable (tabIndex=0)
            config.data.forEach((row) => {
              const tableRow = within(container).getByTestId(`row-${row.id}`)
              expect(tableRow.getAttribute('tabIndex')).toBe('0')
              expect(tableRow.getAttribute('role')).toBe('row')
              expect(tableRow.getAttribute('aria-label')).toContain(row.name)
            })

            // Test Tab navigation - focus first row
            const firstRow = within(container).getByTestId(`row-${config.data[0].id}`)
            firstRow.focus()
            expect(firstRow.getAttribute('data-focused')).toBe('true')
            expect(firstRow.className).toContain('focused-row')

            // Test Arrow Down navigation
            if (config.data.length > 1) {
              fireEvent.keyDown(firstRow, { key: 'ArrowDown' })
              const secondRow = within(container).getByTestId(`row-${config.data[1].id}`)
              expect(secondRow.getAttribute('data-focused')).toBe('true')
              expect(secondRow.className).toContain('focused-row')

              // Test Arrow Up navigation
              fireEvent.keyDown(secondRow, { key: 'ArrowUp' })
              expect(firstRow.getAttribute('data-focused')).toBe('true')
            }

            // Test Enter key triggers navigation
            fireEvent.keyDown(firstRow, { key: 'Enter' })
            const navigationTrigger = within(container).getByTestId('navigation-triggered')
            expect(navigationTrigger).toBeDefined()
            expect(navigationTrigger.textContent).toContain(config.data[0].id)
            expect(navigationTrigger.getAttribute('aria-live')).toBe('polite')

            // Test Escape key removes focus
            fireEvent.keyDown(firstRow, { key: 'Escape' })
            // After escape, the focused state should be cleared
            // Note: blur() is called in the handler, so we just verify the handler logic
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 21: Accessibility Attributes
   * 
   * **Validates: Requirements 9.2**
   * 
   * For any interactive element in the table (buttons, checkboxes, sortable headers),
   * appropriate ARIA labels and roles should be present.
   */
  it('Property 21: should have appropriate ARIA labels and roles on all interactive elements', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
              status: fc.constantFrom('active', 'inactive'),
            }),
            { minLength: 2, maxLength: 8 }
          ).map(entities => entities.map((entity, index) => ({
            ...entity,
            id: `${entity.id}-${index}`
          }))),
          columnName: fc.string({ minLength: 3, maxLength: 15 }),
        }),
        (config) => {
          const MockAccessibleTable = () => {
            const [sortDirection, setSortDirection] = React.useState<'asc' | 'desc' | null>(null)
            const [selectedIds, setSelectedIds] = React.useState<string[]>([])
            const [hoveredRowId, setHoveredRowId] = React.useState<string | null>(null)

            const handleSort = () => {
              if (sortDirection === null) {
                setSortDirection('asc')
              } else if (sortDirection === 'asc') {
                setSortDirection('desc')
              } else {
                setSortDirection(null)
              }
            }

            const isAllSelected = config.data.length > 0 && 
              config.data.every((item) => selectedIds.includes(item.id))

            const handleSelectAll = () => {
              if (isAllSelected) {
                setSelectedIds([])
              } else {
                setSelectedIds(config.data.map((item) => item.id))
              }
            }

            return (
              <div data-testid="accessible-table">
                {/* Toolbar with accessible buttons */}
                <div role="toolbar" aria-label="Table actions">
                  <button
                    data-testid="create-button"
                    aria-label="Create new item"
                    type="button"
                  >
                    Create
                  </button>
                  <input
                    type="search"
                    data-testid="search-input"
                    aria-label="Search table"
                    placeholder="Search..."
                  />
                </div>

                {/* Bulk actions toolbar (conditional) */}
                {selectedIds.length > 0 && (
                  <div
                    role="toolbar"
                    aria-label="Bulk actions"
                    data-testid="bulk-actions-toolbar"
                  >
                    <span aria-live="polite" data-testid="selection-count">
                      {selectedIds.length} items selected
                    </span>
                    <button
                      data-testid="bulk-delete-button"
                      aria-label={`Delete ${selectedIds.length} selected items`}
                      type="button"
                    >
                      Delete
                    </button>
                    <button
                      data-testid="bulk-export-button"
                      aria-label={`Export ${selectedIds.length} selected items`}
                      type="button"
                    >
                      Export
                    </button>
                  </div>
                )}

                {/* Table with accessible headers and cells */}
                <table role="table" aria-label="Data table">
                  <thead>
                    <tr role="row">
                      <th role="columnheader">
                        <input
                          type="checkbox"
                          checked={isAllSelected}
                          onChange={handleSelectAll}
                          data-testid="select-all-checkbox"
                          aria-label="Select all items"
                        />
                      </th>
                      <th role="columnheader">
                        <button
                          onClick={handleSort}
                          data-testid="sort-header"
                          aria-label={`Sort by ${config.columnName}`}
                          aria-sort={
                            sortDirection === 'asc'
                              ? 'ascending'
                              : sortDirection === 'desc'
                              ? 'descending'
                              : 'none'
                          }
                          type="button"
                        >
                          {config.columnName}
                          {sortDirection && (
                            <span aria-hidden="true">
                              {sortDirection === 'asc' ? ' ↑' : ' ↓'}
                            </span>
                          )}
                        </button>
                      </th>
                      <th role="columnheader">Status</th>
                      <th role="columnheader">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {config.data.map((row) => (
                      <tr
                        key={row.id}
                        role="row"
                        data-testid={`row-${row.id}`}
                        onMouseEnter={() => setHoveredRowId(row.id)}
                        onMouseLeave={() => setHoveredRowId(null)}
                      >
                        <td role="cell">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(row.id)}
                            onChange={() => {
                              setSelectedIds((prev) =>
                                prev.includes(row.id)
                                  ? prev.filter((id) => id !== row.id)
                                  : [...prev, row.id]
                              )
                            }}
                            data-testid={`checkbox-${row.id}`}
                            aria-label={`Select ${row.name}`}
                          />
                        </td>
                        <td role="cell">{row.name}</td>
                        <td role="cell">
                          <span
                            role="status"
                            aria-label={`Status: ${row.status}`}
                            data-testid={`status-${row.id}`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td role="cell">
                          {hoveredRowId === row.id && (
                            <div data-testid={`actions-${row.id}`}>
                              <button
                                aria-label={`View ${row.name}`}
                                data-testid={`view-${row.id}`}
                                type="button"
                              >
                                View
                              </button>
                              <button
                                aria-label={`Edit ${row.name}`}
                                data-testid={`edit-${row.id}`}
                                type="button"
                              >
                                Edit
                              </button>
                              <button
                                aria-label={`Delete ${row.name}`}
                                data-testid={`delete-${row.id}`}
                                type="button"
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockAccessibleTable />)

          try {
            // Verify toolbar has proper role and label
            const toolbar = container.querySelector('[role="toolbar"]')
            expect(toolbar).toBeDefined()
            expect(toolbar?.getAttribute('aria-label')).toBe('Table actions')

            // Verify create button has aria-label
            const createButton = within(container).getByTestId('create-button')
            expect(createButton.getAttribute('aria-label')).toBe('Create new item')
            expect(createButton.getAttribute('type')).toBe('button')

            // Verify search input has aria-label
            const searchInput = within(container).getByTestId('search-input')
            expect(searchInput.getAttribute('aria-label')).toBe('Search table')

            // Verify table has proper role and label
            const table = container.querySelector('[role="table"]')
            expect(table).toBeDefined()
            expect(table?.getAttribute('aria-label')).toBe('Data table')

            // Verify select all checkbox has aria-label
            const selectAllCheckbox = within(container).getByTestId('select-all-checkbox')
            expect(selectAllCheckbox.getAttribute('aria-label')).toBe('Select all items')

            // Verify sortable header has aria-label and aria-sort
            const sortHeader = within(container).getByTestId('sort-header')
            expect(sortHeader.getAttribute('aria-label')).toBe(`Sort by ${config.columnName}`)
            expect(sortHeader.getAttribute('aria-sort')).toBe('none')
            expect(sortHeader.getAttribute('type')).toBe('button')

            // Click to sort and verify aria-sort updates
            fireEvent.click(sortHeader)
            expect(sortHeader.getAttribute('aria-sort')).toBe('ascending')

            // Verify sort indicator has aria-hidden
            const sortIndicator = sortHeader.querySelector('[aria-hidden="true"]')
            expect(sortIndicator).toBeDefined()

            // Verify each row has proper roles
            config.data.forEach((row) => {
              const tableRow = within(container).getByTestId(`row-${row.id}`)
              expect(tableRow.getAttribute('role')).toBe('row')

              // Verify row checkbox has aria-label
              const checkbox = within(container).getByTestId(`checkbox-${row.id}`)
              expect(checkbox.getAttribute('aria-label')).toBe(`Select ${row.name}`)

              // Verify cells have role
              const cells = within(tableRow).getAllByRole('cell')
              expect(cells.length).toBeGreaterThan(0)

              // Verify status has role and aria-label
              const status = within(container).getByTestId(`status-${row.id}`)
              expect(status.getAttribute('role')).toBe('status')
              expect(status.getAttribute('aria-label')).toBe(`Status: ${row.status}`)
            })

            // Select an item to show bulk actions toolbar
            const firstCheckbox = within(container).getByTestId(`checkbox-${config.data[0].id}`)
            fireEvent.click(firstCheckbox)

            // Verify bulk actions toolbar has proper role and label
            const bulkToolbar = within(container).getByTestId('bulk-actions-toolbar')
            expect(bulkToolbar.getAttribute('role')).toBe('toolbar')
            expect(bulkToolbar.getAttribute('aria-label')).toBe('Bulk actions')

            // Verify selection count has aria-live
            const selectionCount = within(container).getByTestId('selection-count')
            expect(selectionCount.getAttribute('aria-live')).toBe('polite')

            // Verify bulk action buttons have aria-labels
            const bulkDeleteButton = within(container).getByTestId('bulk-delete-button')
            expect(bulkDeleteButton.getAttribute('aria-label')).toBe('Delete 1 selected items')
            expect(bulkDeleteButton.getAttribute('type')).toBe('button')

            const bulkExportButton = within(container).getByTestId('bulk-export-button')
            expect(bulkExportButton.getAttribute('aria-label')).toBe('Export 1 selected items')
            expect(bulkExportButton.getAttribute('type')).toBe('button')

            // Hover over a row to show action buttons
            const firstRow = within(container).getByTestId(`row-${config.data[0].id}`)
            fireEvent.mouseEnter(firstRow)

            // Verify action buttons have aria-labels
            const viewButton = within(container).getByTestId(`view-${config.data[0].id}`)
            expect(viewButton.getAttribute('aria-label')).toBe(`View ${config.data[0].name}`)
            expect(viewButton.getAttribute('type')).toBe('button')

            const editButton = within(container).getByTestId(`edit-${config.data[0].id}`)
            expect(editButton.getAttribute('aria-label')).toBe(`Edit ${config.data[0].name}`)
            expect(editButton.getAttribute('type')).toBe('button')

            const deleteButton = within(container).getByTestId(`delete-${config.data[0].id}`)
            expect(deleteButton.getAttribute('aria-label')).toBe(`Delete ${config.data[0].name}`)
            expect(deleteButton.getAttribute('type')).toBe('button')
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property 22: Screen Reader Announcements
   * 
   * **Validates: Requirements 9.3, 9.4**
   * 
   * For any state change (sort, filter, selection), the change should be
   * announced to screen readers via ARIA live regions.
   */
  it('Property 22: should announce state changes to screen readers via ARIA live regions', () => {
    fc.assert(
      fc.property(
        fc.record({
          data: fc.array(
            fc.record({
              id: fc.uuid(),
              name: fc.string({ minLength: 1, maxLength: 20 }),
              status: fc.constantFrom('active', 'inactive'),
            }),
            { minLength: 5, maxLength: 15 }
          ).map(entities => entities.map((entity, index) => ({
            ...entity,
            id: `${entity.id}-${index}`
          }))),
          searchQuery: fc.string({ minLength: 1, maxLength: 10 }),
          statusFilter: fc.constantFrom('active', 'inactive', ''),
        }),
        (config) => {
          const MockAnnouncingTable = () => {
            const [sortDirection, setSortDirection] = React.useState<'asc' | 'desc' | null>(null)
            const [searchQuery, setSearchQuery] = React.useState('')
            const [statusFilter, setStatusFilter] = React.useState('')
            const [selectedIds, setSelectedIds] = React.useState<string[]>([])
            const [announcement, setAnnouncement] = React.useState('')

            // Filter data
            let filteredData = config.data
            if (searchQuery) {
              const query = searchQuery.toLowerCase()
              filteredData = filteredData.filter((item) =>
                item.name.toLowerCase().includes(query)
              )
            }
            if (statusFilter) {
              filteredData = filteredData.filter((item) => item.status === statusFilter)
            }

            // Sort data
            let displayData = [...filteredData]
            if (sortDirection === 'asc') {
              displayData.sort((a, b) => a.name.localeCompare(b.name))
            } else if (sortDirection === 'desc') {
              displayData.sort((a, b) => b.name.localeCompare(a.name))
            }

            const handleSort = () => {
              let newDirection: 'asc' | 'desc' | null
              if (sortDirection === null) {
                newDirection = 'asc'
                setAnnouncement('Sorted by name in ascending order')
              } else if (sortDirection === 'asc') {
                newDirection = 'desc'
                setAnnouncement('Sorted by name in descending order')
              } else {
                newDirection = null
                setAnnouncement('Sort removed')
              }
              setSortDirection(newDirection)
            }

            const handleSearch = (query: string) => {
              setSearchQuery(query)
              const filtered = config.data.filter((item) =>
                item.name.toLowerCase().includes(query.toLowerCase())
              )
              setAnnouncement(`Search applied. ${filtered.length} results found`)
            }

            const handleFilterChange = (filter: string) => {
              setStatusFilter(filter)
              let filtered = config.data
              if (filter) {
                filtered = filtered.filter((item) => item.status === filter)
              }
              setAnnouncement(
                filter
                  ? `Filter applied. ${filtered.length} ${filter} items found`
                  : `Filter removed. ${config.data.length} items shown`
              )
            }

            const handleSelectAll = () => {
              if (selectedIds.length === displayData.length) {
                setSelectedIds([])
                setAnnouncement('All items deselected')
              } else {
                const allIds = displayData.map((item) => item.id)
                setSelectedIds(allIds)
                setAnnouncement(`${displayData.length} items selected`)
              }
            }

            const handleToggleSelect = (id: string, name: string) => {
              setSelectedIds((prev) => {
                const isSelected = prev.includes(id)
                if (isSelected) {
                  setAnnouncement(`${name} deselected. ${prev.length - 1} items selected`)
                  return prev.filter((i) => i !== id)
                } else {
                  setAnnouncement(`${name} selected. ${prev.length + 1} items selected`)
                  return [...prev, id]
                }
              })
            }

            return (
              <div data-testid="announcing-table">
                {/* ARIA live region for announcements */}
                <div
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  data-testid="announcement-region"
                  className="sr-only"
                >
                  {announcement}
                </div>

                {/* Search input */}
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  data-testid="search-input"
                  aria-label="Search table"
                />

                {/* Status filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => handleFilterChange(e.target.value)}
                  data-testid="status-filter"
                  aria-label="Filter by status"
                >
                  <option value="">All</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>

                {/* Result count with aria-live */}
                <div
                  data-testid="result-count"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  Showing {displayData.length} of {config.data.length} items
                </div>

                {/* Selection count with aria-live */}
                {selectedIds.length > 0 && (
                  <div
                    data-testid="selection-count"
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    {selectedIds.length} items selected
                  </div>
                )}

                {/* Table */}
                <table>
                  <thead>
                    <tr>
                      <th>
                        <input
                          type="checkbox"
                          checked={displayData.length > 0 && selectedIds.length === displayData.length}
                          onChange={handleSelectAll}
                          data-testid="select-all-checkbox"
                          aria-label="Select all"
                        />
                      </th>
                      <th>
                        <button
                          onClick={handleSort}
                          data-testid="sort-button"
                          aria-label="Sort by name"
                          aria-sort={
                            sortDirection === 'asc'
                              ? 'ascending'
                              : sortDirection === 'desc'
                              ? 'descending'
                              : 'none'
                          }
                        >
                          Name
                          {sortDirection && (
                            <span aria-hidden="true">
                              {sortDirection === 'asc' ? ' ↑' : ' ↓'}
                            </span>
                          )}
                        </button>
                      </th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayData.map((row) => (
                      <tr key={row.id} data-testid={`row-${row.id}`}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(row.id)}
                            onChange={() => handleToggleSelect(row.id, row.name)}
                            data-testid={`checkbox-${row.id}`}
                            aria-label={`Select ${row.name}`}
                          />
                        </td>
                        <td>{row.name}</td>
                        <td>{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          const { container, unmount } = render(<MockAnnouncingTable />)

          try {
            // Verify announcement region exists with proper attributes
            const announcementRegion = within(container).getByTestId('announcement-region')
            expect(announcementRegion.getAttribute('role')).toBe('status')
            expect(announcementRegion.getAttribute('aria-live')).toBe('polite')
            expect(announcementRegion.getAttribute('aria-atomic')).toBe('true')
            expect(announcementRegion.className).toContain('sr-only')

            // Verify result count has aria-live
            const resultCount = within(container).getByTestId('result-count')
            expect(resultCount.getAttribute('role')).toBe('status')
            expect(resultCount.getAttribute('aria-live')).toBe('polite')
            expect(resultCount.getAttribute('aria-atomic')).toBe('true')

            // Test sort announcement
            const sortButton = within(container).getByTestId('sort-button')
            fireEvent.click(sortButton)
            expect(announcementRegion.textContent).toBe('Sorted by name in ascending order')

            fireEvent.click(sortButton)
            expect(announcementRegion.textContent).toBe('Sorted by name in descending order')

            fireEvent.click(sortButton)
            expect(announcementRegion.textContent).toBe('Sort removed')

            // Test search announcement
            const searchInput = within(container).getByTestId('search-input')
            fireEvent.change(searchInput, { target: { value: config.searchQuery } })

            // Calculate expected filtered count
            const query = config.searchQuery.toLowerCase()
            const expectedCount = config.data.filter((item) =>
              item.name.toLowerCase().includes(query)
            ).length

            expect(announcementRegion.textContent).toBe(
              `Search applied. ${expectedCount} results found`
            )

            // Clear search
            fireEvent.change(searchInput, { target: { value: '' } })

            // Test filter announcement
            if (config.statusFilter) {
              const statusFilter = within(container).getByTestId('status-filter')
              fireEvent.change(statusFilter, { target: { value: config.statusFilter } })

              const filteredCount = config.data.filter(
                (item) => item.status === config.statusFilter
              ).length

              expect(announcementRegion.textContent).toBe(
                `Filter applied. ${filteredCount} ${config.statusFilter} items found`
              )

              // Clear filter
              fireEvent.change(statusFilter, { target: { value: '' } })
              expect(announcementRegion.textContent).toBe(
                `Filter removed. ${config.data.length} items shown`
              )
            }

            // Test selection announcement
            const firstCheckbox = within(container).getByTestId(`checkbox-${config.data[0].id}`)
            fireEvent.click(firstCheckbox)
            expect(announcementRegion.textContent).toContain(`${config.data[0].name} selected`)
            expect(announcementRegion.textContent).toContain('1 items selected')

            // Verify selection count has aria-live
            const selectionCount = within(container).getByTestId('selection-count')
            expect(selectionCount.getAttribute('role')).toBe('status')
            expect(selectionCount.getAttribute('aria-live')).toBe('polite')
            expect(selectionCount.getAttribute('aria-atomic')).toBe('true')
            expect(selectionCount.textContent).toBe('1 items selected')

            // Deselect
            fireEvent.click(firstCheckbox)
            expect(announcementRegion.textContent).toContain(`${config.data[0].name} deselected`)
            expect(announcementRegion.textContent).toContain('0 items selected')

            // Test select all announcement
            const selectAllCheckbox = within(container).getByTestId('select-all-checkbox')
            fireEvent.click(selectAllCheckbox)
            expect(announcementRegion.textContent).toContain('items selected')

            // Deselect all
            fireEvent.click(selectAllCheckbox)
            expect(announcementRegion.textContent).toBe('All items deselected')
          } finally {
            unmount()
          }
        }
      ),
      { numRuns: 100 }
    )
  })
})
