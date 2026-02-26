// Simple in-memory database using plain JavaScript objects
// No native dependencies needed!

interface Customer {
  id: string
  code: string
  name: string
  ice?: string
  city?: string
  balance: number
}

interface Product {
  id: string
  sku: string
  name: string
  sale_price: number
  vat_rate: number
}

interface Employee {
  id: string
  first_name: string
  last_name: string
  base_salary: number
  hire_date: string
}

// In-memory storage
const data = {
  customers: [] as Customer[],
  products: [] as Product[],
  employees: [] as Employee[],
}

// Simple CRUD operations
const db = {
  customers: {
    create: (c: Customer) => { data.customers.push(c); return c },
    findAll: () => data.customers,
    findById: (id: string) => data.customers.find(c => c.id === id),
    findByCode: (code: string) => data.customers.find(c => c.code === code),
    search: (term: string) => data.customers.filter(c => 
      c.name.toLowerCase().includes(term.toLowerCase()) ||
      c.ice?.includes(term)
    ),
  },
  products: {
    create: (p: Product) => { data.products.push(p); return p },
    findAll: () => data.products,
  },
  employees: {
    create: (e: Employee) => { data.employees.push(e); return e },
    findAll: () => data.employees,
  },
  reset: () => {
    data.customers = []
    data.products = []
    data.employees = []
  }
}

export { db }
