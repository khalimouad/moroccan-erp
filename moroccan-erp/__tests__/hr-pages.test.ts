import { describe, it, expect } from 'vitest'
import { fileExists, checkMultipleFiles, getMissingFiles } from './utils/file-checks'

describe('HR Module Pages - Checkpoint Verification', () => {
  const HR_PAGE_PATHS = [
    'app/(app)/hr/attendance/[id]/page.tsx',
    'app/(app)/hr/attendance/new/page.tsx',
    'app/(app)/hr/cnss/[id]/page.tsx',
    'app/(app)/hr/cnss/new/page.tsx',
    'app/(app)/hr/payroll/new/page.tsx',
    'app/(app)/hr/payroll/[id]/page.tsx',
    'app/(app)/hr/payslips/new/page.tsx',
    'app/(app)/hr/social/[id]/page.tsx',
    'app/(app)/hr/social/new/page.tsx',
  ]

  it('should have all 9 HR page files', () => {
    const results = checkMultipleFiles(HR_PAGE_PATHS)
    const missing = getMissingFiles(HR_PAGE_PATHS)
    
    expect(missing).toEqual([])
    expect(Object.values(results).every(exists => exists)).toBe(true)
  })

  it('should have attendance detail page', () => {
    expect(fileExists('app/(app)/hr/attendance/[id]/page.tsx')).toBe(true)
  })

  it('should have attendance create page', () => {
    expect(fileExists('app/(app)/hr/attendance/new/page.tsx')).toBe(true)
  })

  it('should have CNSS detail page', () => {
    expect(fileExists('app/(app)/hr/cnss/[id]/page.tsx')).toBe(true)
  })

  it('should have CNSS create page', () => {
    expect(fileExists('app/(app)/hr/cnss/new/page.tsx')).toBe(true)
  })

  it('should have payroll detail page', () => {
    expect(fileExists('app/(app)/hr/payroll/[id]/page.tsx')).toBe(true)
  })

  it('should have payroll create page', () => {
    expect(fileExists('app/(app)/hr/payroll/new/page.tsx')).toBe(true)
  })

  it('should have payslips create page', () => {
    expect(fileExists('app/(app)/hr/payslips/new/page.tsx')).toBe(true)
  })

  it('should have social detail page', () => {
    expect(fileExists('app/(app)/hr/social/[id]/page.tsx')).toBe(true)
  })

  it('should have social create page', () => {
    expect(fileExists('app/(app)/hr/social/new/page.tsx')).toBe(true)
  })
})
