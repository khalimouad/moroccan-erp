// HR Module Types

export interface Attendance {
  id: string
  employee_id: string
  employee_name: string
  date: string
  check_in: string
  check_out: string | null
  status: 'present' | 'absent' | 'late' | 'half_day'
  notes: string | null
  created_at: string
  updated_at: string
}

export interface CNSSDeclaration {
  id: string
  period_month: number
  period_year: number
  declaration_date: string
  total_employees: number
  total_salary: number
  cnss_amount: number
  status: 'draft' | 'submitted' | 'paid'
  payment_date: string | null
  reference: string | null
  created_at: string
  updated_at: string
}

export interface Payroll {
  id: string
  period_month: number
  period_year: number
  run_date: string
  total_gross: number
  total_net: number
  total_employees: number
  status: 'draft' | 'validated' | 'paid'
  notes: string | null
  created_at: string
  updated_at: string
}

export interface SocialDeclaration {
  id: string
  type: 'amo' | 'cimr' | 'mutuelle'
  period_month: number
  period_year: number
  declaration_date: string
  total_amount: number
  status: 'draft' | 'submitted' | 'paid'
  payment_date: string | null
  reference: string | null
  created_at: string
  updated_at: string
}

// Purchases Module Types

export interface PurchaseInvoice {
  id: string
  invoice_number: string
  supplier_id: string
  supplier_name: string
  invoice_date: string
  due_date: string
  total_ht: number
  total_vat: number
  total_ttc: number
  status: 'draft' | 'validated' | 'paid' | 'cancelled'
  payment_status: 'unpaid' | 'partial' | 'paid'
  notes: string | null
  lines: PurchaseInvoiceLine[]
  created_at: string
  updated_at: string
}

export interface PurchaseInvoiceLine {
  id: string
  product_id: string
  product_name: string
  quantity: number
  unit_price: number
  vat_rate: number
  total_ht: number
  total_vat: number
  total_ttc: number
}

export interface Supplier {
  code: string
  name: string
  legal_name: string | null
  ice: string | null
  tax_id: string | null
  email: string | null
  phone: string | null
  address: string | null
  city: string | null
  country: string
  payment_terms: number // days
  credit_limit: number | null
  active: boolean
  notes: string | null
  created_at: string
  updated_at: string
}

// Top-Level Entity Types

export interface Customer {
  id: string
  code: string
  name: string
  legal_name: string | null
  ice: string | null
  tax_id: string | null
  email: string | null
  phone: string | null
  address: string | null
  city: string | null
  country: string
  payment_terms: number // days
  credit_limit: number | null
  active: boolean
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Invoice {
  id: string
  invoice_number: string
  customer_id: string
  customer_name: string
  invoice_date: string
  due_date: string
  total_ht: number
  total_vat: number
  total_ttc: number
  status: 'draft' | 'sent' | 'paid' | 'cancelled' | 'overdue'
  payment_status: 'unpaid' | 'partial' | 'paid'
  notes: string | null
  lines: InvoiceLine[]
  created_at: string
  updated_at: string
}

export interface InvoiceLine {
  id: string
  product_id: string
  product_name: string
  description: string | null
  quantity: number
  unit_price: number
  vat_rate: number
  total_ht: number
  total_vat: number
  total_ttc: number
}
