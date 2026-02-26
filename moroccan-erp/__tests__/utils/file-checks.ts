import fs from 'fs'
import path from 'path'

/**
 * Check if a file exists at the given path
 * @param filePath - Path relative to project root
 * @returns true if file exists, false otherwise
 */
export function fileExists(filePath: string): boolean {
  const fullPath = path.join(process.cwd(), filePath)
  return fs.existsSync(fullPath)
}

/**
 * Check if multiple files exist
 * @param filePaths - Array of paths relative to project root
 * @returns Object with path as key and existence as boolean value
 */
export function checkMultipleFiles(filePaths: string[]): Record<string, boolean> {
  return filePaths.reduce((acc, filePath) => {
    acc[filePath] = fileExists(filePath)
    return acc
  }, {} as Record<string, boolean>)
}

/**
 * Get all missing files from a list of required paths
 * @param filePaths - Array of paths relative to project root
 * @returns Array of missing file paths
 */
export function getMissingFiles(filePaths: string[]): string[] {
  return filePaths.filter(filePath => !fileExists(filePath))
}

/**
 * Read file content if it exists
 * @param filePath - Path relative to project root
 * @returns File content as string or null if file doesn't exist
 */
export function readFileIfExists(filePath: string): string | null {
  if (!fileExists(filePath)) {
    return null
  }
  const fullPath = path.join(process.cwd(), filePath)
  return fs.readFileSync(fullPath, 'utf-8')
}

/**
 * Check if a file contains specific text
 * @param filePath - Path relative to project root
 * @param searchText - Text to search for
 * @returns true if file exists and contains the text, false otherwise
 */
export function fileContains(filePath: string, searchText: string): boolean {
  const content = readFileIfExists(filePath)
  if (!content) {
    return false
  }
  return content.includes(searchText)
}

/**
 * Check if a file matches a regex pattern
 * @param filePath - Path relative to project root
 * @param pattern - Regex pattern to match
 * @returns true if file exists and matches the pattern, false otherwise
 */
export function fileMatches(filePath: string, pattern: RegExp): boolean {
  const content = readFileIfExists(filePath)
  if (!content) {
    return false
  }
  return pattern.test(content)
}

/**
 * List of all required page files for the complete-missing-pages feature
 */
export const REQUIRED_PAGE_PATHS = [
  // HR module pages
  'app/(app)/hr/attendance/[id]/page.tsx',
  'app/(app)/hr/attendance/new/page.tsx',
  'app/(app)/hr/cnss/[id]/page.tsx',
  'app/(app)/hr/cnss/new/page.tsx',
  'app/(app)/hr/payroll/new/page.tsx',
  'app/(app)/hr/payroll/[id]/page.tsx',
  'app/(app)/hr/payslips/new/page.tsx',
  'app/(app)/hr/social/[id]/page.tsx',
  'app/(app)/hr/social/new/page.tsx',
  // Purchases module pages
  'app/(app)/purchases/invoices/[id]/page.tsx',
  'app/(app)/purchases/suppliers/new/page.tsx',
  'app/(app)/purchases/suppliers/[code]/page.tsx',
  // Top-level entity pages
  'app/(app)/customers/page.tsx',
  'app/(app)/customers/[id]/page.tsx',
  'app/(app)/customers/new/page.tsx',
  'app/(app)/invoices/page.tsx',
  'app/(app)/invoices/[id]/page.tsx',
  'app/(app)/invoices/new/page.tsx',
]

/**
 * List of required API routes for the complete-missing-pages feature
 */
export const REQUIRED_API_ROUTES = [
  'app/api/hr/attendance/route.ts',
  'app/api/hr/attendance/[id]/route.ts',
  'app/api/hr/cnss/route.ts',
  'app/api/hr/cnss/[id]/route.ts',
  'app/api/hr/payroll/route.ts',
  'app/api/hr/payroll/[id]/route.ts',
  'app/api/hr/social/route.ts',
  'app/api/hr/social/[id]/route.ts',
  'app/api/purchases/invoices/[id]/route.ts',
  'app/api/suppliers/route.ts',
  'app/api/suppliers/[code]/route.ts',
  'app/api/customers/route.ts',
  'app/api/customers/[id]/route.ts',
  'app/api/invoices/route.ts',
  'app/api/invoices/[id]/route.ts',
]
