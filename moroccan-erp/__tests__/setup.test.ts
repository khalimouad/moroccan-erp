import { describe, it, expect } from 'vitest'
import fc from 'fast-check'
import { fileExists, checkMultipleFiles, getMissingFiles } from './utils/file-checks'

describe('Test Infrastructure Setup', () => {
  it('should have vitest configured', () => {
    expect(true).toBe(true)
  })

  it('should have fast-check available', () => {
    fc.assert(
      fc.property(fc.integer(), (n) => {
        return n === n
      })
    )
  })

  it('should have file check utilities available', () => {
    // Test that package.json exists (we know this file exists)
    expect(fileExists('package.json')).toBe(true)
    
    // Test that a non-existent file returns false
    expect(fileExists('this-file-does-not-exist.txt')).toBe(false)
  })

  it('should check multiple files', () => {
    const results = checkMultipleFiles(['package.json', 'vitest.config.ts'])
    expect(results['package.json']).toBe(true)
    expect(results['vitest.config.ts']).toBe(true)
  })

  it('should identify missing files', () => {
    const missing = getMissingFiles(['package.json', 'non-existent-file.txt'])
    expect(missing).toEqual(['non-existent-file.txt'])
  })
})
