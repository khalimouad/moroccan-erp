# Database Schema Documentation

## Overview

This document describes the complete database schema for the Moroccan ERP system, designed for multi-tenant SaaS deployment with Row Level Security (RLS).

## Architecture Principles

1. **Multi-tenant**: All data scoped by `company_id` with RLS
2. **Audit Trail**: All tables have `created_at`, `updated_at`, `created_by`, `updated_by`
3. **Soft Deletes**: Critical tables use `deleted_at` for recoverability
4. **Referential Integrity**: Foreign keys with appropriate cascade rules
5. **Performance**: Strategic indexes on frequently queried columns

---

## Core Tables

### Companies & Users

#### `companies`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| name | text | Company name |
| ice | text | Identifiant Commun de l'entreprise (15 chars) |
| rc | text | Registre de commerce |
| if | text | Identifiant fiscal |
| cnss | text | CNSS number |
| address | text | Street address |
| city | text | City |
| postal_code | text | Postal code |
| phone | text | Phone number |
| email | text | Email address |
| website | text | Website URL |
| logo_url | text | Logo storage URL |
| fiscal_year_start | date | Start of fiscal year |
| currency | text | Default currency (MAD) |
| timezone | text | Company timezone |
| plan | text | Subscription plan |
| is_active | boolean | Active status |
| created_at | timestamptz | Creation timestamp |
| updated_at | timestamptz | Last update |

#### `users`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key (references auth.users) |
| company_id | uuid | FK to companies |
| email | text | Email address |
| full_name | text | Full name |
| role | text | admin, accountant, sales, inventory, hr |
| permissions | jsonb | Granular permissions |
| is_active | boolean | Active status |
| last_login | timestamptz | Last login time |

#### `branches`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| name | text | Branch name |
| code | text | Branch code |
| address | text | Address |
| city | text | City |
| is_active | boolean | Active status |

---

## Accounting Module

### `chart_of_accounts` (Plan Comptable CGNC)
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| account_number | text | CGNC account number (e.g., 712100) |
| account_name | text | Account name |
| account_name_ar | text | Arabic name |
| class | integer | CGNC class (1-9) |
| category | text | Detailed category |
| parent_id | uuid | FK to parent account |
| is_active | boolean | Active status |
| allow_entry | boolean | Allows journal entries |

### CGNC Classes
| Class | Category | Description |
|-------|----------|-------------|
| 1 | Capital | Capital, reserves, results |
| 2 | Fixed Assets | Immobilizations |
| 3 | Inventory | Stocks |
| 4 | Third Parties | Suppliers, customers |
| 5 | Financial | Treasury |
| 6 | Expenses | Charges |
| 7 | Revenue | Produits |
| 8 | Results | Comptes de résultats |
| 9 | Cost Accounting | Comptabilité analytique |

### `journal_entries` (Écritures Comptables)
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| entry_number | text | Entry number (sequential) |
| journal_id | uuid | FK to journals |
| fiscal_year_id | uuid | FK to fiscal_years |
| date | date | Entry date |
| reference | text | External reference |
| description | text | Description |
| status | text | draft, posted, validated |
| posted_at | timestamptz | Posting timestamp |
| posted_by | uuid | FK to users |

### `journal_entry_lines`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| entry_id | uuid | FK to journal_entries |
| account_id | uuid | FK to chart_of_accounts |
| third_party_id | uuid | FK to third_parties |
| debit | numeric(18,2) | Debit amount |
| credit | numeric(18,2) | Credit amount |
| description | text | Line description |

### `journals`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| code | text | Journal code (ACH, VTE, TRE, etc.) |
| name | text | Journal name |
| type | text | purchase, sales, cash, bank, general |
| is_active | boolean | Active status |

### `fiscal_years`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| name | text | Year name (e.g., "2025") |
| start_date | date | Start date |
| end_date | date | End date |
| status | text | open, closed |
| closed_at | timestamptz | Closing timestamp |
| closed_by | uuid | FK to users |

---

## Third Parties Module

### `third_parties`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| type | text | customer, supplier, employee, other |
| code | text | Unique code |
| name | text | Name |
| legal_name | text | Legal name |
| ice | text | ICE number |
| if | text | Fiscal ID |
| rc | text | Trade registry |
| cnss | text | CNSS number |
| cin | text | CIN (for individuals) |
| address | text | Address |
| city | text | City |
| postal_code | text | Postal code |
| country | text | Country code (MA) |
| phone | text | Phone |
| email | text | Email |
| website | text | Website |
| payment_terms | integer | Payment terms (days) |
| credit_limit | numeric(18,2) | Credit limit |
| vat_exempt | boolean | VAT exempt |
| vat_regime | text | VAT regime |
| is_active | boolean | Active status |

---

## Inventory Module

### `warehouses`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| branch_id | uuid | FK to branches |
| code | text | Warehouse code |
| name | text | Warehouse name |
| address | text | Address |
| is_active | boolean | Active status |

### `locations`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| warehouse_id | uuid | FK to warehouses |
| code | text | Location code |
| name | text | Location name |
| type | text | shelf, bin, area |

### `products`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| sku | text | Stock keeping unit |
| barcode | text | Barcode |
| name | text | Product name |
| name_ar | text | Arabic name |
| description | text | Description |
| category_id | uuid | FK to product_categories |
| unit | text | Unit (PCS, KG, M, L, etc.) |
| unit_weight | numeric(10,3) | Weight per unit |
| purchase_price | numeric(18,2) | Purchase price |
| sale_price | numeric(18,2) | Sale price |
| vat_rate | numeric(5,2) | VAT rate |
| min_stock | numeric(18,2) | Minimum stock level |
| max_stock | numeric(18,2) | Maximum stock level |
| reorder_point | numeric(18,2) | Reorder point |
| is_active | boolean | Active status |
| is_stockable | boolean | Can be stocked |

### `product_categories`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| name | text | Category name |
| parent_id | uuid | FK to parent category |

### `stock`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| product_id | uuid | FK to products |
| warehouse_id | uuid | FK to warehouses |
| location_id | uuid | FK to locations |
| quantity | numeric(18,2) | Current quantity |
| reserved | numeric(18,2) | Reserved quantity |
| available | numeric(18,2) | Available quantity |
| avg_cost | numeric(18,2) | Weighted average cost |
| last_movement | timestamptz | Last movement date |

### `stock_movements`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| product_id | uuid | FK to products |
| warehouse_id | uuid | FK to warehouses |
| location_id | uuid | FK to locations |
| type | text | in, out, transfer |
| quantity | numeric(18,2) | Movement quantity |
| unit_cost | numeric(18,2) | Unit cost |
| reference_type | text | purchase, sale, adjustment, transfer |
| reference_id | uuid | FK to reference document |
| notes | text | Notes |

---

## Sales & Purchases Module

### `sales_orders`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| order_number | text | Order number |
| customer_id | uuid | FK to third_parties |
| date | date | Order date |
| delivery_date | date | Expected delivery |
| status | text | draft, confirmed, shipped, delivered, cancelled |
| subtotal | numeric(18,2) | Subtotal |
| vat_amount | numeric(18,2) | VAT amount |
| total | numeric(18,2) | Total |
| notes | text | Notes |

### `sales_order_lines`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| order_id | uuid | FK to sales_orders |
| product_id | uuid | FK to products |
| description | text | Description |
| quantity | numeric(18,2) | Quantity |
| unit_price | numeric(18,2) | Unit price |
| vat_rate | numeric(5,2) | VAT rate |
| discount | numeric(18,2) | Discount |
| total | numeric(18,2) | Line total |

### `purchase_orders`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| order_number | text | Order number |
| supplier_id | uuid | FK to third_parties |
| date | date | Order date |
| expected_date | date | Expected delivery |
| status | text | draft, ordered, received, cancelled |
| subtotal | numeric(18,2) | Subtotal |
| vat_amount | numeric(18,2) | VAT amount |
| total | numeric(18,2) | Total |

### `purchase_order_lines`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| order_id | uuid | FK to purchase_orders |
| product_id | uuid | FK to products |
| description | text | Description |
| quantity | numeric(18,2) | Quantity |
| unit_price | numeric(18,2) | Unit price |
| vat_rate | numeric(5,2) | VAT rate |
| total | numeric(18,2) | Line total |

---

## Invoicing Module

### `invoices`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| invoice_number | text | Invoice number |
| invoice_type | text | invoice, credit_note, debit_note |
| third_party_id | uuid | FK to third_parties |
| date | date | Invoice date |
| due_date | date | Due date |
| status | text | draft, sent, paid, cancelled |
| subtotal | numeric(18,2) | Subtotal |
| vat_amount | numeric(18,2) | VAT amount |
| total | numeric(18,2) | Total |
| paid_amount | numeric(18,2) | Paid amount |
| qr_code | text | Electronic invoice QR |
| digital_signature | text | Digital signature |
| xml_hash | text | XML hash for SIMPL |

### `invoice_lines`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| invoice_id | uuid | FK to invoices |
| product_id | uuid | FK to products |
| description | text | Description |
| quantity | numeric(18,2) | Quantity |
| unit_price | numeric(18,2) | Unit price |
| vat_rate | numeric(5,2) | VAT rate |
| discount | numeric(18,2) | Discount |
| total | numeric(18,2) | Line total |

### `payments`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| payment_number | text | Payment number |
| invoice_id | uuid | FK to invoices |
| date | date | Payment date |
| amount | numeric(18,2) | Payment amount |
| method | text | cash, check, bank_transfer, card |
| reference | text | Payment reference |
| bank_account_id | uuid | FK to bank_accounts |

---

## Tax Module

### `vat_declarations`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| period | text | Period (YYYY-MM) |
| status | text | draft, submitted, paid |
| vat_collected | numeric(18,2) | VAT collected |
| vat_deductible | numeric(18,2) | VAT deductible |
| vat_due | numeric(18,2) | VAT due |
| submission_date | date | Submission date |
| simpl_reference | text | SIMPL reference |

### `is_declarations` (Impôt sur les Sociétés)
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| fiscal_year_id | uuid | FK to fiscal_years |
| status | text | draft, submitted, paid |
| taxable_income | numeric(18,2) | Taxable income |
| tax_rate | numeric(5,2) | Tax rate |
| tax_due | numeric(18,2) | Tax due |
| payments | numeric(18,2) | Advance payments |
| balance_due | numeric(18,2) | Balance due |

### `ir_declarations` (Impôt sur le Revenu)
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| year | integer | Tax year |
| month | integer | Month |
| status | text | draft, submitted, paid |
| gross_salaries | numeric(18,2) | Gross salaries |
| deductions | numeric(18,2) | Deductions |
| ir_withheld | numeric(18,2) | IR withheld |
| submission_date | date | Submission date |

---

## Payroll Module

### `employees`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| third_party_id | uuid | FK to third_parties |
| employee_number | text | Employee number |
| cin | text | CIN number |
| cnss | text | CNSS number |
| hire_date | date | Hire date |
| termination_date | date | Termination date |
| department | text | Department |
| position | text | Position |
| contract_type | text | CDI, CDD, internship |
| base_salary | numeric(18,2) | Base salary |
| hourly_rate | numeric(18,2) | Hourly rate |
| bank_account | text | Bank account |
| bank_name | text | Bank name |
| is_active | boolean | Active status |

### `payroll_runs`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| period | text | Period (YYYY-MM) |
| status | text | draft, processed, paid |
| processed_at | timestamptz | Processing time |
| processed_by | uuid | FK to users |
| total_gross | numeric(18,2) | Total gross |
| total_deductions | numeric(18,2) | Total deductions |
| total_net | numeric(18,2) | Total net |

### `pay_slips`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| payroll_run_id | uuid | FK to payroll_runs |
| employee_id | uuid | FK to employees |
| base_salary | numeric(18,2) | Base salary |
| overtime | numeric(18,2) | Overtime pay |
| bonuses | numeric(18,2) | Bonuses |
| gross_salary | numeric(18,2) | Gross salary |
| cnss_employee | numeric(18,2) | CNSS employee |
| amo_employee | numeric(18,2) | AMO employee |
| ir | numeric(18,2) | IR withheld |
| other_deductions | numeric(18,2) | Other deductions |
| net_salary | numeric(18,2) | Net salary |
| payment_date | date | Payment date |

---

## Fixed Assets Module

### `fixed_assets`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| company_id | uuid | FK to companies |
| asset_number | text | Asset number |
| name | text | Asset name |
| category | text | Category |
| acquisition_date | date | Acquisition date |
| acquisition_cost | numeric(18,2) | Acquisition cost |
| residual_value | numeric(18,2) | Residual value |
| useful_life | integer | Useful life (months) |
| depreciation_method | text | linear, declining |
| depreciation_rate | numeric(5,2) | Depreciation rate |
| accumulated_depreciation | numeric(18,2) | Accumulated depreciation |
| book_value | numeric(18,2) | Book value |
| location | text | Physical location |
| status | text | active, disposed, sold |

### `asset_depreciations`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| asset_id | uuid | FK to fixed_assets |
| fiscal_year_id | uuid | FK to fiscal_years |
| period | text | Period (YYYY-MM) |
| amount | numeric(18,2) | Depreciation amount |
| accumulated | numeric(18,2) | Accumulated depreciation |
| book_value | numeric(18,2) | Book value after |

---

## Indexes

```sql
-- Performance indexes
CREATE INDEX idx_journal_entries_company_date ON journal_entries(company_id, date);
CREATE INDEX idx_journal_entry_lines_account ON journal_entry_lines(account_id);
CREATE INDEX idx_stock_product_warehouse ON stock(product_id, warehouse_id);
CREATE INDEX idx_invoices_company_date ON invoices(company_id, date);
CREATE INDEX idx_invoices_third_party ON invoices(third_party_id);
CREATE INDEX idx_third_parties_company_type ON third_parties(company_id, type);
```

---

## Row Level Security

All tables implement RLS policies:

```sql
-- Example: Users can only see their company's data
CREATE POLICY "Users can view own company data" ON companies
  FOR SELECT USING (
    id IN (
      SELECT company_id FROM users WHERE id = auth.uid()
    )
  );
```

---

## Moroccan Chart of Accounts (CGNC)

The system comes pre-loaded with the standard CGNC chart of accounts with 9 classes and detailed sub-accounts for all business operations.
