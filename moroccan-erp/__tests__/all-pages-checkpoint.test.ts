import { describe, it, expect } from 'vitest'
import { fileExists, checkMultipleFiles, getMissingFiles } from './utils/file-checks'

describe('Complete Missing Pages - Final Checkpoint', () => {
  const ALL_REQUIRED_PAGES = [
    // HR Module (9 pages)
    'app/(app)/hr/attendance/[id]/page.tsx',
    'app/(app)/hr/attendance/new/page.tsx',
    'app/(app)/hr/cnss/[id]/page.tsx',
    'app/(app)/hr/cnss/new/page.tsx',
    'app/(app)/hr/payroll/[id]/page.tsx',
    'app/(app)/hr/payroll/new/page.tsx',
    'app/(app)/hr/payslips/new/page.tsx',
    'app/(app)/hr/social/[id]/page.tsx',
    'app/(app)/hr/social/new/page.tsx',
    // Purchases Module (3 pages)
    'app/(app)/purchases/invoices/[id]/page.tsx',
    'app/(app)/purchases/suppliers/[code]/page.tsx',
    'app/(app)/purchases/suppliers/new/page.tsx',
    // Customers (3 pages)
    'app/(app)/customers/page.tsx',
    'app/(app)/customers/[id]/page.tsx',
    'app/(app)/customers/new/page.tsx',
    // Invoices (3 pages)
    'app/(app)/invoices/page.tsx',
    'app/(app)/invoices/[id]/page.tsx',
    'app/(app)/invoices/new/page.tsx',
  ]

  it('should have all 18 required page files', () => {
    const results = checkMultipleFiles(ALL_REQUIRED_PAGES)
    const missing = getMissingFiles(ALL_REQUIRED_PAGES)
    
    if (missing.length > 0) {
      console.log('Missing pages:', missing)
    }
    
    expect(missing).toEqual([])
    expect(Object.values(results).every(exists => exists)).toBe(true)
  })

  describe('HR Module Pages (9 pages)', () => {
    it('should have all attendance pages', () => {
      expect(fileExists('app/(app)/hr/attendance/[id]/page.tsx')).toBe(true)
      expect(fileExists('app/(app)/hr/attendance/new/page.tsx')).toBe(true)
    })

    it('should have all CNSS pages', () => {
      expect(fileExists('app/(app)/hr/cnss/[id]/page.tsx')).toBe(true)
      expect(fileExists('app/(app)/hr/cnss/new/page.tsx')).toBe(true)
    })

    it('should have all payroll pages', () => {
      expect(fileExists('app/(app)/hr/payroll/[id]/page.tsx')).toBe(true)
      expect(fileExists('app/(app)/hr/payroll/new/page.tsx')).toBe(true)
    })

    it('should have payslips create page', () => {
      expect(fileExists('app/(app)/hr/payslips/new/page.tsx')).toBe(true)
    })

    it('should have all social pages', () => {
      expect(fileExists('app/(app)/hr/social/[id]/page.tsx')).toBe(true)
      expect(fileExists('app/(app)/hr/social/new/page.tsx')).toBe(true)
    })
  })

  describe('Purchases Module Pages (3 pages)', () => {
    it('should have purchase invoices detail page', () => {
      expect(fileExists('app/(app)/purchases/invoices/[id]/page.tsx')).toBe(true)
    })

    it('should have all supplier pages', () => {
      expect(fileExists('app/(app)/purchases/suppliers/[code]/page.tsx')).toBe(true)
      expect(fileExists('app/(app)/purchases/suppliers/new/page.tsx')).toBe(true)
    })
  })

  describe('Customers Pages (3 pages)', () => {
    it('should have customers list page', () => {
      expect(fileExists('app/(app)/customers/page.tsx')).toBe(true)
    })

    it('should have customers detail page', () => {
      expect(fileExists('app/(app)/customers/[id]/page.tsx')).toBe(true)
    })

    it('should have customers create page', () => {
      expect(fileExists('app/(app)/customers/new/page.tsx')).toBe(true)
    })
  })

  describe('Invoices Pages (3 pages)', () => {
    it('should have invoices list page', () => {
      expect(fileExists('app/(app)/invoices/page.tsx')).toBe(true)
    })

    it('should have invoices detail page', () => {
      expect(fileExists('app/(app)/invoices/[id]/page.tsx')).toBe(true)
    })

    it('should have invoices create page', () => {
      expect(fileExists('app/(app)/invoices/new/page.tsx')).toBe(true)
    })
  })

  describe('Page Count Verification', () => {
    it('should have exactly 9 HR pages', () => {
      const hrPages = ALL_REQUIRED_PAGES.filter(p => p.startsWith('app/(app)/hr/'))
      expect(hrPages.length).toBe(9)
    })

    it('should have exactly 3 purchases pages', () => {
      const purchasesPages = ALL_REQUIRED_PAGES.filter(p => p.startsWith('app/(app)/purchases/'))
      expect(purchasesPages.length).toBe(3)
    })

    it('should have exactly 3 customers pages', () => {
      const customersPages = ALL_REQUIRED_PAGES.filter(p => p.startsWith('app/(app)/customers/'))
      expect(customersPages.length).toBe(3)
    })

    it('should have exactly 3 invoices pages', () => {
      const invoicesPages = ALL_REQUIRED_PAGES.filter(p => p.startsWith('app/(app)/invoices/'))
      expect(invoicesPages.length).toBe(3)
    })

    it('should have exactly 18 pages total (9 HR + 3 Purchases + 6 Top-level)', () => {
      expect(ALL_REQUIRED_PAGES.length).toBe(18)
    })
  })
})
