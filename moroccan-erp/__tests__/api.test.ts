import { initTestDb, resetTestDb, closeTestDb, db } from '../lib/db/test-db'
import { nanoid } from 'nanoid'

// Initialize test database
beforeAll(async () => {
  await initTestDb()
})

// Reset before each test
beforeEach(async () => {
  await resetTestDb()
})

// Clean up after all tests
afterAll(async () => {
  await closeTestDb()
})

describe('Customers API', () => {
  test('should create customer', async () => {
    const customer = {
      id: nanoid(),
      code: 'CUS001',
      name: 'Test Company',
      ice: '001234567890123',
      city: 'Casablanca',
    }
    
    // Insert customer
    db.insert(customer).into('customers')
    
    // Verify
    const result = db.select().from('customers').where({ code: 'CUS001' })
    expect(result[0].name).toBe('Test Company')
    expect(result[0].ice).toBe('001234567890123')
  })
  
  test('should list customers', async () => {
    // Insert test data
    db.insert([
      { id: nanoid(), code: 'CUS001', name: 'Customer 1' },
      { id: nanoid(), code: 'CUS002', name: 'Customer 2' },
    ]).into('customers')
    
    // Query
    const result = db.select().from('customers')
    expect(result.length).toBe(2)
  })
})

describe('Invoice with TVA', () => {
  test('should calculate TVA correctly', () => {
    const lines = [
      { quantity: 10, price: 100, vatRate: 20 },
      { quantity: 5, price: 200, vatRate: 10 },
    ]
    
    const totals = lines.reduce((acc, line) => {
      const total = line.quantity * line.price
      const tva = total * (line.vatRate / 100)
      return {
        ht: acc.ht + total,
        tva: acc.tva + tva,
        ttc: acc.ttc + total + tva
      }
    }, { ht: 0, tva: 0, ttc: 0 })
    
    expect(totals.ht).toBe(2000)
    expect(totals.tva).toBe(300) // 200 + 100
    expect(totals.ttc).toBe(2300)
  })
})

describe('Payroll Calculation', () => {
  test('should calculate CNSS correctly', () => {
    const salary = 8000
    const cnssBase = Math.min(salary, 6000)
    const cnss = cnssBase * 0.0674
    
    expect(cnss).toBe(404.4)
  })
  
  test('should calculate seniority bonus', () => {
    const years = 5
    const baseSalary = 10000
    
    let rate = 0
    if (years >= 25) rate = 0.25
    else if (years >= 20) rate = 0.20
    else if (years >= 12) rate = 0.15
    else if (years >= 5) rate = 0.10
    else if (years >= 2) rate = 0.05
    
    const bonus = baseSalary * rate
    expect(bonus).toBe(1000)
  })
})
