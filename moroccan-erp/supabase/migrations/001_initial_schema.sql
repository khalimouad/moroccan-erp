-- Moroccan ERP Initial Schema
-- Multi-tenant SaaS architecture with Row Level Security

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- CORE TABLES
-- ============================================

-- Companies (Tenants)
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  ice TEXT(15), -- Identifiant Commun de l'Entreprise
  rc TEXT, -- Registre de Commerce
  if TEXT, -- Identifiant Fiscal
  cnss TEXT, -- CNSS number
  address TEXT,
  city TEXT,
  postal_code TEXT,
  phone TEXT,
  email TEXT,
  website TEXT,
  logo_url TEXT,
  fiscal_year_start DATE DEFAULT '01-01',
  currency TEXT DEFAULT 'MAD',
  timezone TEXT DEFAULT 'Africa/Casablanca',
  plan TEXT DEFAULT 'free',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Users (linked to Supabase auth.users)
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'accountant', 'sales', 'inventory', 'hr', 'viewer')),
  permissions JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Branches (Succursales)
CREATE TABLE branches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  code TEXT,
  address TEXT,
  city TEXT,
  phone TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- ACCOUNTING MODULE
-- ============================================

-- Fiscal Years
CREATE TABLE fiscal_years (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  closed_at TIMESTAMPTZ,
  closed_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, name)
);

-- Chart of Accounts (Plan Comptable CGNC)
CREATE TABLE chart_of_accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  account_number TEXT NOT NULL,
  account_name TEXT NOT NULL,
  account_name_ar TEXT,
  class INTEGER NOT NULL CHECK (class BETWEEN 1 AND 9),
  category TEXT,
  parent_id UUID REFERENCES chart_of_accounts(id),
  is_active BOOLEAN DEFAULT true,
  allow_entry BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, account_number)
);

-- Journals
CREATE TABLE journals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('purchase', 'sales', 'cash', 'bank', 'general', 'other')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, code)
);

-- Journal Entries (Écritures Comptables)
CREATE TABLE journal_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  entry_number TEXT NOT NULL,
  journal_id UUID NOT NULL REFERENCES journals(id),
  fiscal_year_id UUID REFERENCES fiscal_years(id),
  date DATE NOT NULL,
  reference TEXT,
  description TEXT,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'posted', 'validated')),
  posted_at TIMESTAMPTZ,
  posted_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES users(id),
  UNIQUE(company_id, entry_number)
);

-- Journal Entry Lines (Lignes d'Écritures)
CREATE TABLE journal_entry_lines (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  entry_id UUID NOT NULL REFERENCES journal_entries(id) ON DELETE CASCADE,
  account_id UUID NOT NULL REFERENCES chart_of_accounts(id),
  third_party_id UUID, -- References third_parties
  debit NUMERIC(18,2) DEFAULT 0,
  credit NUMERIC(18,2) DEFAULT 0,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- THIRD PARTIES MODULE
-- ============================================

-- Third Parties (Tiers)
CREATE TABLE third_parties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('customer', 'supplier', 'employee', 'other')),
  code TEXT,
  name TEXT NOT NULL,
  legal_name TEXT,
  ice TEXT,
  if TEXT,
  rc TEXT,
  cnss TEXT,
  cin TEXT,
  address TEXT,
  city TEXT,
  postal_code TEXT,
  country TEXT DEFAULT 'MA',
  phone TEXT,
  email TEXT,
  website TEXT,
  payment_terms INTEGER DEFAULT 30,
  credit_limit NUMERIC(18,2),
  vat_exempt BOOLEAN DEFAULT false,
  vat_regime TEXT,
  notes TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, code)
);

-- Add foreign key for journal_entry_lines
ALTER TABLE journal_entry_lines
  ADD CONSTRAINT fk_journal_entry_lines_third_party
  FOREIGN KEY (third_party_id) REFERENCES third_parties(id);

-- ============================================
-- INVENTORY MODULE
-- ============================================

-- Warehouses
CREATE TABLE warehouses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  branch_id UUID REFERENCES branches(id),
  code TEXT,
  name TEXT NOT NULL,
  address TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Locations (Emplacements)
CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  warehouse_id UUID NOT NULL REFERENCES warehouses(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT DEFAULT 'shelf' CHECK (type IN ('shelf', 'bin', 'area', 'other')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Product Categories
CREATE TABLE product_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  parent_id UUID REFERENCES product_categories(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Products
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  sku TEXT NOT NULL,
  barcode TEXT,
  name TEXT NOT NULL,
  name_ar TEXT,
  description TEXT,
  category_id UUID REFERENCES product_categories(id),
  unit TEXT DEFAULT 'PCS',
  unit_weight NUMERIC(10,3),
  purchase_price NUMERIC(18,2) DEFAULT 0,
  sale_price NUMERIC(18,2) DEFAULT 0,
  vat_rate NUMERIC(5,2) DEFAULT 20.00,
  min_stock NUMERIC(18,2) DEFAULT 0,
  max_stock NUMERIC(18,2),
  reorder_point NUMERIC(18,2),
  is_active BOOLEAN DEFAULT true,
  is_stockable BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, sku)
);

-- Stock
CREATE TABLE stock (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  warehouse_id UUID NOT NULL REFERENCES warehouses(id),
  location_id UUID REFERENCES locations(id),
  quantity NUMERIC(18,2) DEFAULT 0,
  reserved NUMERIC(18,2) DEFAULT 0,
  available NUMERIC(18,2) DEFAULT 0,
  avg_cost NUMERIC(18,2) DEFAULT 0,
  last_movement TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(product_id, warehouse_id, location_id)
);

-- Stock Movements
CREATE TABLE stock_movements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  warehouse_id UUID NOT NULL REFERENCES warehouses(id),
  location_id UUID REFERENCES locations(id),
  type TEXT NOT NULL CHECK (type IN ('in', 'out', 'transfer', 'adjustment')),
  quantity NUMERIC(18,2) NOT NULL,
  unit_cost NUMERIC(18,2),
  reference_type TEXT CHECK (reference_type IN ('purchase', 'sale', 'adjustment', 'transfer', 'opening')),
  reference_id UUID,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES users(id)
);

-- ============================================
-- SALES & PURCHASES MODULE
-- ============================================

-- Sales Quotations
CREATE TABLE sales_quotations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  quotation_number TEXT NOT NULL,
  customer_id UUID NOT NULL REFERENCES third_parties(id),
  date DATE NOT NULL,
  valid_until DATE,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'accepted', 'rejected', 'expired')),
  subtotal NUMERIC(18,2) DEFAULT 0,
  vat_amount NUMERIC(18,2) DEFAULT 0,
  discount_amount NUMERIC(18,2) DEFAULT 0,
  total NUMERIC(18,2) DEFAULT 0,
  notes TEXT,
  terms TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES users(id),
  UNIQUE(company_id, quotation_number)
);

-- Sales Orders
CREATE TABLE sales_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  order_number TEXT NOT NULL,
  quotation_id UUID REFERENCES sales_quotations(id),
  customer_id UUID NOT NULL REFERENCES third_parties(id),
  date DATE NOT NULL,
  delivery_date DATE,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  subtotal NUMERIC(18,2) DEFAULT 0,
  vat_amount NUMERIC(18,2) DEFAULT 0,
  discount_amount NUMERIC(18,2) DEFAULT 0,
  total NUMERIC(18,2) DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES users(id),
  UNIQUE(company_id, order_number)
);

-- Sales Order Lines
CREATE TABLE sales_order_lines (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES sales_orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  description TEXT,
  quantity NUMERIC(18,2) NOT NULL,
  unit_price NUMERIC(18,2) NOT NULL,
  vat_rate NUMERIC(5,2) DEFAULT 20.00,
  discount_percent NUMERIC(5,2) DEFAULT 0,
  discount_amount NUMERIC(18,2) DEFAULT 0,
  total NUMERIC(18,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Purchase Orders
CREATE TABLE purchase_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  order_number TEXT NOT NULL,
  supplier_id UUID NOT NULL REFERENCES third_parties(id),
  date DATE NOT NULL,
  expected_date DATE,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'ordered', 'partial', 'received', 'cancelled')),
  subtotal NUMERIC(18,2) DEFAULT 0,
  vat_amount NUMERIC(18,2) DEFAULT 0,
  total NUMERIC(18,2) DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES users(id),
  UNIQUE(company_id, order_number)
);

-- Purchase Order Lines
CREATE TABLE purchase_order_lines (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES purchase_orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  description TEXT,
  quantity NUMERIC(18,2) NOT NULL,
  received_quantity NUMERIC(18,2) DEFAULT 0,
  unit_price NUMERIC(18,2) NOT NULL,
  vat_rate NUMERIC(5,2) DEFAULT 20.00,
  total NUMERIC(18,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- INVOICING MODULE
-- ============================================

-- Invoices
CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  invoice_number TEXT NOT NULL,
  invoice_type TEXT DEFAULT 'invoice' CHECK (invoice_type IN ('invoice', 'credit_note', 'debit_note', 'proforma')),
  third_party_id UUID NOT NULL REFERENCES third_parties(id),
  order_id UUID REFERENCES sales_orders(id),
  date DATE NOT NULL,
  due_date DATE,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'paid', 'partial', 'cancelled')),
  subtotal NUMERIC(18,2) DEFAULT 0,
  vat_amount NUMERIC(18,2) DEFAULT 0,
  discount_amount NUMERIC(18,2) DEFAULT 0,
  total NUMERIC(18,2) DEFAULT 0,
  paid_amount NUMERIC(18,2) DEFAULT 0,
  balance NUMERIC(18,2) DEFAULT 0,
  qr_code TEXT,
  digital_signature TEXT,
  xml_hash TEXT,
  notes TEXT,
  terms TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES users(id),
  UNIQUE(company_id, invoice_number)
);

-- Invoice Lines
CREATE TABLE invoice_lines (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  description TEXT,
  quantity NUMERIC(18,2) NOT NULL,
  unit_price NUMERIC(18,2) NOT NULL,
  vat_rate NUMERIC(5,2) DEFAULT 20.00,
  discount_percent NUMERIC(5,2) DEFAULT 0,
  discount_amount NUMERIC(18,2) DEFAULT 0,
  total NUMERIC(18,2) DEFAULT 0,
  account_id UUID REFERENCES chart_of_accounts(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Payments
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  payment_number TEXT NOT NULL,
  invoice_id UUID REFERENCES invoices(id),
  third_party_id UUID NOT NULL REFERENCES third_parties(id),
  date DATE NOT NULL,
  amount NUMERIC(18,2) NOT NULL,
  method TEXT NOT NULL CHECK (method IN ('cash', 'check', 'bank_transfer', 'card', 'other')),
  reference TEXT,
  bank_account_id UUID,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES users(id),
  UNIQUE(company_id, payment_number)
);

-- Bank Accounts
CREATE TABLE bank_accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  bank_name TEXT,
  account_number TEXT,
  iban TEXT,
  bic TEXT,
  currency TEXT DEFAULT 'MAD',
  opening_balance NUMERIC(18,2) DEFAULT 0,
  current_balance NUMERIC(18,2) DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- TAX MODULE
-- ============================================

-- VAT Declarations
CREATE TABLE vat_declarations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  period TEXT NOT NULL, -- YYYY-MM
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'paid')),
  vat_collected_20 NUMERIC(18,2) DEFAULT 0,
  vat_collected_14 NUMERIC(18,2) DEFAULT 0,
  vat_collected_10 NUMERIC(18,2) DEFAULT 0,
  vat_collected_7 NUMERIC(18,2) DEFAULT 0,
  vat_collected_total NUMERIC(18,2) DEFAULT 0,
  vat_deductible_20 NUMERIC(18,2) DEFAULT 0,
  vat_deductible_14 NUMERIC(18,2) DEFAULT 0,
  vat_deductible_10 NUMERIC(18,2) DEFAULT 0,
  vat_deductible_7 NUMERIC(18,2) DEFAULT 0,
  vat_deductible_total NUMERIC(18,2) DEFAULT 0,
  vat_due NUMERIC(18,2) DEFAULT 0,
  vat_credit NUMERIC(18,2) DEFAULT 0,
  submission_date DATE,
  simpl_reference TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, period)
);

-- IS Declarations (Impôt sur les Sociétés)
CREATE TABLE is_declarations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  fiscal_year_id UUID NOT NULL REFERENCES fiscal_years(id),
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'paid')),
  gross_revenue NUMERIC(18,2) DEFAULT 0,
  total_expenses NUMERIC(18,2) DEFAULT 0,
  taxable_income NUMERIC(18,2) DEFAULT 0,
  tax_rate NUMERIC(5,2) DEFAULT 20.00,
  tax_due NUMERIC(18,2) DEFAULT 0,
  advance_payments NUMERIC(18,2) DEFAULT 0,
  balance_due NUMERIC(18,2) DEFAULT 0,
  submission_date DATE,
  simpl_reference TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- IR Declarations (Impôt sur le Revenu)
CREATE TABLE ir_declarations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  month INTEGER NOT NULL,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'paid')),
  gross_salaries NUMERIC(18,2) DEFAULT 0,
  exempt_allowances NUMERIC(18,2) DEFAULT 0,
  taxable_salaries NUMERIC(18,2) DEFAULT 0,
  ir_withheld NUMERIC(18,2) DEFAULT 0,
  cnss_employee NUMERIC(18,2) DEFAULT 0,
  amo_employee NUMERIC(18,2) DEFAULT 0,
  submission_date DATE,
  simpl_reference TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, year, month)
);

-- ============================================
-- PAYROLL MODULE
-- ============================================

-- Employees
CREATE TABLE employees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  third_party_id UUID REFERENCES third_parties(id),
  employee_number TEXT NOT NULL,
  cin TEXT,
  cnss TEXT,
  amo TEXT,
  hire_date DATE NOT NULL,
  termination_date DATE,
  department TEXT,
  position TEXT,
  contract_type TEXT DEFAULT 'CDI' CHECK (contract_type IN ('CDI', 'CDD', 'internship', 'part_time')),
  base_salary NUMERIC(18,2) NOT NULL,
  hourly_rate NUMERIC(18,2),
  bank_account TEXT,
  bank_name TEXT,
  family_status TEXT DEFAULT 'single' CHECK (family_status IN ('single', 'married', 'divorced', 'widowed')),
  children INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, employee_number)
);

-- Payroll Runs
CREATE TABLE payroll_runs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  period TEXT NOT NULL, -- YYYY-MM
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'processed', 'paid')),
  processed_at TIMESTAMPTZ,
  processed_by UUID REFERENCES users(id),
  paid_at DATE,
  total_gross NUMERIC(18,2) DEFAULT 0,
  total_cnss_employee NUMERIC(18,2) DEFAULT 0,
  total_cnss_employer NUMERIC(18,2) DEFAULT 0,
  total_amo_employee NUMERIC(18,2) DEFAULT 0,
  total_amo_employer NUMERIC(18,2) DEFAULT 0,
  total_ir NUMERIC(18,2) DEFAULT 0,
  total_deductions NUMERIC(18,2) DEFAULT 0,
  total_net NUMERIC(18,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, period)
);

-- Pay Slips
CREATE TABLE pay_slips (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  payroll_run_id UUID NOT NULL REFERENCES payroll_runs(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES employees(id),
  base_salary NUMERIC(18,2) NOT NULL,
  overtime_hours NUMERIC(10,2) DEFAULT 0,
  overtime_amount NUMERIC(18,2) DEFAULT 0,
  bonuses NUMERIC(18,2) DEFAULT 0,
  commissions NUMERIC(18,2) DEFAULT 0,
  gross_salary NUMERIC(18,2) NOT NULL,
  cnss_employee NUMERIC(18,2) DEFAULT 0,
  amo_employee NUMERIC(18,2) DEFAULT 0,
  ir_deduction NUMERIC(18,2) DEFAULT 0,
  other_deductions NUMERIC(18,2) DEFAULT 0,
  advance_deduction NUMERIC(18,2) DEFAULT 0,
  total_deductions NUMERIC(18,2) DEFAULT 0,
  net_salary NUMERIC(18,2) NOT NULL,
  payment_date DATE,
  payment_method TEXT DEFAULT 'bank_transfer',
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(payroll_run_id, employee_id)
);

-- ============================================
-- FIXED ASSETS MODULE
-- ============================================

-- Fixed Assets (Immobilisations)
CREATE TABLE fixed_assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  asset_number TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT CHECK (category IN ('land', 'building', 'equipment', 'vehicle', 'furniture', 'it', 'other')),
  account_id UUID REFERENCES chart_of_accounts(id),
  acquisition_date DATE NOT NULL,
  acquisition_cost NUMERIC(18,2) NOT NULL,
  residual_value NUMERIC(18,2) DEFAULT 0,
  useful_life_months INTEGER NOT NULL,
  depreciation_method TEXT DEFAULT 'linear' CHECK (depreciation_method IN ('linear', 'declining')),
  depreciation_rate NUMERIC(5,2),
  accumulated_depreciation NUMERIC(18,2) DEFAULT 0,
  book_value NUMERIC(18,2),
  location TEXT,
  custodian TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'disposed', 'sold', 'written_off')),
  disposal_date DATE,
  disposal_value NUMERIC(18,2),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, asset_number)
);

-- Asset Depreciations
CREATE TABLE asset_depreciations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  asset_id UUID NOT NULL REFERENCES fixed_assets(id) ON DELETE CASCADE,
  fiscal_year_id UUID REFERENCES fiscal_years(id),
  period TEXT NOT NULL, -- YYYY-MM
  depreciation_amount NUMERIC(18,2) NOT NULL,
  accumulated_depreciation NUMERIC(18,2) NOT NULL,
  book_value NUMERIC(18,2) NOT NULL,
  journal_entry_id UUID REFERENCES journal_entries(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(asset_id, period)
);

-- ============================================
-- AUDIT & SETTINGS
-- ============================================

-- Audit Log
CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES companies(id),
  user_id UUID REFERENCES users(id),
  action TEXT NOT NULL,
  table_name TEXT NOT NULL,
  record_id UUID,
  old_values JSONB,
  new_values JSONB,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Company Settings
CREATE TABLE company_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  setting_key TEXT NOT NULL,
  setting_value JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, setting_key)
);

-- Number Sequences
CREATE TABLE number_sequences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  sequence_type TEXT NOT NULL,
  prefix TEXT,
  current_number INTEGER DEFAULT 0,
  padding INTEGER DEFAULT 6,
  reset_yearly BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(company_id, sequence_type)
);

-- ============================================
-- INDEXES
-- ============================================

-- Performance indexes
CREATE INDEX idx_users_company ON users(company_id);
CREATE INDEX idx_journal_entries_company_date ON journal_entries(company_id, date);
CREATE INDEX idx_journal_entry_lines_entry ON journal_entry_lines(entry_id);
CREATE INDEX idx_journal_entry_lines_account ON journal_entry_lines(account_id);
CREATE INDEX idx_chart_of_accounts_company ON chart_of_accounts(company_id);
CREATE INDEX idx_third_parties_company_type ON third_parties(company_id, type);
CREATE INDEX idx_products_company ON products(company_id);
CREATE INDEX idx_products_sku ON products(company_id, sku);
CREATE INDEX idx_stock_product_warehouse ON stock(product_id, warehouse_id);
CREATE INDEX idx_stock_movements_product ON stock_movements(product_id);
CREATE INDEX idx_stock_movements_company_date ON stock_movements(company_id, created_at);
CREATE INDEX idx_invoices_company_date ON invoices(company_id, date);
CREATE INDEX idx_invoices_third_party ON invoices(third_party_id);
CREATE INDEX idx_invoices_status ON invoices(company_id, status);
CREATE INDEX idx_payments_company_date ON payments(company_id, date);
CREATE INDEX idx_employees_company ON employees(company_id);
CREATE INDEX idx_pay_slips_employee ON pay_slips(employee_id);
CREATE INDEX idx_audit_log_company ON audit_log(company_id);
CREATE INDEX idx_audit_log_user ON audit_log(user_id);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE fiscal_years ENABLE ROW LEVEL SECURITY;
ALTER TABLE chart_of_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE journals ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_entry_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE third_parties ENABLE ROW LEVEL SECURITY;
ALTER TABLE warehouses ENABLE ROW LEVEL SECURITY;
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_order_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchase_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchase_order_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE bank_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE vat_declarations ENABLE ROW LEVEL SECURITY;
ALTER TABLE is_declarations ENABLE ROW LEVEL SECURITY;
ALTER TABLE ir_declarations ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE payroll_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE pay_slips ENABLE ROW LEVEL SECURITY;
ALTER TABLE fixed_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE asset_depreciations ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE number_sequences ENABLE ROW LEVEL SECURITY;

-- Helper function to get user's company
CREATE OR REPLACE FUNCTION auth.company_id()
RETURNS UUID
LANGUAGE sql
STABLE
AS $$
  SELECT company_id FROM users WHERE id = auth.uid()
$$;

-- RLS Policies for companies
CREATE POLICY "Users can view their company" ON companies
  FOR SELECT USING (id = auth.company_id());

CREATE POLICY "Users can update their company" ON companies
  FOR UPDATE USING (id = auth.company_id());

-- RLS Policies for users
CREATE POLICY "Users can view company users" ON users
  FOR SELECT USING (company_id = auth.company_id());

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (id = auth.uid());

CREATE POLICY "Admins can insert users" ON users
  FOR INSERT WITH CHECK (company_id = auth.company_id());

-- Generic RLS policy function for company-scoped tables
CREATE OR REPLACE FUNCTION company_policy(operation TEXT)
RETURNS TEXT
LANGUAGE sql
AS $$
  SELECT format(
    '(company_id = auth.company_id())'
  )
$$;

-- Apply RLS policies to all company-scoped tables
-- (This is a simplified version - in production you'd have more granular policies)

CREATE POLICY "Company select" ON branches FOR SELECT USING (company_id = auth.company_id());
CREATE POLICY "Company insert" ON branches FOR INSERT WITH CHECK (company_id = auth.company_id());
CREATE POLICY "Company update" ON branches FOR UPDATE USING (company_id = auth.company_id());
CREATE POLICY "Company delete" ON branches FOR DELETE USING (company_id = auth.company_id());

CREATE POLICY "Company select" ON fiscal_years FOR SELECT USING (company_id = auth.company_id());
CREATE POLICY "Company insert" ON fiscal_years FOR INSERT WITH CHECK (company_id = auth.company_id());
CREATE POLICY "Company update" ON fiscal_years FOR UPDATE USING (company_id = auth.company_id());

CREATE POLICY "Company select" ON chart_of_accounts FOR SELECT USING (company_id = auth.company_id());
CREATE POLICY "Company insert" ON chart_of_accounts FOR INSERT WITH CHECK (company_id = auth.company_id());
CREATE POLICY "Company update" ON chart_of_accounts FOR UPDATE USING (company_id = auth.company_id());
CREATE POLICY "Company delete" ON chart_of_accounts FOR DELETE USING (company_id = auth.company_id());

CREATE POLICY "Company select" ON journals FOR SELECT USING (company_id = auth.company_id());
CREATE POLICY "Company insert" ON journals FOR INSERT WITH CHECK (company_id = auth.company_id());
CREATE POLICY "Company update" ON journals FOR UPDATE USING (company_id = auth.company_id());

CREATE POLICY "Company select" ON journal_entries FOR SELECT USING (company_id = auth.company_id());
CREATE POLICY "Company insert" ON journal_entries FOR INSERT WITH CHECK (company_id = auth.company_id());
CREATE POLICY "Company update" ON journal_entries FOR UPDATE USING (company_id = auth.company_id());

CREATE POLICY "Company select" ON third_parties FOR SELECT USING (company_id = auth.company_id());
CREATE POLICY "Company insert" ON third_parties FOR INSERT WITH CHECK (company_id = auth.company_id());
CREATE POLICY "Company update" ON third_parties FOR UPDATE USING (company_id = auth.company_id());
CREATE POLICY "Company delete" ON third_parties FOR DELETE USING (company_id = auth.company_id());

CREATE POLICY "Company select" ON products FOR SELECT USING (company_id = auth.company_id());
CREATE POLICY "Company insert" ON products FOR INSERT WITH CHECK (company_id = auth.company_id());
CREATE POLICY "Company update" ON products FOR UPDATE USING (company_id = auth.company_id());
CREATE POLICY "Company delete" ON products FOR DELETE USING (company_id = auth.company_id());

CREATE POLICY "Company select" ON invoices FOR SELECT USING (company_id = auth.company_id());
CREATE POLICY "Company insert" ON invoices FOR INSERT WITH CHECK (company_id = auth.company_id());
CREATE POLICY "Company update" ON invoices FOR UPDATE USING (company_id = auth.company_id());

CREATE POLICY "Company select" ON employees FOR SELECT USING (company_id = auth.company_id());
CREATE POLICY "Company insert" ON employees FOR INSERT WITH CHECK (company_id = auth.company_id());
CREATE POLICY "Company update" ON employees FOR UPDATE USING (company_id = auth.company_id());

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Update timestamp trigger function
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Apply update timestamp trigger to all tables with updated_at
CREATE TRIGGER update_companies_updated_at BEFORE UPDATE ON companies
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_fiscal_years_updated_at BEFORE UPDATE ON fiscal_years
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_chart_of_accounts_updated_at BEFORE UPDATE ON chart_of_accounts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_invoices_updated_at BEFORE UPDATE ON invoices
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_employees_updated_at BEFORE UPDATE ON employees
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================
-- MOROCCAN CGNC CHART OF ACCOUNTS SEED
-- ============================================

-- This will be populated via a separate migration
-- The CGNC has 9 classes with hundreds of accounts

-- Insert number sequences defaults
INSERT INTO number_sequences (company_id, sequence_type, prefix, current_number, padding)
SELECT
  id,
  'journal_entry',
  'EC',
  0,
  8
FROM companies;

INSERT INTO number_sequences (company_id, sequence_type, prefix, current_number, padding)
SELECT
  id,
  'invoice',
  'FAC',
  0,
  6
FROM companies;

INSERT INTO number_sequences (company_id, sequence_type, prefix, current_number, padding)
SELECT
  id,
  'payment',
  'PAY',
  0,
  6
FROM companies;

INSERT INTO number_sequences (company_id, sequence_type, prefix, current_number, padding)
SELECT
  id,
  'sales_order',
  'SO',
  0,
  6
FROM companies;

INSERT INTO number_sequences (company_id, sequence_type, prefix, current_number, padding)
SELECT
  id,
  'purchase_order',
  'PO',
  0,
  6
FROM companies;
