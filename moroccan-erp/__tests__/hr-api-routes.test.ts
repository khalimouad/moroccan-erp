import { describe, it, expect } from 'vitest'
import { fileExists, checkMultipleFiles, getMissingFiles } from './utils/file-checks'

describe('HR Module API Routes - Checkpoint Verification', () => {
  const HR_API_ROUTES = [
    'app/api/hr/attendance/route.ts',
    'app/api/hr/attendance/[id]/route.ts',
    'app/api/hr/cnss/route.ts',
    'app/api/hr/cnss/[id]/route.ts',
    'app/api/hr/payroll/route.ts',
    'app/api/hr/payroll/[id]/route.ts',
    'app/api/hr/social/route.ts',
    'app/api/hr/social/[id]/route.ts',
  ]

  it('should have all HR API routes', () => {
    const results = checkMultipleFiles(HR_API_ROUTES)
    const missing = getMissingFiles(HR_API_ROUTES)
    
    if (missing.length > 0) {
      console.log('Missing API routes:', missing)
    }
    
    expect(missing).toEqual([])
    expect(Object.values(results).every(exists => exists)).toBe(true)
  })

  it('should have attendance API routes', () => {
    expect(fileExists('app/api/hr/attendance/route.ts')).toBe(true)
    expect(fileExists('app/api/hr/attendance/[id]/route.ts')).toBe(true)
  })

  it('should have CNSS API routes', () => {
    expect(fileExists('app/api/hr/cnss/route.ts')).toBe(true)
    expect(fileExists('app/api/hr/cnss/[id]/route.ts')).toBe(true)
  })

  it('should have payroll API routes', () => {
    expect(fileExists('app/api/hr/payroll/route.ts')).toBe(true)
    expect(fileExists('app/api/hr/payroll/[id]/route.ts')).toBe(true)
  })

  it('should have social API routes', () => {
    expect(fileExists('app/api/hr/social/route.ts')).toBe(true)
    expect(fileExists('app/api/hr/social/[id]/route.ts')).toBe(true)
  })
})
