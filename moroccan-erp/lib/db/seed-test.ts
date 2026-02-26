import { db, sqlite } from './test-db'
import { nanoid } from 'nanoid'

// Seed test data
export function seedTestData() {
  // Customers
  const customers = [
    { id: nanoid(), code: 'CUS001', name: 'Alpha Trading SARL', ice: '001234567890123', city: 'Casablanca', balance: 50000 },
    { id: nanoid(), code: 'CUS002', name: 'Beta Services', ice: '002345678901234', city: 'Rabat', balance: 25000 },
    { id: nanoid(), code: 'CUS003', name: 'Gamma Corp', ice: '003456789012345', city: 'Marrakech', balance: 15000 },
  ]
  
  // Suppliers
  const suppliers = [
    { id: nanoid(), code: 'SUP001', name: 'Fournisseur Alpha', ice: '101234567890123', city: 'Casablanca' },
    { id: nanoid(), code: 'SUP002', name: 'Fournisseur Beta', ice: '102345678901234', city: 'Tanger' },
  ]
  
  // Products
  const products = [
    { id: nanoid(), sku: 'PRD001', name: 'Produit Alpha', unit: 'PCS', sale_price: 450, purchase_price: 350, vat_rate: 20 },
    { id: nanoid(), sku: 'PRD002', name: 'Produit Beta', unit: 'KG', sale_price: 120, purchase_price: 80, vat_rate: 20 },
    { id: nanoid(), sku: 'PRD003', name: 'Produit Gamma', unit: 'L', sale_price: 85, purchase_price: 60, vat_rate: 14 },
  ]
  
  // Employees
  const employees = [
    { 
      id: nanoid(), 
      employee_number: 'EMP001', 
      first_name: 'Ahmed', 
      last_name: 'Mohammed',
      cin: 'AB123456',
      cnss: '123456789',
      department: 'Accounting',
      position: 'Accountant',
      base_salary: 8000,
      hire_date: '2020-03-01'
    },
    { 
      id: nanoid(), 
      employee_number: 'EMP002', 
      first_name: 'Fatima', 
      last_name: 'Zahra',
      cin: 'CD789012',
      cnss: '987654321',
      department: 'Sales',
      position: 'Sales Manager',
      base_salary: 12000,
      hire_date: '2019-06-15'
    },
  ]
  
  // Insert all data
  for (const customer of customers) {
    sqlite.prepare(`
      INSERT INTO customers (id, code, name, ice, city, balance)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(customer.id, customer.code, customer.name, customer.ice, customer.city, customer.balance)
  }
  
  for (const supplier of suppliers) {
    sqlite.prepare(`
      INSERT INTO suppliers (id, code, name, ice, city)
      VALUES (?, ?, ?, ?, ?)
    `).run(supplier.id, supplier.code, supplier.name, supplier.ice, supplier.city)
  }
  
  for (const product of products) {
    sqlite.prepare(`
      INSERT INTO products (id, sku, name, unit, sale_price, purchase_price, vat_rate)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(product.id, product.sku, product.name, product.unit, product.sale_price, product.purchase_price, product.vat_rate)
  }
  
  for (const employee of employees) {
    sqlite.prepare(`
      INSERT INTO employees (id, employee_number, first_name, last_name, cin, cnss, department, position, base_salary, hire_date)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(employee.id, employee.employee_number, employee.first_name, employee.last_name, employee.cin, employee.cnss, employee.department, employee.position, employee.base_salary, employee.hire_date)
  }
  
  return { customers, suppliers, products, employees }
}

// Run seed if called directly
if (require.main === module) {
  const { initTestDb, closeTestDb } = require('./test-db')
  
  initTestDb().then(() => {
    const data = seedTestData()
    console.log('Seeded test data:', Object.keys(data).map(k => `${k}: ${data[k].length}`))
    closeTestDb()
  })
}
