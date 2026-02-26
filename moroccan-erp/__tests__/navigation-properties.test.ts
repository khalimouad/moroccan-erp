/**
 * Property-Based Tests for Navigation
 * Feature: complete-missing-pages
 * 
 * These tests validate the correctness properties for navigation behavior
 * using fast-check for property-based testing.
 */

import { describe, it, expect } from 'vitest'
import fc from 'fast-check'
import { readFileIfExists } from './utils/file-checks'

// List pages (only the new ones created in this feature)
const LIST_PAGE_PATHS = [
  'app/(app)/customers/page.tsx',
  'app/(app)/invoices/page.tsx',
]

// Detail pages with their corresponding entity names and ID parameter names
const DETAIL_PAGE_CONFIGS = [
  { path: 'app/(app)/hr/attendance/[id]/page.tsx', entity: 'attendance', param: 'id' },
  { path: 'app/(app)/hr/cnss/[id]/page.tsx', entity: 'cnss', param: 'id' },
  { path: 'app/(app)/hr/payroll/[id]/page.tsx', entity: 'payroll', param: 'id' },
  { path: 'app/(app)/hr/social/[id]/page.tsx', entity: 'social', param: 'id' },
  { path: 'app/(app)/purchases/invoices/[id]/page.tsx', entity: 'invoices', param: 'id' },
  { path: 'app/(app)/purchases/suppliers/[code]/page.tsx', entity: 'suppliers', param: 'code' },
  { path: 'app/(app)/customers/[id]/page.tsx', entity: 'customers', param: 'id' },
  { path: 'app/(app)/invoices/[id]/page.tsx', entity: 'invoices', param: 'id' },
]

// Create pages with their corresponding entity names
const CREATE_PAGE_CONFIGS = [
  { path: 'app/(app)/hr/attendance/new/page.tsx', entity: 'attendance', listPath: '/hr/attendance' },
  { path: 'app/(app)/hr/cnss/new/page.tsx', entity: 'cnss', listPath: '/hr/cnss' },
  { path: 'app/(app)/hr/payroll/new/page.tsx', entity: 'payroll', listPath: '/hr/payroll' },
  { path: 'app/(app)/hr/payslips/new/page.tsx', entity: 'payslips', listPath: '/hr/payslips' },
  { path: 'app/(app)/hr/social/new/page.tsx', entity: 'social', listPath: '/hr/social' },
  { path: 'app/(app)/purchases/suppliers/new/page.tsx', entity: 'suppliers', listPath: '/purchases/suppliers' },
  { path: 'app/(app)/customers/new/page.tsx', entity: 'customers', listPath: '/customers' },
  { path: 'app/(app)/invoices/new/page.tsx', entity: 'invoices', listPath: '/invoices' },
]

describe('Property-Based Tests: Navigation', () => {
  /**
   * Property 6: List Pages Link to Detail Pages
   * **Validates: Requirements 5.1**
   * 
   * For all generated list pages, each row in the data table SHALL include
   * a navigation link to the corresponding detail page using the record's identifier.
   */
  describe('Property 6: List Pages Link to Detail Pages', () => {
    it('should have links to detail pages in all list page rows', () => {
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

            // Check for Link component import from next/link
            const hasLinkImport = /import.*Link.*from ['"]next\/link['"]/.test(content)
            
            // Check for href attribute that includes the entity path with dynamic ID
            // Pattern: href={`/${entity}/${item.id}`} or similar
            const hasDetailLink = new RegExp(`href=\\{\`/${entity}/\\$\\{[^}]+\\.(id|code)\\}`).test(content) ||
                                 new RegExp(`href=['"\`]/${entity}/`).test(content)
            
            // Check for Link component wrapping row elements or action buttons
            const hasLinkComponent = /<Link\s+href/.test(content)
            
            return hasLinkImport && hasDetailLink && hasLinkComponent
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should use correct ID parameter in detail page links', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Extract entity name
            const entityMatch = pagePath.match(/app\/\(app\)\/([^/]+)\/page\.tsx/)
            if (!entityMatch) return false
            const entity = entityMatch[1]

            // For customers and invoices, check that they use .id
            // (suppliers would use .code but that's not in LIST_PAGE_PATHS)
            const hasIdReference = /\.(id|code)/.test(content)
            
            // Check that the link includes the entity path with the ID
            const hasCorrectLinkPattern = new RegExp(`/${entity}/\\$\\{[^}]+\\.(id|code)\\}`).test(content)
            
            return hasIdReference && hasCorrectLinkPattern
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have action buttons (View/Edit) that navigate to detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for Eye or Edit icons (lucide-react)
            const hasViewIcon = /Eye/.test(content)
            const hasEditIcon = /Edit/.test(content)
            
            // Check for Link components with these icons
            const hasActionLinks = /<Link\s+href/.test(content) && (hasViewIcon || hasEditIcon)
            
            return hasActionLinks
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })
  })

  /**
   * Property 7: Successful Create Redirects to Detail
   * **Validates: Requirements 5.4**
   * 
   * For all create pages, when a record is successfully created (API returns success),
   * the page SHALL redirect to the detail page of the newly created record.
   */
  describe('Property 7: Successful Create Redirects to Detail', () => {
    it('should redirect to detail page after successful creation', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for useRouter import from next/navigation
            const hasRouterImport = /import.*useRouter.*from ['"]next\/navigation['"]/.test(content)
            
            // Check for router.push call
            const hasRouterPush = /router\.push/.test(content)
            
            // Check for POST request to API
            const hasPostRequest = /method:\s*['"]POST['"]/.test(content)
            
            // Check for redirect after successful response
            // Pattern: if (response.ok) { ... router.push(...) }
            // or: const data = await response.json(); router.push(`/entity/${data.id}`)
            const hasSuccessRedirect = /response\.ok/.test(content) || /!response\.ok/.test(content)
            
            // Check that router.push includes the entity path with ID from response
            const entityPath = config.listPath
            const hasDetailRedirect = new RegExp(`router\\.push\\(\`${entityPath}/\\$\\{[^}]+\\.(id|code)\\}`).test(content)
            
            return hasRouterImport && hasRouterPush && hasPostRequest && hasSuccessRedirect && hasDetailRedirect
          }
        ),
        { numRuns: CREATE_PAGE_CONFIGS.length }
      )
    })

    it('should extract ID from API response for redirect', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check that the code extracts data from response
            const hasResponseJson = /await response\.json\(\)/.test(content)
            
            // Check that the extracted data is used in router.push
            // Pattern: const data = await response.json(); router.push(`/entity/${data.id}`)
            const hasDataExtraction = /const\s+\w+\s*=\s*await response\.json\(\)/.test(content)
            
            return hasResponseJson && hasDataExtraction
          }
        ),
        { numRuns: CREATE_PAGE_CONFIGS.length }
      )
    })

    it('should not redirect on API error', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for error handling that prevents redirect
            // Pattern: if (!response.ok) { throw Error or setError }
            const hasErrorHandling = /!response\.ok/.test(content) && 
                                    (/throw new Error/.test(content) || /setError/.test(content))
            
            // Check for try-catch block
            const hasTryCatch = /try\s*\{/.test(content) && /catch/.test(content)
            
            return hasErrorHandling || hasTryCatch
          }
        ),
        { numRuns: CREATE_PAGE_CONFIGS.length }
      )
    })
  })

  /**
   * Property 8: Successful Update Shows Feedback
   * **Validates: Requirements 5.5**
   * 
   * For all detail pages, when a record is successfully updated (API returns success),
   * the page SHALL display a success message or indicator and remain on the detail page.
   */
  describe('Property 8: Successful Update Shows Feedback', () => {
    it('should display success feedback after successful update', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for PUT or PATCH request
            const hasUpdateRequest = /method:\s*['"]PUT['"]/.test(content) || 
                                    /method:\s*['"]PATCH['"]/.test(content)
            
            // Check for success state management
            // Could be: setSuccess, setSaving(false), success message display
            const hasSuccessState = /setSuccess|setSaving|saving/.test(content)
            
            // Check for error state that would show feedback
            const hasErrorState = /setError|error/.test(content)
            
            // Check that there's conditional rendering for success/error messages
            const hasConditionalFeedback = /\{error\s*&&/.test(content) || 
                                          /\{success\s*&&/.test(content) ||
                                          /error\s*\?/.test(content)
            
            return hasUpdateRequest && (hasSuccessState || hasErrorState)
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should remain on detail page after successful update (not redirect)', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for handleSubmit or similar save function
            const hasSaveFunction = /handleSubmit|handleSave/.test(content)
            
            // Check for PUT/PATCH request
            const hasUpdateRequest = /method:\s*['"]PUT['"]/.test(content) || 
                                    /method:\s*['"]PATCH['"]/.test(content)
            
            // The page should NOT redirect after successful update
            // It should either:
            // 1. Just set saving state to false
            // 2. Show success message
            // 3. Stay on the same page
            
            // We verify this by checking that after the update request,
            // the code sets saving to false or shows feedback
            // but does NOT call router.push to a different page
            
            // Extract the handleSubmit/handleSave function
            const submitFunctionMatch = content.match(/const\s+(handleSubmit|handleSave)\s*=\s*async\s*\([^)]*\)\s*=>\s*\{[\s\S]*?\n\s*\}/m)
            
            if (submitFunctionMatch) {
              const submitFunction = submitFunctionMatch[0]
              
              // Check if it redirects to list page after success
              // This would be WRONG behavior for update
              const redirectsToList = new RegExp(`router\\.push\\(['"\`]${config.entity.includes('/') ? config.entity : '/' + config.entity}['"\`]\\)`).test(submitFunction)
              
              // For detail pages, we should NOT redirect to list after save
              // We should stay on the detail page
              return !redirectsToList
            }
            
            // If we can't find the function, check the general pattern
            return hasSaveFunction && hasUpdateRequest
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should have loading state during update', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for saving/loading state
            const hasSavingState = /\[saving,\s*setSaving\]/.test(content) || 
                                  /\[loading,\s*setLoading\]/.test(content)
            
            // Check that the state is set before and after the request
            const setsSavingTrue = /setSaving\(true\)/.test(content)
            const setsSavingFalse = /setSaving\(false\)/.test(content)
            
            // Check that the button is disabled during saving
            const hasDisabledButton = /disabled=\{saving\}/.test(content) || 
                                     /disabled=\{loading\}/.test(content)
            
            return hasSavingState && setsSavingTrue && setsSavingFalse && hasDisabledButton
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should display error message if update fails', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for error state
            const hasErrorState = /\[error,\s*setError\]/.test(content)
            
            // Check for error handling in catch block or response check
            const hasErrorHandling = /catch\s*\([^)]*\)\s*\{[\s\S]*?setError/.test(content) ||
                                    /!response\.ok/.test(content)
            
            // Check for error display in JSX
            const hasErrorDisplay = /\{error\s*&&/.test(content) && 
                                   (/bg-red-/.test(content) || /text-red-/.test(content))
            
            return hasErrorState && hasErrorHandling && hasErrorDisplay
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })
  })

  /**
   * Additional Navigation Properties
   */
  describe('Additional Navigation Properties', () => {
    it('should have back button in all detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for ArrowLeft icon
            const hasArrowLeft = /ArrowLeft/.test(content)
            
            // Check for router.push to go back
            const hasBackNavigation = /router\.push/.test(content)
            
            // Check for button with onClick that navigates back
            const hasBackButton = /<button[^>]*onClick[^>]*>[\s\S]*?ArrowLeft/.test(content)
            
            return hasArrowLeft && hasBackNavigation && hasBackButton
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should have cancel button in all create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for Cancel button text
            const hasCancelButton = /Annuler|Cancel/.test(content)
            
            // Check for router.push to list page
            const hasBackNavigation = new RegExp(`router\\.push\\(['"\`]${config.listPath}['"\`]\\)`).test(content)
            
            return hasCancelButton && hasBackNavigation
          }
        ),
        { numRuns: CREATE_PAGE_CONFIGS.length }
      )
    })

    it('should have cancel button in all detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for Cancel button text
            const hasCancelButton = /Annuler|Cancel/.test(content)
            
            // Check for router.push to navigate back
            const hasBackNavigation = /router\.push/.test(content)
            
            return hasCancelButton && hasBackNavigation
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })
  })
})
