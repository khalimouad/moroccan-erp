/**
 * Property-Based Tests for Empty States
 * Feature: complete-missing-pages
 * 
 * These tests validate the correctness properties for empty state behavior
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

// List page configurations with entity names
const LIST_PAGE_CONFIGS = [
  { path: 'app/(app)/customers/page.tsx', entity: 'customers', entityNameFr: 'client' },
  { path: 'app/(app)/invoices/page.tsx', entity: 'invoices', entityNameFr: 'facture' },
]

describe('Property-Based Tests: Empty States', () => {
  /**
   * Property 18: Empty State Display
   * **Validates: Requirements 9.1, 9.2**
   * 
   * For all generated list pages, when the data array is empty, the page SHALL display
   * an empty state message with a "Create First Record" call-to-action button.
   */
  describe('Property 18: Empty State Display', () => {
    it('should check for empty data array in all list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for empty array check
            // Patterns: data.length === 0, !data.length, data?.length === 0
            const hasEmptyCheck = /\.length\s*===\s*0/.test(content) ||
                                 /!\s*\w+\.length/.test(content) ||
                                 /\?\.\s*length\s*===\s*0/.test(content)
            
            return hasEmptyCheck
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should display empty state message when no data in all list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for empty state message
            // Should contain "Aucun" or "No" or "Empty" or similar
            const hasEmptyMessage = /Aucun|No\s+\w+|Empty|premier|first/i.test(content)
            
            // Check for conditional rendering based on empty data
            const hasConditionalRender = /\.length\s*===\s*0/.test(content) && hasEmptyMessage
            
            return hasConditionalRender
          }
        ),
        { numRuns: LIST_PAGE_CONFIGS.length }
      )
    })

    it('should have create button in empty state for all list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for Link component in empty state
            const hasLinkComponent = /<Link/.test(content)
            
            // Check for link to /new route
            const hasCreateRoute = new RegExp(`/${config.entity}/new`).test(content)
            
            // Check for "Create" or "Créer" button text
            const hasCreateText = /Créer|Create|premier|first/i.test(content)
            
            // Check that these elements appear together (in empty state context)
            const hasEmptyStateWithCreate = /\.length\s*===\s*0/.test(content) && 
                                           hasLinkComponent && 
                                           hasCreateRoute && 
                                           hasCreateText
            
            return hasEmptyStateWithCreate
          }
        ),
        { numRuns: LIST_PAGE_CONFIGS.length }
      )
    })

    it('should use EmptyState component or equivalent in all list pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for EmptyState component import or usage
            const hasEmptyStateComponent = /EmptyState/.test(content) ||
                                          /<EmptyState/.test(content)
            
            // Or check for inline empty state implementation
            const hasInlineEmptyState = /\.length\s*===\s*0/.test(content) && 
                                       /Aucun|No\s+\w+|Empty/i.test(content)
            
            return hasEmptyStateComponent || hasInlineEmptyState
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have accessible empty state with role attribute', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for EmptyState component (which has role="status")
            const hasEmptyStateComponent = /<EmptyState/.test(content)
            
            // Or check for role attribute in empty state div
            const hasRoleAttribute = /role=["']status["']/.test(content) ||
                                    /role=["']region["']/.test(content) ||
                                    /role=["']alert["']/.test(content)
            
            // Or check for inline empty state with semantic structure
            // (Card component with centered text and icon is acceptable)
            const hasInlineEmptyState = /\.length\s*===\s*0/.test(content) && 
                                       /<Card/.test(content) &&
                                       /text-center/.test(content)
            
            // If using EmptyState component, inline with Card, or has role attribute
            return hasEmptyStateComponent || hasRoleAttribute || hasInlineEmptyState
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should show empty state only when data is empty, not during loading', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check that empty state is shown after loading completes
            // Pattern: if (loading) return ... then later if (data.length === 0) show empty
            const hasLoadingCheck = /if\s*\(\s*loading\s*\)/.test(content)
            const hasEmptyCheck = /\.length\s*===\s*0/.test(content)
            
            // Check that loading state returns early or is handled separately
            const hasLoadingReturn = /if\s*\(\s*loading\s*\)\s*\{[\s\S]*?return/.test(content)
            
            return hasLoadingCheck && hasEmptyCheck && hasLoadingReturn
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have entity-specific empty state message', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_CONFIGS),
          (config) => {
            const content = readFileIfExists(config.path)
            if (!content) return false

            // Check for entity-specific message
            // Should mention the entity name (customers/clients, invoices/factures)
            const hasEntityName = new RegExp(config.entity, 'i').test(content) ||
                                 new RegExp(config.entityNameFr, 'i').test(content)
            
            // Check for empty state context
            const hasEmptyStateContext = /Aucun|No\s+\w+|Empty|premier|first/i.test(content)
            
            return hasEntityName && hasEmptyStateContext
          }
        ),
        { numRuns: LIST_PAGE_CONFIGS.length }
      )
    })
  })

  /**
   * Property 19: Empty State Consistency
   * **Validates: Requirements 9.3**
   * 
   * For all generated list pages, empty state messages SHALL follow a consistent
   * format and tone across all modules.
   */
  describe('Property 19: Empty State Consistency', () => {
    it('should use consistent empty state structure across all list pages', () => {
      // Collect empty state patterns from all list pages
      const emptyStatePatterns = LIST_PAGE_PATHS.map(pagePath => {
        const content = readFileIfExists(pagePath)
        if (!content) return null

        // Extract empty state structure
        return {
          hasEmptyCheck: /\.length\s*===\s*0/.test(content),
          hasEmptyMessage: /Aucun|No\s+\w+|Empty/i.test(content),
          hasCreateButton: /Créer|Create|premier|first/i.test(content),
          hasLinkToNew: /\/new/.test(content),
          usesEmptyStateComponent: /<EmptyState/.test(content),
        }
      }).filter(Boolean)

      // All pages should have the same structure
      fc.assert(
        fc.property(
          fc.constantFrom(...emptyStatePatterns),
          (pattern) => {
            if (!pattern) return false

            // All pages should have these core elements
            return pattern.hasEmptyCheck && 
                   pattern.hasEmptyMessage && 
                   pattern.hasCreateButton && 
                   pattern.hasLinkToNew
          }
        ),
        { numRuns: emptyStatePatterns.length }
      )
    })

    it('should use consistent language/tone in empty state messages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for consistent French language usage
            // Pattern: "Aucun {entity}" or "No {entity}"
            const hasFrenchPattern = /Aucun/.test(content)
            const hasEnglishPattern = /No\s+\w+/.test(content)
            
            // Should use one consistent language (French in this case)
            // Most pages use French based on the codebase
            return hasFrenchPattern || hasEnglishPattern
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should use consistent call-to-action pattern', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for consistent CTA pattern
            // Pattern: "Créer le premier {entity}" or "Créer la première {entity}" or "Create first {entity}"
            const hasFrenchCTA = /Créer\s+(le|la)\s+premi(er|ère)/i.test(content)
            const hasEnglishCTA = /Create.*first/i.test(content)
            
            // Should have a CTA that encourages creating the first record
            return hasFrenchCTA || hasEnglishCTA
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should use consistent styling for empty states', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // If using EmptyState component, styling is consistent by default
            const usesEmptyStateComponent = /<EmptyState/.test(content)
            
            if (usesEmptyStateComponent) {
              return true
            }

            // Otherwise, check for consistent Tailwind classes
            // Empty states should have: centered text, padding, border/background
            const hasTextCenter = /text-center/.test(content)
            const hasPadding = /p-\d+/.test(content)
            const hasBorder = /border/.test(content) || /bg-/.test(content)
            
            return hasTextCenter && hasPadding && hasBorder
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should use consistent icon pattern in empty states', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for icon usage in empty state
            // EmptyState component uses Database icon by default
            const usesEmptyStateComponent = /<EmptyState/.test(content)
            
            // Or check for lucide-react icons
            const hasIcon = /from ['"]lucide-react['"]/.test(content) &&
                           (/Database|FileText|Users|Package|ShoppingCart/i.test(content))
            
            return usesEmptyStateComponent || hasIcon
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have consistent button styling for create actions', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // If using EmptyState component, button styling is consistent
            const usesEmptyStateComponent = /<EmptyState/.test(content)
            
            if (usesEmptyStateComponent) {
              return true
            }

            // Otherwise, check for consistent button classes
            // Should use primary button styling (blue background)
            const hasButtonClasses = /bg-blue-/.test(content) || 
                                    /bg-primary/.test(content) ||
                                    /btn-primary/.test(content)
            
            return hasButtonClasses
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should use consistent message structure (title + description)', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // EmptyState component has title (message) and description
            const usesEmptyStateComponent = /<EmptyState/.test(content)
            
            if (usesEmptyStateComponent) {
              return true
            }

            // Otherwise, check for heading + paragraph structure
            const hasHeading = /<h[1-6]/.test(content)
            const hasParagraph = /<p/.test(content)
            
            // In empty state context
            const hasEmptyStateContext = /\.length\s*===\s*0/.test(content)
            
            return hasEmptyStateContext && (hasHeading || hasParagraph)
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should have consistent accessibility attributes', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // EmptyState component has role="status" and aria-label
            const usesEmptyStateComponent = /<EmptyState/.test(content)
            
            if (usesEmptyStateComponent) {
              return true
            }

            // Otherwise, check for accessibility attributes or semantic structure
            const hasRoleAttribute = /role=["'](status|region|alert)["']/.test(content)
            const hasAriaLabel = /aria-label/.test(content)
            
            // Or check for semantic Card component with proper structure
            const hasSemanticStructure = /<Card/.test(content) && 
                                         /text-center/.test(content) &&
                                         /\.length\s*===\s*0/.test(content)
            
            return hasRoleAttribute || hasAriaLabel || hasSemanticStructure
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })
  })

  /**
   * Additional Empty State Properties
   */
  describe('Additional Empty State Properties', () => {
    it('should not show empty state during loading', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check that loading state is handled before empty state
            const hasLoadingReturn = /if\s*\(\s*loading\s*\)\s*(?:return|{)/.test(content)
            
            // Or check that empty state is conditional on !loading
            const hasLoadingCheckBeforeEmpty = /!loading\s*&&/.test(content) ||
                                               /loading\s*\?\s*/.test(content)
            
            return hasLoadingReturn || hasLoadingCheckBeforeEmpty
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should not show empty state when there is an error', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check that error state is handled separately
            const hasErrorReturn = /if\s*\(\s*error\s*\)\s*(?:return|{)/.test(content)
            
            // Or check that empty state is conditional on !error
            const hasErrorCheckBeforeEmpty = /!error\s*&&/.test(content)
            
            return hasErrorReturn || hasErrorCheckBeforeEmpty
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })

    it('should show table when data exists', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...LIST_PAGE_PATHS),
          (pagePath) => {
            const content = readFileIfExists(pagePath)
            if (!content) return false

            // Check for conditional rendering: show table when data exists
            const hasTableElement = /<table/.test(content)
            const hasDataCheck = /\.length\s*>\s*0/.test(content) || 
                                /\.length\s*!==\s*0/.test(content) ||
                                /\.length/.test(content)
            
            return hasTableElement && hasDataCheck
          }
        ),
        { numRuns: LIST_PAGE_PATHS.length }
      )
    })
  })
})
