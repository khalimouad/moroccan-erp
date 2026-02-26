/**
 * Property-Based Tests for API Integration
 * Feature: complete-missing-pages
 * 
 * These tests validate the correctness properties for API integration behavior
 * using fast-check for property-based testing.
 */

import { describe, it } from 'vitest'
import fc from 'fast-check'
import { readFileIfExists } from './utils/file-checks'

// List pages (only the new ones created in this feature)
const LIST_PAGE_PATHS = [
  'app/(app)/customers/page.tsx',
  'app/(app)/invoices/page.tsx',
]

// Detail pages with their corresponding API paths
const DETAIL_PAGE_CONFIGS = [
  { path: 'app/(app)/hr/attendance/[id]/page.tsx', apiPath: '/api/hr/attendance', param: 'id' },
  { path: 'app/(app)/hr/cnss/[id]/page.tsx', apiPath: '/api/hr/cnss', param: 'id' },
  { path: 'app/(app)/hr/payroll/[id]/page.tsx', apiPath: '/api/hr/payroll', param: 'id' },
  { path: 'app/(app)/hr/social/[id]/page.tsx', apiPath: '/api/hr/social', param: 'id' },
  { path: 'app/(app)/purchases/invoices/[id]/page.tsx', apiPath: '/api/purchases/invoices', param: 'id' },
  { path: 'app/(app)/purchases/suppliers/[code]/page.tsx', apiPath: '/api/suppliers', param: 'code' },
  { path: 'app/(app)/customers/[id]/page.tsx', apiPath: '/api/customers', param: 'id' },
  { path: 'app/(app)/invoices/[id]/page.tsx', apiPath: '/api/invoices', param: 'id' },
]

// Create pages with their corresponding API paths
const CREATE_PAGE_CONFIGS = [
  { path: 'app/(app)/hr/attendance/new/page.tsx', apiPath: '/api/hr/attendance' },
  { path: 'app/(app)/hr/cnss/new/page.tsx', apiPath: '/api/hr/cnss' },
  { path: 'app/(app)/hr/payroll/new/page.tsx', apiPath: '/api/hr/payroll' },
  { path: 'app/(app)/hr/payslips/new/page.tsx', apiPath: '/api/hr/payslips' },
  { path: 'app/(app)/hr/social/new/page.tsx', apiPath: '/api/hr/social' },
  { path: 'app/(app)/purchases/suppliers/new/page.tsx', apiPath: '/api/suppliers' },
  { path: 'app/(app)/customers/new/page.tsx', apiPath: '/api/customers' },
  { path: 'app/(app)/invoices/new/page.tsx', apiPath: '/api/invoices' },
]

describe('Property-Based Tests: API Integration', () => {
  /**
   * Property 9: API Endpoints Use Correct HTTP Methods
   * **Validates: Requirements 6.1, 6.2, 6.3, 6.4, 6.5**
   * 
   * For all generated pages, list pages SHALL use GET requests, detail pages SHALL use 
   * GET for fetching and PUT/PATCH for updating, create pages SHALL use POST for creating,
   * and all pages SHALL use the correct API route structure (/api/{module}/{entity}).
   */
  describe('Property 9: API Endpoints Use Correct HTTP Methods', () => {
    it('should use GET method for fetching data in list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Extract entity name from path
            const entityMatch = pagePath.match(/app\/\(app\)\/([^/]+)\/page\.tsx/)
            if (!entityMatch) return false
            const entity = entityMatch[1]

            // Check for fetch call to API endpoint
            const hasFetchCall = /fetch\(['"`]\/api\//.test(content)
            
            // Check that the API path matches the entity
            const hasCorrectApiPath = new RegExp(`fetch\\(['"\`]/api/${entity}['"\`]\\)`).test(content)
            
            // Check that there's no explicit method (defaults to GET)
            // or explicitly uses GET method
            const fetchCallMatch = content.match(/fetch\(['"`]\/api\/[^'"`]+['"`](?:,\s*\{[^}]*\})?/)
            if (fetchCallMatch) {
              const fetchCall = fetchCallMatch[0]
              // If there's a method specified, it should be GET
              if (/method:\s*['"]/.test(fetchCall)) {
                return /method:\s*['"]GET['"]/.test(fetchCall)
              }
              // No method specified means GET (default)
              return true
            }
            
            return hasFetchCall && hasCorrectApiPath
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should use GET method for fetching data in detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for fetch call to API endpoint with ID parameter
            const hasFetchWithId = new RegExp(`fetch\\(\`${config.apiPath}/\\$\\{[^}]+\\}`).test(content)
            
            // Check that there's no explicit method in the initial fetch (defaults to GET)
            // Look for the useEffect fetch call
            const useEffectMatch = content.match(/useEffect\([^{]*\{[\s\S]*?\}, \[[^\]]*\]\)/)
            if (useEffectMatch) {
              const useEffectBlock = useEffectMatch[0]
              // Check if fetch in useEffect has no method or GET method
              const fetchMatch = useEffectBlock.match(/fetch\([^)]+\)/)
              if (fetchMatch) {
                const fetchCall = fetchMatch[0]
                // Should not have POST, PUT, PATCH, DELETE methods
                return !/method:\s*['"](POST|PUT|PATCH|DELETE)['"]/.test(fetchCall)
              }
            }
            
            return hasFetchWithId
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should use PUT or PATCH method for updating data in detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for PUT or PATCH method in update/save function
            const hasPutMethod = /method:\s*['"]PUT['"]/.test(content)
            const hasPatchMethod = /method:\s*['"]PATCH['"]/.test(content)
            
            // Check that the update fetch includes the ID parameter
            const hasUpdateWithId = new RegExp(`fetch\\(\`${config.apiPath}/\\$\\{[^}]+\\}`, 'i').test(content)
            
            return (hasPutMethod || hasPatchMethod) && hasUpdateWithId
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should use POST method for creating data in create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for POST method
            const hasPostMethod = /method:\s*['"]POST['"]/.test(content)
            
            // Check for fetch call to correct API endpoint
            const hasCorrectApiPath = new RegExp(`fetch\\(['"\`]${config.apiPath}['"\`]`).test(content)
            
            // Check that Content-Type header is set to application/json
            const hasJsonContentType = /['"]Content-Type['"]\s*:\s*['"]application\/json['"]/.test(content)
            
            // Check that body is stringified JSON
            const hasJsonBody = /body:\s*JSON\.stringify/.test(content)
            
            return hasPostMethod && hasCorrectApiPath && hasJsonContentType && hasJsonBody
          }
        ),
        { numRuns: CREATE_PAGE_CONFIGS.length }
      )
    })

    it('should use correct API route structure for all pages', () => {
      const allConfigs = [
        ...LIST_PAGE_PATHS.map(path => {
          const entityMatch = path.match(/app\/\(app\)\/([^/]+)\/page\.tsx/)
          return { path, apiPath: `/api/${entityMatch?.[1]}` }
        }),
        ...DETAIL_PAGE_CONFIGS,
        ...CREATE_PAGE_CONFIGS,
      ]

      fc.assert(
        fc.property(
          fc.constantFrom(...allConfigs),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check that API calls use the correct structure
            const hasFetchCall = /fetch\(['"`]\/api\//.test(content)
            
            // Check that the API path is present in the file
            const hasCorrectApiPath = content.includes(config.apiPath)
            
            return hasFetchCall && hasCorrectApiPath
          }
        ),
        { numRuns: allConfigs.length }
      )
    })

    it('should include proper headers for POST/PUT/PATCH requests', () => {
      const writeConfigs = [...DETAIL_PAGE_CONFIGS, ...CREATE_PAGE_CONFIGS]

      fc.assert(
        fc.property(
          fc.constantFrom(...writeConfigs),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Find all fetch calls with POST, PUT, or PATCH methods
            const fetchMatches = content.match(/fetch\([^)]+\{[^}]*method:\s*['"](?:POST|PUT|PATCH)['"][^}]*\}/g)
            
            if (!fetchMatches || fetchMatches.length === 0) return false

            // Check that each write request has Content-Type header
            return fetchMatches.every(fetchCall => {
              return /headers:\s*\{[^}]*['"]Content-Type['"]\s*:\s*['"]application\/json['"]/.test(fetchCall)
            })
          }
        ),
        { numRuns: writeConfigs.length }
      )
    })
  })

  /**
   * Property 10: Loading States Are Handled
   * **Validates: Requirements 6.6**
   * 
   * For all generated pages that fetch data, each page SHALL display a loading indicator
   * while data is being fetched and hide it once the fetch completes (success or error).
   */
  describe('Property 10: Loading States Are Handled', () => {
    it('should have loading state management in list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for loading state declaration
            const hasLoadingState = /\[loading,\s*setLoading\]/.test(content) ||
                                   /useState<boolean>\(true\)/.test(content)
            
            // Check that loading is set to true before fetch
            const setsLoadingTrue = /setLoading\(true\)/.test(content)
            
            // Check that loading is set to false after fetch (in finally or after success/error)
            const setsLoadingFalse = /setLoading\(false\)/.test(content)
            
            return hasLoadingState && setsLoadingTrue && setsLoadingFalse
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should display loading indicator while fetching in list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for conditional rendering based on loading state
            const hasLoadingCheck = /if\s*\(\s*loading\s*\)/.test(content)
            
            // Check for loading UI elements
            const hasLoadingUI = /Chargement|Loading|loading|animate-spin/.test(content)
            
            // Check for early return when loading
            const hasLoadingReturn = /if\s*\(\s*loading\s*\)\s*(?:return|{)/.test(content)
            
            return hasLoadingCheck && hasLoadingUI && hasLoadingReturn
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have loading state management in detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for loading state declaration
            const hasLoadingState = /\[loading,\s*setLoading\]/.test(content)
            
            // Check that loading is set to true initially or before fetch
            const hasInitialLoading = /useState\(true\)/.test(content) || /setLoading\(true\)/.test(content)
            
            // Check that loading is set to false after fetch
            const setsLoadingFalse = /setLoading\(false\)/.test(content)
            
            return hasLoadingState && hasInitialLoading && setsLoadingFalse
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should display loading indicator while fetching in detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for conditional rendering based on loading state
            const hasLoadingCheck = /if\s*\(\s*loading\s*\)/.test(content)
            
            // Check for loading UI text
            const hasLoadingUI = /Chargement|Loading|loading/.test(content)
            
            return hasLoadingCheck && hasLoadingUI
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should have saving/submitting state in create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for loading/saving/submitting state
            const hasSavingState = /\[(loading|saving|submitting),\s*set(Loading|Saving|Submitting)\]/.test(content)
            
            // Check that state is set to true before submit
            const setsSavingTrue = /set(Loading|Saving|Submitting)\(true\)/.test(content)
            
            // Check that state is set to false after submit
            const setsSavingFalse = /set(Loading|Saving|Submitting)\(false\)/.test(content)
            
            return hasSavingState && setsSavingTrue && setsSavingFalse
          }
        ),
        { numRuns: CREATE_PAGE_CONFIGS.length }
      )
    })

    it('should disable submit button during submission in create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for disabled attribute based on loading/saving state
            const hasDisabledButton = /disabled=\{(loading|saving|submitting)\}/.test(content)
            
            // Check for button text that changes during submission
            const hasLoadingText = /\{(loading|saving|submitting)\s*\?\s*['"]/.test(content) ||
                                  /(Création|Enregistrement|Saving|Creating)\.\.\./.test(content)
            
            return hasDisabledButton && hasLoadingText
          }
        ),
        { numRuns: CREATE_PAGE_CONFIGS.length }
      )
    })

    it('should have saving state in detail pages for updates', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for saving state declaration
            const hasSavingState = /\[saving,\s*setSaving\]/.test(content)
            
            // Check that saving is set to true before update
            const setsSavingTrue = /setSaving\(true\)/.test(content)
            
            // Check that saving is set to false after update
            const setsSavingFalse = /setSaving\(false\)/.test(content)
            
            return hasSavingState && setsSavingTrue && setsSavingFalse
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should disable save button during update in detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for disabled attribute based on saving state
            const hasDisabledButton = /disabled=\{saving\}/.test(content)
            
            // Check for button text that changes during save
            const hasSavingText = /\{saving\s*\?\s*['"]/.test(content) ||
                                 /Enregistrement\.\.\./.test(content)
            
            return hasDisabledButton && hasSavingText
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })
  })

  /**
   * Property 11: Error States Are Handled
   * **Validates: Requirements 6.7**
   * 
   * For all generated pages that fetch data, when an API call fails,
   * each page SHALL display an appropriate error message to the user.
   */
  describe('Property 11: Error States Are Handled', () => {
    it('should have error state management in list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for error state declaration
            const hasErrorState = /\[error,\s*setError\]/.test(content)
            
            // Check for error handling in catch block or response check
            const hasErrorHandling = /catch\s*\([^)]*\)\s*\{[\s\S]*?setError/.test(content) ||
                                    (/!response\.ok/.test(content) && /throw/.test(content))
            
            return hasErrorState && hasErrorHandling
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should display error message in list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for conditional rendering of error message
            const hasErrorCheck = /if\s*\(\s*error\s*\)/.test(content)
            
            // Check for error display with red styling
            const hasErrorDisplay = /bg-red-/.test(content) && /text-red-/.test(content)
            
            // Check for error variable in JSX
            const hasErrorInJSX = /\{error\}/.test(content)
            
            return hasErrorCheck && hasErrorDisplay && hasErrorInJSX
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have error state management in detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for error state declaration
            const hasErrorState = /\[error,\s*setError\]/.test(content)
            
            // Check for error handling in catch block
            const hasErrorHandling = /catch\s*\([^)]*\)\s*\{[\s\S]*?setError/.test(content)
            
            return hasErrorState && hasErrorHandling
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should display error message in detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for conditional rendering of error message
            const hasErrorCheck = /if\s*\(\s*error/.test(content) || /\{error\s*&&/.test(content)
            
            // Check for error display with red styling
            const hasErrorDisplay = /bg-red-/.test(content) && /text-red-/.test(content)
            
            return hasErrorCheck && hasErrorDisplay
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should handle 404 errors in detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...DETAIL_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for response.ok check
            const hasResponseCheck = /!response\.ok/.test(content) || /response\.ok/.test(content)
            
            // Check for error throwing or setting when response is not ok
            const hasErrorOnBadResponse = /!response\.ok/.test(content) && 
                                         (/throw/.test(content) || /setError/.test(content))
            
            return hasResponseCheck && hasErrorOnBadResponse
          }
        ),
        { numRuns: DETAIL_PAGE_CONFIGS.length }
      )
    })

    it('should have error state management in create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for error state declaration
            const hasErrorState = /\[error,\s*setError\]/.test(content)
            
            // Check for error handling in catch block
            const hasErrorHandling = /catch\s*\([^)]*\)\s*\{[\s\S]*?setError/.test(content)
            
            // Check that error is cleared before new submission
            const clearsError = /setError\(null\)/.test(content)
            
            return hasErrorState && hasErrorHandling && clearsError
          }
        ),
        { numRuns: CREATE_PAGE_CONFIGS.length }
      )
    })

    it('should display error message in create pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...CREATE_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for conditional rendering of error message
            const hasErrorCheck = /\{error\s*&&/.test(content)
            
            // Check for error display with red styling
            const hasErrorDisplay = /bg-red-/.test(content) && /text-red-/.test(content)
            
            // Check for error variable in JSX
            const hasErrorInJSX = /\{error\}/.test(content)
            
            return hasErrorCheck && hasErrorDisplay && hasErrorInJSX
          }
        ),
        { numRuns: CREATE_PAGE_CONFIGS.length }
      )
    })

    it('should handle API errors with proper error messages', () => {
      const allConfigs = [
        ...LIST_PAGE_PATHS.map(path => ({ path })),
        ...DETAIL_PAGE_CONFIGS,
        ...CREATE_PAGE_CONFIGS,
      ]

      fc.assert(
        fc.property(
          fc.constantFrom(...allConfigs),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for error message extraction from response or error object
            const hasErrorMessageExtraction = 
              /err\.message/.test(content) ||
              /error\.message/.test(content) ||
              /data\.error/.test(content) ||
              /json\(\)/.test(content)
            
            // Check for fallback error message
            const hasFallbackMessage = /Failed to|Erreur|Error/.test(content)
            
            return hasErrorMessageExtraction && hasFallbackMessage
          }
        ),
        { numRuns: allConfigs.length }
      )
    })

    it('should reset error state on successful operations', () => {
      const writeConfigs = [...DETAIL_PAGE_CONFIGS, ...CREATE_PAGE_CONFIGS]

      fc.assert(
        fc.property(
          fc.constantFrom(...writeConfigs),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check that error is cleared before new operation
            const clearsError = /setError\(null\)/.test(content)
            
            return clearsError
          }
        ),
        { numRuns: writeConfigs.length }
      )
    })
  })
})
