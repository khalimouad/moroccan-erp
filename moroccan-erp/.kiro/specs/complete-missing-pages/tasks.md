# Implementation Plan: Complete Missing Pages

## Overview

This implementation plan breaks down the creation of 21 missing pages across the Next.js ERP application into logical, sequential tasks. The approach follows a module-by-module pattern, creating API routes first (where needed), then implementing pages by type (list, detail, create) within each module. Each task includes property-based tests using fast-check to validate correctness properties from the design document.

## Tasks

- [x] 1. Set up testing infrastructure and verify API routes
  - [x] 1.1 Install and configure fast-check for property-based testing
    - Add fast-check to package.json dependencies
    - Configure test runner (Jest/Vitest) for property tests
    - Create test utilities for file existence checks
    - _Requirements: All properties require fast-check_
  
  - [ ]* 1.2 Write property test for API route existence (Property 24)
    - **Property 24: API Route Existence Verification**
    - **Validates: Requirements 11.1, 11.2, 11.3, 11.4, 11.5, 11.6**
    - Test that all required API routes exist before page generation
  
  - [x] 1.3 Verify and create missing API routes
    - Check for /api/hr/attendance, /api/hr/cnss, /api/hr/payroll, /api/hr/social
    - Check for /api/purchases/invoices/[id], /api/suppliers
    - Check for /api/customers, /api/invoices
    - Create any missing routes with demo data following existing patterns
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.8_
  
  - [ ]* 1.4 Write property test for missing API routes creation (Property 25)
    - **Property 25: Missing API Routes Are Created**
    - **Validates: Requirements 11.7, 11.8**
    - Test that generator creates missing API routes with correct structure

- [x] 2. Create shared TypeScript types and interfaces
  - [x] 2.1 Create type definitions file for all entities
    - Define Attendance, CNSSDeclaration, Payroll, SocialDeclaration types
    - Define PurchaseInvoice, PurchaseInvoiceLine, Supplier types
    - Define Customer, Invoice, InvoiceLine types
    - Place in /types/entities.ts or appropriate location
    - _Requirements: 4.8, 7.2_
  
  - [ ]* 2.2 Write property test for component import consistency (Property 5)
    - **Property 5: Component Import Consistency**
    - **Validates: Requirements 4.7, 4.8, 7.2**
    - Test that pages of same type import same core components

- [x] 3. Implement HR module pages - Attendance
  - [x] 3.1 Create attendance detail page at /hr/attendance/[id]/page.tsx
    - Implement detail page with form fields for attendance properties
    - Add Save and Cancel buttons with proper navigation
    - Implement data fetching with loading and error states
    - Use Tailwind CSS and existing UI components
    - _Requirements: 1.1, 4.3, 4.4, 5.2, 6.3, 6.6, 6.7, 7.1, 7.2, 7.3_
  
  - [x] 3.2 Create attendance create page at /hr/attendance/new/page.tsx
    - Implement create form with required fields
    - Add Create and Cancel buttons
    - Implement form submission with POST endpoint
    - Add client-side validation
    - Redirect to detail page on success
    - _Requirements: 1.2, 4.5, 4.6, 5.3, 5.4, 6.4, 8.1, 8.2, 8.5, 8.6_
  
  - [ ]* 3.3 Write unit tests for attendance pages
    - Test rendering, navigation, form submission
    - Test error handling (404, 500, network errors)
    - Test validation edge cases

- [x] 4. Implement HR module pages - CNSS
  - [x] 4.1 Create CNSS detail page at /hr/cnss/[id]/page.tsx
    - Implement detail page with form fields for CNSS declaration properties
    - Add Save and Cancel buttons with proper navigation
    - Implement data fetching with loading and error states
    - _Requirements: 1.3, 4.3, 4.4, 5.2, 6.3, 6.6, 6.7, 7.1, 7.2, 7.3_
  
  - [x] 4.2 Create CNSS create page at /hr/cnss/new/page.tsx
    - Implement create form with required fields
    - Add Create and Cancel buttons
    - Implement form submission with POST endpoint
    - Add client-side validation
    - _Requirements: 1.4, 4.5, 4.6, 5.3, 5.4, 6.4, 8.1, 8.2, 8.5, 8.6_
  
  - [ ]* 4.3 Write unit tests for CNSS pages
    - Test rendering, navigation, form submission
    - Test validation and error handling

- [x] 5. Implement HR module pages - Payroll
  - [x] 5.1 Create payroll detail page at /hr/payroll/[id]/page.tsx
    - Implement detail page with form fields for payroll properties
    - Add Save and Cancel buttons with proper navigation
    - Implement data fetching with loading and error states
    - _Requirements: 1.6, 4.3, 4.4, 5.2, 6.3, 6.6, 6.7, 7.1, 7.2, 7.3_
  
  - [x] 5.2 Create payroll create page at /hr/payroll/new/page.tsx
    - Implement create form with required fields
    - Add Create and Cancel buttons
    - Implement form submission with POST endpoint
    - _Requirements: 1.5, 4.5, 4.6, 5.3, 5.4, 6.4, 8.1, 8.2, 8.5, 8.6_
  
  - [ ]* 5.3 Write unit tests for payroll pages
    - Test rendering, navigation, form submission
    - Test validation and error handling

- [x] 6. Implement HR module pages - Payslips and Social
  - [x] 6.1 Create payslips create page at /hr/payslips/new/page.tsx
    - Implement create form with required fields
    - Add Create and Cancel buttons
    - Implement form submission with POST endpoint
    - _Requirements: 1.7, 4.5, 4.6, 5.3, 5.4, 6.4, 8.1, 8.2, 8.5, 8.6_
  
  - [x] 6.2 Create social detail page at /hr/social/[id]/page.tsx
    - Implement detail page with form fields for social declaration properties
    - Add Save and Cancel buttons with proper navigation
    - Implement data fetching with loading and error states
    - _Requirements: 1.8, 4.3, 4.4, 5.2, 6.3, 6.6, 6.7, 7.1, 7.2, 7.3_
  
  - [x] 6.3 Create social create page at /hr/social/new/page.tsx
    - Implement create form with required fields
    - Add Create and Cancel buttons
    - Implement form submission with POST endpoint
    - _Requirements: 1.9, 4.5, 4.6, 5.3, 5.4, 6.4, 8.1, 8.2, 8.5, 8.6_
  
  - [ ]* 6.4 Write unit tests for payslips and social pages
    - Test rendering, navigation, form submission
    - Test validation and error handling

- [x] 7. Checkpoint - Verify HR module completion
  - Ensure all HR pages render correctly
  - Ensure all tests pass
  - Ask the user if questions arise

- [x] 8. Implement Purchases module pages
  - [x] 8.1 Create purchase invoices detail page at /purchases/invoices/[id]/page.tsx
    - Implement detail page with form fields and invoice lines table
    - Add Save and Cancel buttons with proper navigation
    - Implement data fetching with loading and error states
    - Handle complex nested data (invoice lines)
    - _Requirements: 2.1, 4.3, 4.4, 5.2, 6.3, 6.6, 6.7, 7.1, 7.2, 7.3_
  
  - [x] 8.2 Create suppliers detail page at /purchases/suppliers/[code]/page.tsx
    - Implement detail page with form fields for supplier properties
    - Use [code] parameter instead of [id]
    - Add Save and Cancel buttons with proper navigation
    - Implement data fetching with loading and error states
    - _Requirements: 2.3, 4.3, 4.4, 5.2, 6.3, 6.6, 6.7, 7.1, 7.2, 7.3_
  
  - [x] 8.3 Create suppliers create page at /purchases/suppliers/new/page.tsx
    - Implement create form with required fields
    - Add Create and Cancel buttons
    - Implement form submission with POST endpoint
    - _Requirements: 2.2, 4.5, 4.6, 5.3, 5.4, 6.4, 8.1, 8.2, 8.5, 8.6_
  
  - [ ]* 8.4 Write unit tests for purchases pages
    - Test rendering, navigation, form submission
    - Test validation and error handling
    - Test invoice lines handling

- [x] 9. Implement top-level entity pages - Customers
  - [x] 9.1 Create customers list page at /customers/page.tsx
    - Implement data table with customer records
    - Add filtering and sorting capabilities
    - Add "Create New Customer" button linking to /customers/new
    - Implement data fetching with loading and error states
    - Add empty state with "Create First Customer" CTA
    - _Requirements: 3.1, 4.1, 4.2, 5.1, 6.2, 6.6, 6.7, 9.1, 9.2, 9.3_
  
  - [x] 9.2 Create customers detail page at /customers/[id]/page.tsx
    - Implement detail page with form fields for customer properties
    - Add Save and Cancel buttons with proper navigation
    - Implement data fetching with loading and error states
    - _Requirements: 3.2, 4.3, 4.4, 5.2, 6.3, 6.6, 6.7, 7.1, 7.2, 7.3_
  
  - [x] 9.3 Create customers create page at /customers/new/page.tsx
    - Implement create form with required fields
    - Add Create and Cancel buttons
    - Implement form submission with POST endpoint
    - Add client-side validation
    - _Requirements: 3.3, 4.5, 4.6, 5.3, 5.4, 6.4, 8.1, 8.2, 8.5, 8.6_
  
  - [ ]* 9.4 Write unit tests for customers pages
    - Test list page rendering, filtering, sorting
    - Test detail and create page functionality
    - Test empty state display

- [x] 10. Implement top-level entity pages - Invoices
  - [x] 10.1 Create invoices list page at /invoices/page.tsx
    - Implement data table with invoice records
    - Add filtering and sorting capabilities
    - Add "Create New Invoice" button linking to /invoices/new
    - Implement data fetching with loading and error states
    - Add empty state with "Create First Invoice" CTA
    - _Requirements: 3.4, 4.1, 4.2, 5.1, 6.2, 6.6, 6.7, 9.1, 9.2, 9.3_
  
  - [x] 10.2 Create invoices detail page at /invoices/[id]/page.tsx
    - Implement detail page with form fields and invoice lines table
    - Add Save and Cancel buttons with proper navigation
    - Implement data fetching with loading and error states
    - Handle complex nested data (invoice lines)
    - _Requirements: 3.5, 4.3, 4.4, 5.2, 6.3, 6.6, 6.7, 7.1, 7.2, 7.3_
  
  - [x] 10.3 Create invoices create page at /invoices/new/page.tsx
    - Implement create form with required fields
    - Add Create and Cancel buttons
    - Implement form submission with POST endpoint
    - Add client-side validation
    - Handle invoice lines creation
    - _Requirements: 3.6, 4.5, 4.6, 5.3, 5.4, 6.4, 8.1, 8.2, 8.5, 8.6_
  
  - [ ]* 10.4 Write unit tests for invoices pages
    - Test list page rendering, filtering, sorting
    - Test detail and create page functionality
    - Test invoice lines handling
    - Test empty state display

- [x] 11. Checkpoint - Verify all pages created
  - Ensure all 21 pages exist at correct paths
  - Ensure all pages render without errors
  - Ensure all tests pass
  - Ask the user if questions arise

- [x] 12. Implement property-based tests for page structure
  - [x]* 12.1 Write property test for all required files existence (Property 1)
    - **Property 1: All Required Page Files Exist**
    - **Validates: Requirements 1.1-1.9, 2.1-2.3, 3.1-3.6**
    - Test that all 21 page files exist at designated paths
  
  - [x]* 12.2 Write property test for list page structure (Property 2)
    - **Property 2: List Pages Have Required Structure**
    - **Validates: Requirements 4.1, 4.2**
    - Test that list pages contain table, filters, sorting, create button
  
  - [x]* 12.3 Write property test for detail page structure (Property 3)
    - **Property 3: Detail Pages Have Required Structure**
    - **Validates: Requirements 4.3, 4.4, 5.2**
    - Test that detail pages contain form fields, save/cancel buttons, back button
  
  - [x]* 12.4 Write property test for create page structure (Property 4)
    - **Property 4: Create Pages Have Required Structure**
    - **Validates: Requirements 4.5, 4.6, 5.3**
    - Test that create pages contain form fields, create/cancel buttons

- [x] 13. Implement property-based tests for navigation
  - [x]* 13.1 Write property test for list to detail navigation (Property 6)
    - **Property 6: List Pages Link to Detail Pages**
    - **Validates: Requirements 5.1**
    - Test that list page rows link to correct detail pages
  
  - [x]* 13.2 Write property test for create redirect (Property 7)
    - **Property 7: Successful Create Redirects to Detail**
    - **Validates: Requirements 5.4**
    - Test that successful creation redirects to detail page
  
  - [x]* 13.3 Write property test for update feedback (Property 8)
    - **Property 8: Successful Update Shows Feedback**
    - **Validates: Requirements 5.5**
    - Test that successful updates show feedback and stay on page

- [x] 14. Implement property-based tests for API integration
  - [x]* 14.1 Write property test for API HTTP methods (Property 9)
    - **Property 9: API Endpoints Use Correct HTTP Methods**
    - **Validates: Requirements 6.1, 6.2, 6.3, 6.4, 6.5**
    - Test that pages use correct HTTP methods for operations
  
  - [x]* 14.2 Write property test for loading states (Property 10)
    - **Property 10: Loading States Are Handled**
    - **Validates: Requirements 6.6**
    - Test that pages display loading indicators during fetch
  
  - [x]* 14.3 Write property test for error states (Property 11)
    - **Property 11: Error States Are Handled**
    - **Validates: Requirements 6.7**
    - Test that pages display error messages on API failures

- [x] 15. Implement property-based tests for styling
  - [x]* 15.1 Write property test for Tailwind CSS usage (Property 12)
    - **Property 12: Tailwind CSS Classes Are Used**
    - **Validates: Requirements 7.1, 7.5**
    - Test that all pages use Tailwind utility classes
  
  - [x]* 15.2 Write property test for layout components (Property 13)
    - **Property 13: Layout Components Are Used**
    - **Validates: Requirements 7.3**
    - Test that pages follow existing layout patterns

- [x] 16. Implement property-based tests for form validation
  - [x]* 16.1 Write property test for validation error display (Property 14)
    - **Property 14: Form Validation Displays Errors**
    - **Validates: Requirements 8.1**
    - Test that invalid submissions display field-level errors
  
  - [x]* 16.2 Write property test for required field validation (Property 15)
    - **Property 15: Required Field Validation**
    - **Validates: Requirements 8.2**
    - Test that missing required fields prevent submission
  
  - [x]* 16.3 Write property test for Zod schema usage (Property 16)
    - **Property 16: Zod Schema Validation**
    - **Validates: Requirements 8.4**
    - Test that pages use existing Zod schemas where available
  
  - [x]* 16.4 Write property test for submit button state (Property 17)
    - **Property 17: Submit Button State Management**
    - **Validates: Requirements 8.5, 8.6**
    - Test that submit buttons are disabled during submission

- [x] 17. Implement property-based tests for empty states
  - [x]* 17.1 Write property test for empty state display (Property 18)
    - **Property 18: Empty State Display**
    - **Validates: Requirements 9.1, 9.2**
    - Test that list pages show empty state when no data
  
  - [x]* 17.2 Write property test for empty state consistency (Property 19)
    - **Property 19: Empty State Consistency**
    - **Validates: Requirements 9.3**
    - Test that empty states follow consistent format

- [x] 18. Implement property-based tests for accessibility
  - [x]* 18.1 Write property test for ARIA labels (Property 20)
    - **Property 20: ARIA Labels on Interactive Elements**
    - **Validates: Requirements 10.1**
    - Test that interactive elements have ARIA labels
  
  - [x]* 18.2 Write property test for semantic HTML (Property 21)
    - **Property 21: Semantic HTML Usage**
    - **Validates: Requirements 10.3**
    - Test that pages use semantic HTML elements
  
  - [x]* 18.3 Write property test for error message accessibility (Property 22)
    - **Property 22: Error Message Accessibility**
    - **Validates: Requirements 10.5**
    - Test that error messages have ARIA attributes
  
  - [x]* 18.4 Write property test for focus indicators (Property 23)
    - **Property 23: Focus Indicators Present**
    - **Validates: Requirements 10.6**
    - Test that interactive elements have focus indicators

- [x] 19. Final checkpoint - Complete validation
  - Run all unit tests and property-based tests
  - Verify all 21 pages are functional
  - Verify all 25 correctness properties pass
  - Ensure all tests pass
  - Ask the user if questions arise

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Property-based tests use fast-check with minimum 100 iterations
- All 25 correctness properties from the design document are covered
- Implementation follows existing Next.js App Router patterns
- Pages use TypeScript for type safety
- Styling uses Tailwind CSS and existing UI components
- API integration uses existing route structure with demo data
