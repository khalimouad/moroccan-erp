# Implementation Plan: Interactive Tables and Actions

## Overview

This implementation plan creates a comprehensive, reusable DataTable component system with advanced features including sorting, filtering, pagination, search, bulk actions, and export capabilities. The implementation follows a property-based testing approach where tests are written first to validate correctness properties, then features are implemented to make tests pass.

The system will be built using TypeScript, React, and Next.js, with property-based testing using fast-check and unit testing using Vitest + React Testing Library.

## Tasks

- [x] 1. Set up core types and interfaces
  - Create `types/table.ts` with all TypeScript interfaces for DataTable, ColumnDef, TableState, FilterConfig, EntityTableConfig
  - Define ModuleName, ExportFormat, and CellContext types
  - Define ErrorState and ValidationResult types
  - _Requirements: 1.1, 2.1, 3.1, 6.1_

- [x] 2. Write property tests for Create button and action buttons (Properties 1-4)
  - [x] 2.1 Write property test for Create Button Presence and Navigation (Property 1)
    - **Property 1: Create Button Presence and Navigation**
    - **Validates: Requirements 1.1, 1.4**
  
  - [x] 2.2 Write property test for Action Buttons Visibility on Hover (Property 2)
    - **Property 2: Action Buttons Visibility on Hover**
    - **Validates: Requirements 1.2, 2.2, 2.3**
  
  - [x] 2.3 Write property test for Action Button Navigation (Property 3)
    - **Property 3: Action Button Navigation**
    - **Validates: Requirements 1.5, 2.4, 2.5**
  
  - [x] 2.4 Write property test for Delete Confirmation and Execution (Property 4)
    - **Property 4: Delete Confirmation and Execution**
    - **Validates: Requirements 2.6, 2.7**

- [x] 3. Implement base DataTable component structure
  - [x] 3.1 Create `components/ui/data-table/DataTable.tsx` with basic component structure
    - Implement DataTableProps interface
    - Set up component state management
    - Add module theming support
    - _Requirements: 6.1, 6.2_
  
  - [x] 3.2 Create TableToolbar component with Create button
    - Implement SearchInput placeholder
    - Implement FilterControls placeholder
    - Implement CreateButton with navigation
    - _Requirements: 1.1, 1.3, 1.4_
  
  - [x] 3.3 Create TableContent component with basic table structure
    - Implement TableHeader with column headers
    - Implement TableBody with row rendering
    - Add empty state rendering
    - _Requirements: 6.3_
  
  - [x] 3.4 Create ActionButtons component with hover behavior
    - Implement View, Edit, Delete buttons
    - Add hover state transitions
    - Implement navigation handlers
    - Implement delete confirmation dialog
    - _Requirements: 1.2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9_

- [x] 4. Checkpoint - Verify Create and Action buttons work
  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. Write property tests for sorting and filtering (Properties 5-9)
  - [x] 5.1 Write property test for Sort Cycle Behavior (Property 5)
    - **Property 5: Sort Cycle Behavior**
    - **Validates: Requirements 3.1, 3.2, 3.3**
  
  - [x] 5.2 Write property test for Search Filtering (Property 6)
    - **Property 6: Search Filtering**
    - **Validates: Requirements 3.4, 3.6, 8.2**
  
  - [x] 5.3 Write property test for Multiple Filter Combination (Property 7)
    - **Property 7: Multiple Filter Combination**
    - **Validates: Requirements 3.11**
  
  - [x] 5.4 Write property test for Pagination Controls and Items Per Page (Property 8)
    - **Property 8: Pagination Controls and Items Per Page**
    - **Validates: Requirements 3.7, 3.8**
  
  - [x] 5.5 Write property test for Filtered Count Accuracy (Property 9)
    - **Property 9: Filtered Count Accuracy**
    - **Validates: Requirements 3.9**

- [x] 6. Implement useTableState hook
  - [x] 6.1 Create `lib/hooks/useTableState.ts` with state management
    - Implement sorting state and toggleSort function
    - Implement filtering state and setFilter function
    - Implement search state with debouncing
    - Implement pagination state (currentPage, itemsPerPage)
    - Implement selection state (selectedIds, toggleSelectAll, toggleSelectOne)
    - _Requirements: 3.1, 3.2, 3.4, 3.6, 3.7, 3.8, 3.10, 5.1, 5.2, 5.3, 8.2_
  
  - [x] 6.2 Add data filtering and sorting logic
    - Implement filter application with AND logic
    - Implement sort application (asc, desc, none)
    - Implement search filtering across text fields
    - Calculate filteredData and paginatedData
    - _Requirements: 3.9, 3.11_
  
  - [x] 6.3 Add URL state synchronization
    - Sync sort/filter/page state to URL query params
    - Restore state from URL on mount
    - _Requirements: 3.10_

- [x] 7. Implement sorting system
  - [x] 7.1 Create SortableColumnHeader component
    - Add click handler for sort cycling
    - Display sort direction indicators (up/down arrows)
    - Add ARIA labels for accessibility
    - _Requirements: 3.1, 3.2, 3.3, 9.2, 9.3_
  
  - [x] 7.2 Integrate sorting with TableHeader
    - Render SortableColumnHeader for sortable columns
    - Connect to useTableState toggleSort function
    - _Requirements: 3.1_

- [x] 8. Implement filtering system
  - [x] 8.1 Create FilterControls component
    - Implement TextFilter for text fields
    - Implement SelectFilter for categorical fields
    - Implement DateFilter for date fields
    - Implement NumberFilter for numeric fields
    - _Requirements: 3.4, 3.5_
  
  - [x] 8.2 Create SearchInput component with debouncing
    - Implement search input with 300ms debounce
    - Add clear button
    - Add ARIA labels
    - _Requirements: 3.4, 3.6, 8.2, 9.2_
  
  - [x] 8.3 Integrate filters with TableToolbar
    - Connect filters to useTableState
    - Display active filter count
    - Add clear all filters button
    - _Requirements: 3.5_

- [x] 9. Implement pagination system
  - [x] 9.1 Create TableFooter component
    - Implement ResultsCount display
    - Implement ItemsPerPageSelector (25, 50, 100)
    - Implement PaginationControls (prev, next, page numbers)
    - Add ARIA labels for accessibility
    - _Requirements: 3.7, 3.8, 3.9, 9.2_
  
  - [x] 9.2 Connect pagination to useTableState
    - Implement setPage and setItemsPerPage handlers
    - Calculate totalPages and totalItems
    - Handle edge cases (empty data, single page)
    - _Requirements: 3.7, 3.8_

- [x] 10. Checkpoint - Verify sorting, filtering, and pagination work
  - Ensure all tests pass, ask the user if questions arise.

- [x] 11. Write property tests for row interactions (Properties 10-11)
  - [x] 11.1 Write property test for Row Click Navigation (Property 10)
    - **Property 10: Row Click Navigation**
    - **Validates: Requirements 4.1, 4.4, 4.5**
  
  - [x] 11.2 Write property test for Select All Behavior (Property 11)
    - **Property 11: Select All Behavior**
    - **Validates: Requirements 5.3**

- [x] 12. Implement clickable rows
  - [x] 12.1 Create TableRow component with click handler
    - Implement row click navigation
    - Add hover background color change
    - Add pointer cursor on hover
    - Prevent navigation on interactive element clicks
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_
  
  - [x] 12.2 Add keyboard navigation support
    - Implement Tab/Shift+Tab navigation
    - Implement Arrow key navigation
    - Implement Enter key for row navigation
    - Add focus indicators
    - _Requirements: 6.7, 9.1, 9.5, 9.6_

- [x] 13. Write property tests for bulk actions (Properties 12-15)
  - [x] 13.1 Write property test for Bulk Actions Toolbar Visibility (Property 12)
    - **Property 12: Bulk Actions Toolbar Visibility**
    - **Validates: Requirements 5.4, 5.5**
  
  - [x] 13.2 Write property test for Bulk Action Confirmation (Property 13)
    - **Property 13: Bulk Action Confirmation**
    - **Validates: Requirements 5.9**
  
  - [x] 13.3 Write property test for Bulk Delete Execution (Property 14)
    - **Property 14: Bulk Delete Execution**
    - **Validates: Requirements 5.10**
  
  - [x] 13.4 Write property test for Deselect Functionality (Property 15)
    - **Property 15: Deselect Functionality**
    - **Validates: Requirements 5.8**

- [x] 14. Implement bulk selection and actions
  - [x] 14.1 Add checkboxes to table rows and header
    - Create RowCheckbox component
    - Create SelectAllCheckbox component
    - Connect to useTableState selection functions
    - _Requirements: 5.1, 5.2, 5.3_
  
  - [x] 14.2 Create BulkActionsBar component
    - Display selection count
    - Implement BulkDeleteButton with confirmation
    - Implement BulkExportButton
    - Implement DeselectButton
    - Show/hide based on selection state
    - _Requirements: 5.4, 5.5, 5.6, 5.7, 5.8, 5.9_
  
  - [x] 14.3 Implement bulk delete functionality
    - Create bulk delete API handler
    - Show confirmation dialog
    - Execute delete and refresh table
    - Display success/error messages
    - _Requirements: 5.9, 5.10_

- [x] 15. Checkpoint - Verify row clicks and bulk actions work
  - Ensure all tests pass, ask the user if questions arise.

- [x] 16. Write property tests for state rendering and theming (Properties 16-17)
  - [x] 16.1 Write property test for Component State Rendering (Property 16)
    - **Property 16: Component State Rendering**
    - **Validates: Requirements 6.3, 6.4, 6.5, 8.4**
  
  - [x] 16.2 Write property test for Module Theming Consistency (Property 17)
    - **Property 17: Module Theming Consistency**
    - **Validates: Requirements 6.1, 6.2, 6.6**

- [x] 17. Implement loading, error, and empty states
  - [x] 17.1 Create LoadingState component with skeleton loaders
    - Implement skeleton rows matching table structure
    - _Requirements: 6.4, 8.4_
  
  - [x] 17.2 Create ErrorState component with retry functionality
    - Display user-friendly error messages
    - Add retry button for retryable errors
    - _Requirements: 6.5_
  
  - [x] 17.3 Create EmptyState component
    - Support custom empty state renderers
    - Provide default empty state
    - _Requirements: 6.3_
  
  - [x] 17.4 Integrate states into DataTable
    - Show LoadingState during data fetching
    - Show ErrorState on fetch errors
    - Show EmptyState when no data
    - _Requirements: 6.3, 6.4, 6.5_

- [x] 18. Implement module theming system
  - [x] 18.1 Create `lib/utils/module-themes.ts` with theme definitions
    - Define color themes for all 8 modules
    - Create getModuleTheme utility function
    - _Requirements: 6.1, 6.2, 6.6_
  
  - [x] 18.2 Apply module themes to DataTable components
    - Apply theme to Create button
    - Apply theme to action buttons
    - Apply theme to bulk actions toolbar
    - Maintain consistent structure and spacing
    - _Requirements: 1.6, 6.1, 6.2, 6.6_

- [x] 19. Write property tests for accessibility (Properties 18-22)
  - [x] 19.1 Write property test for Keyboard Navigation Support (Property 18)
    - **Property 18: Keyboard Navigation Support**
    - **Validates: Requirements 6.7, 9.1, 9.5, 9.6**
  
  - [x] 19.2 Write property test for Accessibility Attributes (Property 21)
    - **Property 21: Accessibility Attributes**
    - **Validates: Requirements 9.2**
  
  - [x] 19.3 Write property test for Screen Reader Announcements (Property 22)
    - **Property 22: Screen Reader Announcements**
    - **Validates: Requirements 9.3, 9.4**

- [x] 20. Implement accessibility features
  - [x] 20.1 Add ARIA labels to all interactive elements
    - Add labels to buttons, checkboxes, inputs
    - Add roles to table elements
    - Add aria-sort to sortable headers
    - _Requirements: 9.2_
  
  - [x] 20.2 Implement ARIA live regions for announcements
    - Announce sort changes
    - Announce filter changes and result counts
    - Announce selection changes
    - _Requirements: 9.3, 9.4_
  
  - [x] 20.3 Add skip links and focus management
    - Implement skip to content link
    - Manage focus after actions
    - Ensure logical tab order
    - _Requirements: 9.7, 9.8_

- [x] 21. Write property tests for performance (Properties 19-20)
  - [x] 21.1 Write property test for Pagination Strategy for Large Datasets (Property 19)
    - **Property 19: Pagination Strategy for Large Datasets**
    - **Validates: Requirements 8.1, 8.6**
  
  - [x] 21.2 Write property test for Virtual Scrolling Efficiency (Property 20)
    - **Property 20: Virtual Scrolling Efficiency**
    - **Validates: Requirements 8.7**

- [x] 22. Implement performance optimizations
  - [x] 22.1 Add virtual scrolling for large datasets
    - Implement virtual scrolling using react-virtual or similar
    - Render only visible rows
    - _Requirements: 8.1, 8.7_
  
  - [x] 22.2 Implement server-side pagination support
    - Add API endpoint parameter support
    - Handle server-side sorting and filtering
    - Update useTableState for server-side mode
    - _Requirements: 8.6_
  
  - [x] 22.3 Add result caching and memoization
    - Memoize filtered and sorted results
    - Cache API responses using SWR
    - _Requirements: 8.3_

- [ ] 23. Checkpoint - Verify accessibility and performance
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 24. Write property tests for export functionality (Properties 23-26)
  - [ ] 24.1 Write property test for Export Selection Behavior (Property 23)
    - **Property 23: Export Selection Behavior**
    - **Validates: Requirements 10.2, 10.3**
  
  - [ ] 24.2 Write property test for Export Format Support (Property 24)
    - **Property 24: Export Format Support**
    - **Validates: Requirements 10.4, 10.5, 10.6**
  
  - [ ] 24.3 Write property test for Export Content Accuracy (Property 25)
    - **Property 25: Export Content Accuracy**
    - **Validates: Requirements 10.9, 10.10**
  
  - [ ] 24.4 Write property test for Export Completion Feedback (Property 26)
    - **Property 26: Export Completion Feedback**
    - **Validates: Requirements 10.8**

- [ ] 25. Implement export functionality
  - [ ] 25.1 Create export utility functions
    - Create `lib/utils/export.ts` with CSV export function
    - Implement Excel export function
    - Implement PDF export function
    - _Requirements: 10.4, 10.5, 10.6_
  
  - [ ] 25.2 Implement export handler in DataTable
    - Determine entities to export (selected or filtered)
    - Include all visible columns
    - Respect current filters and sort
    - _Requirements: 10.2, 10.3, 10.9, 10.10_
  
  - [ ] 25.3 Add export progress and completion feedback
    - Show progress indicator for large exports
    - Trigger file download on completion
    - Display success message
    - _Requirements: 10.7, 10.8_

- [ ] 26. Implement error handling system
  - [ ] 26.1 Create error handling utilities
    - Create `lib/utils/table-errors.ts` with error types
    - Implement error classification (fetch, action, validation, system)
    - Create error message formatter
  
  - [ ] 26.2 Add error boundary for DataTable
    - Create TableErrorBoundary component
    - Handle unhandled errors gracefully
    - Log errors to console/monitoring service
  
  - [ ] 26.3 Implement action error handling
    - Add try-catch to delete handlers
    - Add try-catch to export handlers
    - Display toast notifications for errors
    - Provide retry options where appropriate

- [ ] 27. Create example table configurations
  - [ ] 27.1 Create `lib/config/table-configs.ts` with example configurations
    - Create customersTableConfig
    - Create productsTableConfig
    - Create invoicesTableConfig
    - _Requirements: 7.1, 7.2, 7.3_
  
  - [ ] 27.2 Document configuration pattern
    - Add JSDoc comments to EntityTableConfig interface
    - Create example usage documentation
    - Document all configuration options

- [ ] 28. Integrate DataTable into existing pages
  - [ ] 28.1 Update Customers list page
    - Replace existing table with DataTable component
    - Configure columns and features
    - Test all interactions
    - _Requirements: 7.2_
  
  - [ ] 28.2 Update Inventory Products list page
    - Replace existing table with DataTable component
    - Configure columns and features
    - Test all interactions
    - _Requirements: 7.1_
  
  - [ ] 28.3 Update Invoices list page
    - Replace existing table with DataTable component
    - Configure columns and features
    - Test all interactions
    - _Requirements: 7.3_

- [ ] 29. Checkpoint - Verify export and error handling work
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 30. Write unit tests for edge cases
  - [ ] 30.1 Write unit tests for empty data scenarios
    - Test empty state rendering
    - Test filters with no results
    - Test pagination with zero items
  
  - [ ] 30.2 Write unit tests for single item scenarios
    - Test table with one row
    - Test selection with one item
    - Test pagination with one item
  
  - [ ] 30.3 Write unit tests for error scenarios
    - Test API fetch failures
    - Test delete action failures
    - Test export failures
    - Test validation errors
  
  - [ ] 30.4 Write unit tests for accessibility
    - Run axe-core on all table states
    - Test keyboard navigation flows
    - Test screen reader announcements

- [ ] 31. Integrate remaining modules
  - [ ] 31.1 Update Purchase module list pages
    - Update suppliers, orders, invoices, receipts, requests pages
    - _Requirements: 7.4_
  
  - [ ] 31.2 Update HR module list pages
    - Update employees, contracts, attendance, payroll, leaves, CNSS, social pages
    - _Requirements: 7.5_
  
  - [ ] 31.3 Update Accounting module list pages
    - Update journals, entries, chart of accounts, fiscal years, bank accounts, third parties pages
    - _Requirements: 7.6_
  
  - [ ] 31.4 Update Sales module list pages
    - Update orders, quotations, deliveries, returns pages
    - _Requirements: 7.7_
  
  - [ ] 31.5 Update Settings module list pages
    - Update users, roles, company, payment terms, numbering, integrations pages
    - _Requirements: 7.8_
  
  - [ ] 31.6 Update Reports module list pages where applicable
    - _Requirements: 7.9_

- [ ] 32. Final checkpoint - Comprehensive testing
  - Run all property tests with 100+ iterations
  - Run all unit tests
  - Run accessibility tests on all integrated pages
  - Verify consistent behavior across all modules
  - Test performance with large datasets (1000+ items)
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Property tests should be written BEFORE implementing features (test-first approach)
- Each property test validates universal correctness properties across all inputs
- Unit tests complement property tests by testing specific examples and edge cases
- Checkpoints ensure incremental validation and provide opportunities for user feedback
- All tasks reference specific requirements for traceability
- The implementation uses TypeScript for type safety throughout
- Module theming maintains visual consistency while allowing customization
- Accessibility is a first-class concern, not an afterthought
- Performance optimizations are built-in from the start
