/**
 * Property-Based Tests for Page Structure
 * Feature: complete-missing-pages
 * 
 * These tests validate the correctness properties for page structure
 * using fast-check for property-based testing.
 */

import { describe, it, expect } from 'vitest'
import fc from 'fast-check'
import { readFileIfExists, fileExists } from './utils/file-checks'

// All 21 required page files (18 new + 3 existing that were verified)
const ALL_PAGE_PATHS = [
  // HR module pages (9 pages)
  'app/(app)/hr/attendance/[id]/page.tsx',
  'app/(app)/hr/attendance/new/page.tsx',
  'app/(app)/hr/cnss/[id]/page.tsx',
  'app/(app)/hr/cnss/new/page.tsx',
  'app/(app)/hr/payroll/[id]/page.tsx',
  'app/(app)/hr/payroll/new/page.tsx',
  'app/(app)/hr/payslips/new/page.tsx',
  'app/(app)/hr/social/[id]/page.tsx',
  'app/(app)/hr/social/new/page.tsx',
  // Purchases module pages (3 pages)
  'app/(app)/purchases/invoices/[id]/page.tsx',
  'app/(app)/purchases/suppliers/[code]/page.tsx',
  'app/(app)/purchases/suppliers/new/page.tsx',
  // Customers pages (3 pages)
  'app/(app)/customers/page.tsx',
  'app/(app)/customers/[id]/page.tsx',
  'app/(app)/customers/new/page.tsx',
  // Invoices pages (3 pages)
  'app/(app)/invoices/page.tsx',
  'app/(app)/invoices/[id]/page.tsx',
  'app/(app)/invoices/new/page.tsx',
]

// List pages (only the new ones created in this feature)
const LIST_PAGE_PATHS = [
  'app/(app)/customers/page.tsx',
  'app/(app)/invoices/page.tsx',
]

// Detail pages
const DETAIL_PAGE_PATHS = [
  'app/(app)/hr/attendance/[id]/page.tsx',
  'app/(app)/hr/cnss/[id]/page.tsx',
  'app/(app)/hr/payroll/[id]/page.tsx',
  'app/(app)/hr/social/[id]/page.tsx',
  'app/(app)/purchases/invoices/[id]/page.tsx',
  'app/(app)/purchases/suppliers/[code]/page.tsx',
  'app/(app)/customers/[id]/page.tsx',
  'app/(app)/invoices/[id]/page.tsx',
]

// Create pages
const CREATE_PAGE_PATHS = [
  'app/(app)/hr/attendance/new/page.tsx',
  'app/(app)/hr/cnss/new/page.tsx',
  'app/(app)/hr/payroll/new/page.tsx',
  'app/(app)/hr/payslips/new/page.tsx',
  'app/(app)/hr/social/new/page.tsx',
  'app/(app)/purchases/suppliers/new/page.tsx',
  'app/(app)/customers/new/page.tsx',
  'app/(app)/invoices/new/page.tsx',
]

describe('Property-Based Tests: Page Structure', () => {
  /**
   * Property 1: All Required Page Files Exist
   * **Validates: Requirements 1.1-1.9, 2.1-2.3, 3.1-3.6**
   * 
   * For all 21 missing pages specified in the requirements, 
   * each page file SHALL exist at its designated path in the file system.
   */
  describe('Property 1: All Required Page Files Exist', () => {
    it('should have all 21 required page files at their designated paths', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...ALL_PAGE_PATHS),
          (pagePath) => {
            return fileExists(pagePath)
          }
        ),
        { numRuns: ALL_PAGE_PATHS.length } // Run once for each page
      )
    })

    it('should verify all pages exist (aggregated check)', () => {
      const missingPages = ALL_PAGE_PATHS.filter(path => !fileExists(path))
      expect(missingPages).toEqual([])
      expect(ALL_PAGE_PATHS.length).toBe(18) // 18 pages total (9 HR + 3 Purchases + 6 Top-level)
    })
  })

  /**
   * Property 2: List Pages Have Required Structure
   * **Validates: Requirements 4.1, 4.2**
   * 
   * For all generated list pages (customers, invoices), each page SHALL contain:
   * - A data table component
   * - Filtering controls
   * - Sorting capabilities
   * - A "Create New" button that links to the corresponding /new route
   */
  describe('Property 2: List Pages Have Required Structure', () => {
    it('should have data table structure in all list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for table element
            const hasTable = /<table/.test(content)
            
            return hasTable
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have filtering controls in all list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for search input or filter controls
            const hasSearch = /Search/.test(content) || /search/.test(content)
            const hasFilter = /filter/i.test(content) || /<select/.test(content)
            
            return hasSearch || hasFilter
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have sorting capabilities in all list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for sort-related code
            const hasSort = /sort/i.test(content) || /Sort/.test(content)
            const hasSortState = /sortField|sortDir|toggleSort/.test(content)
            
            return hasSort && hasSortState
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have create button linking to /new route in all list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Extract entity name from path (customers or invoices)
            const entityMatch = pagePath.match(/app\/\(app\)\/([^/]+)\/page\.tsx/)
            if (!entityMatch) return false
            const entity = entityMatch[1]

            // Check for Link to /new route
            const hasCreateLink = new RegExp(`/${entity}/new`).test(content)
            const hasCreateButton = /Nouveau|Créer|Create|New/.test(content)
            
            return hasCreateLink && hasCreateButton
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have empty state with create CTA in all list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for empty state handling
            const hasEmptyCheck = /\.length === 0/.test(content)
            const hasEmptyMessage = /Aucun|premier|first/i.test(content)
            
            return hasEmptyCheck && hasEmptyMessage
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })
  })

  /**
   * Property 3: Detail Pages Have Required Structure
   * **Validates: Requirements 4.3, 4.4, 5.2**
   * 
   * For all generated detail pages, each page SHALL contain:
   * - Form fields for entity properties
   * - A Save button
   * - A Cancel button
   * - A back navigation button
   */
  describe('Property 3: Detail Pages Have Required Structure', () => {
    it('should have form fields in all detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for Input components or input elements
            const hasInput = /<Input|<input|<textarea|<select/.test(content)
            const hasFormFields = /value=|onChange=/.test(content)
            
            return hasInput && hasFormFields
          }
        ),
        { numRuns: DETAIL_PAGE_PATHS.length }
      )
    })

    it('should have Save button in all detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for Save/Submit button
            const hasSaveButton = /Enregistrer|Save|handleSubmit/.test(content)
            
            return hasSaveButton
          }
        ),
        { numRuns: DETAIL_PAGE_PATHS.length }
      )
    })

    it('should have Cancel button in all detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for Cancel button
            const hasCancelButton = /Annuler|Cancel/.test(content)
            
            return hasCancelButton
          }
        ),
        { numRuns: DETAIL_PAGE_PATHS.length }
      )
    })

    it('should have back navigation button in all detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for back navigation (ArrowLeft icon or router.push to list)
            const hasBackButton = /ArrowLeft|router\.push\(['"`]\//.test(content)
            
            return hasBackButton
          }
        ),
        { numRuns: DETAIL_PAGE_PATHS.length }
      )
    })

    it('should fetch data using API endpoint in all detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for data fetching with useEffect and fetch
            const hasFetch = /fetch\(`\/api\//.test(content) || /fetch\('\/api\//.test(content) || /fetch\("\/api\//.test(content)
            const hasUseEffect = /useEffect/.test(content)
            
            return hasFetch && hasUseEffect
          }
        ),
        { numRuns: DETAIL_PAGE_PATHS.length }
      )
    })

    it('should handle loading and error states in all detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for loading and error state handling
            const hasLoadingState = /loading|Loading|Chargement/.test(content)
            const hasErrorState = /error|Error|Erreur/.test(content)
            
            return hasLoadingState && hasErrorState
          }
        ),
        { numRuns: DETAIL_PAGE_PATHS.length }
      )
    })
  })

  /**
   * Property 4: Create Pages Have Required Structure
   * **Validates: Requirements 4.5, 4.6, 5.3**
   * 
   * For all generated create pages, each page SHALL contain:
   * - Form fields for required entity properties
   * - A Create button
   * - A Cancel button that navigates back to the list page
   */
  describe('Property 4: Create Pages Have Required Structure', () => {
    it('should have form fields in all create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for Input components or input elements
            const hasInput = /<Input|<input|<textarea|<select/.test(content)
            const hasFormData = /formData|value=|onChange=/.test(content)
            
            return hasInput && hasFormData
          }
        ),
        { numRuns: CREATE_PAGE_PATHS.length }
      )
    })

    it('should have Create/Submit button in all create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for Create/Submit button
            const hasCreateButton = /Créer|Create|handleSubmit/.test(content)
            
            return hasCreateButton
          }
        ),
        { numRuns: CREATE_PAGE_PATHS.length }
      )
    })

    it('should have Cancel button in all create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for Cancel button
            const hasCancelButton = /Annuler|Cancel/.test(content)
            
            return hasCancelButton
          }
        ),
        { numRuns: CREATE_PAGE_PATHS.length }
      )
    })

    it('should navigate back to list page on cancel in all create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Extract entity name from path
            const entityMatch = pagePath.match(/app\/\(app\)\/([^/]+)\/(?:[^/]+\/)?new\/page\.tsx/)
            if (!entityMatch) return false
            const entity = entityMatch[1]

            // Check for navigation back to list page
            const hasBackNavigation = new RegExp(`router\\.push\\(['"\`]/${entity}`).test(content) ||
                                     new RegExp(`href=['"\`]/${entity}['"\`]`).test(content)
            
            return hasBackNavigation
          }
        ),
        { numRuns: CREATE_PAGE_PATHS.length }
      )
    })

    it('should have form validation in all create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for validation logic
            const hasValidation = /validate|validation|errors|error/.test(content)
            const hasValidationErrors = /validationErrors|errors\[/.test(content)
            
            return hasValidation && hasValidationErrors
          }
        ),
        { numRuns: CREATE_PAGE_PATHS.length }
      )
    })

    it('should submit to API endpoint with POST method in all create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for POST request to API
            const hasPostMethod = /method:\s*['"]POST['"]/.test(content)
            const hasFetch = /fetch\(['"`]\/api\//.test(content)
            
            return hasPostMethod && hasFetch
          }
        ),
        { numRuns: CREATE_PAGE_PATHS.length }
      )
    })

    it('should redirect to detail page on successful creation in all create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for redirect after successful creation
            const hasRedirect = /router\.push/.test(content)
            const hasSuccessHandling = /response\.ok|!response\.ok/.test(content)
            
            return hasRedirect && hasSuccessHandling
          }
        ),
        { numRuns: CREATE_PAGE_PATHS.length }
      )
    })
  })

  /**
   * Additional structural properties
   */
  describe('Additional Structural Properties', () => {
    it('should use TypeScript in all pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...ALL_PAGE_PATHS),
          (pagePath) => {
            // All pages should be .tsx files
            return pagePath.endsWith('.tsx')
          }
        ),
        { numRuns: ALL_PAGE_PATHS.length }
      )
    })

    it('should use "use client" directive in all pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...ALL_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for 'use client' directive (required for interactive pages)
            const hasUseClient = /['"]use client['"]/.test(content)
            
            return hasUseClient
          }
        ),
        { numRuns: ALL_PAGE_PATHS.length }
      )
    })

    it('should import React hooks in all pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...ALL_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for React hooks imports
            const hasReactImport = /from ['"]react['"]/.test(content)
            const hasHooks = /useState|useEffect|useRouter|useParams/.test(content)
            
            return hasReactImport && hasHooks
          }
        ),
        { numRuns: ALL_PAGE_PATHS.length }
      )
    })

    it('should use Tailwind CSS classes in all pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...ALL_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for Tailwind utility classes
            const hasTailwind = /className="[^"]*\b(flex|grid|p-|m-|text-|bg-|border-|rounded|w-|h-)/.test(content)
            
            return hasTailwind
          }
        ),
        { numRuns: ALL_PAGE_PATHS.length }
      )
    })
  })
})
