# Design Document: Complete Missing Pages

## Overview

This design addresses the systematic completion of 21 missing pages across the Next.js ERP application. The application follows a consistent three-page pattern for each entity: list pages, detail/edit pages, and create pages. This design ensures all missing pages are implemented with consistent architecture, styling, and behavior patterns.

### Scope

The implementation covers:
- **9 HR module pages**: attendance (detail, create), CNSS (detail, create), payroll (detail, create), payslips (create), social (detail, create)
- **3 Purchases module pages**: invoices detail, suppliers (detail, create)
- **6 Top-level entity pages**: customers (list, detail, create), invoices (list, detail, create)

### Design Goals

1. **Consistency**: All pages follow established patterns from existing implementations
2. **Maintainability**: Reusable components and standardized data flow
3. **User Experience**: Seamless navigation, proper loading/error states, and accessibility
4. **Code Quality**: TypeScript type safety, proper validation, and clean architecture

## Architecture

### Technology Stack

- **Framework**: Next.js 13+ with App Router
- **Language**: TypeScript
- **UI Library**: React 18+
- **Styling**: Tailwind CSS
- **Icons**: lucide-react
- **Form Management**: Controlled components with useState
- **Navigation**: next/navigation (useRouter, useParams, Link)
- **Data Fetching**: Native fetch API with async/await

### Page Architecture Patterns

#### List Page Pattern
```
┌─────────────────────────────────────┐
│ Header (Title + Create Button)     │
├─────────────────────────────────────┤
│ Filters & Search Bar                │
├─────────────────────────────────────┤
│ Data Table                          │
│  - Sortable columns                 │
│  - Row actions (view, edit)         │
│  - Selection checkboxes             │
│  - Status badges                    │
├─────────────────────────────────────┤
│ Pagination Controls                 │
└─────────────────────────────────────┘
```

#### Detail/Edit Page Pattern
```
┌─────────────────────────────────────┐
│ Header (Back + Title + Delete)     │
├─────────────────────────────────────┤
│ Tabs (for complex entities)        │
├─────────────────────────────────────┤
│ Form Fields (grouped by section)   │
│  - Input components                 │
│  - Select dropdowns                 │
│  - Date pickers                     │
│  - Validation feedback              │
├─────────────────────────────────────┤
│ Action Buttons (Cancel + Save)     │
└─────────────────────────────────────┘
```

#### Create Page Pattern
```
┌─────────────────────────────────────┐
│ Header (Title + Cancel Button)     │
├─────────────────────────────────────┤
│ Form Fields (required fields)      │
│  - Input validation                 │
│  - Error messages                   │
│  - Helper text                      │
├─────────────────────────────────────┤
│ Action Buttons (Cancel + Create)   │
└─────────────────────────────────────┘
```

### Directory Structure

```
app/(app)/
├── hr/
│   ├── attendance/
│   │   ├── page.tsx (existing list)
│   │   ├── [id]/page.tsx (NEW detail)
│   │   └── new/page.tsx (NEW create)
│   ├── cnss/
│   │   ├── page.tsx (existing list)
│   │   ├── [id]/page.tsx (NEW detail)
│   │   └── new/page.tsx (NEW create)
│   ├── payroll/
│   │   ├── page.tsx (existing list)
│   │   ├── [id]/page.tsx (NEW detail)
│   │   └── new/page.tsx (NEW create)
│   ├── payslips/
│   │   ├── page.tsx (existing list)
│   │   ├── [id]/page.tsx (existing detail)
│   │   └── new/page.tsx (NEW create)
│   └── social/
│       ├── page.tsx (existing list)
│       ├── [id]/page.tsx (NEW detail)
│       └── new/page.tsx (NEW create)
├── purchases/
│   ├── invoices/
│   │   ├── page.tsx (existing list)
│   │   ├── [id]/page.tsx (NEW detail)
│   │   └── new/page.tsx (existing create)
│   └── suppliers/
│       ├── page.tsx (existing list)
│       ├── [code]/page.tsx (NEW detail - uses code param)
│       └── new/page.tsx (NEW create)
├── customers/ (NEW directory)
│   ├── page.tsx (NEW list)
│   ├── [id]/page.tsx (NEW detail)
│   └── new/page.tsx (NEW create)
└── invoices/ (NEW directory)
    ├── page.tsx (NEW list)
    ├── [id]/page.tsx (NEW detail)
    └── new/page.tsx (NEW create)
```

### API Route Structure

All pages will integrate with API routes following the pattern:
```
/api/{module}/{entity}
  - GET: List all records
  - POST: Create new record

/api/{module}/{entity}/[id]
  - GET: Fetch single record
  - PUT/PATCH: Update record
  - DELETE: Delete record
```

For entities without a module prefix (customers, invoices):
```
/api/customers
/api/customers/[id]
/api/invoices
/api/invoices/[id]
```

## Components and Interfaces

### Reusable UI Components

All pages will use the existing component library from `/components/ui`:

- **Button**: Primary actions, secondary actions, destructive actions
- **Input**: Text, number, email, tel, date inputs
- **Select**: Dropdown selections with options
- **Textarea**: Multi-line text input
- **Checkbox**: Boolean selections
- **DatePicker**: Date selection with calendar

### Page-Level Components

#### ListPageHeader
```typescript
interface ListPageHeaderProps {
  title: string
  description: string
  breadcrumbs?: { label: string; href: string }[]
  createButtonLabel: string
  createButtonHref: string
  moduleColor?: string // e.g., 'hr', 'purchases', 'inventory'
}
```

#### DataTable
```typescript
interface Column<T> {
  key: keyof T
  label: string
  sortable?: boolean
  render?: (value: any, row: T) => React.ReactNode
  align?: 'left' | 'center' | 'right'
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  onRowClick?: (row: T) => void
  selectable?: boolean
  selected?: string[]
  onSelectionChange?: (selected: string[]) => void
}
```

#### FormSection
```typescript
interface FormSectionProps {
  title?: string
  children: React.ReactNode
  className?: string
}
```

### Type Definitions

#### HR Module Types

```typescript
// Attendance
interface Attendance {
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

// CNSS Declaration
interface CNSSDeclaration {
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

// Payroll
interface Payroll {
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

// Social Declaration
interface SocialDeclaration {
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
```

#### Purchases Module Types

```typescript
// Purchase Invoice
interface PurchaseInvoice {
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

interface PurchaseInvoiceLine {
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

// Supplier
interface Supplier {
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
```

#### Top-Level Entity Types

```typescript
// Customer
interface Customer {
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

// Invoice (Sales)
interface Invoice {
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

interface InvoiceLine {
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
```

## Data Models

### Data Flow Architecture

```
┌──────────────┐
│   UI Page    │
└──────┬───────┘
       │ useState (local state)
       │ useEffect (data fetching)
       ↓
┌──────────────┐
│  fetch API   │
└──────┬───────┘
       │ HTTP Request
       ↓
┌──────────────┐
│  API Route   │
│  /api/...    │
└──────┬───────┘
       │ (Currently: Demo Data)
       │ (Future: Supabase Client)
       ↓
┌──────────────┐
│  Data Layer  │
└──────────────┘
```

### State Management Pattern

Each page manages its own state using React hooks:

```typescript
// List Page State
const [data, setData] = useState<Entity[]>([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState<string | null>(null)
const [search, setSearch] = useState('')
const [filters, setFilters] = useState<Filters>({})
const [sortField, setSortField] = useState('')
const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
const [selected, setSelected] = useState<string[]>([])

// Detail/Edit Page State
const [entity, setEntity] = useState<Entity | null>(null)
const [loading, setLoading] = useState(true)
const [saving, setSaving] = useState(false)
const [error, setError] = useState<string | null>(null)

// Create Page State
const [formData, setFormData] = useState<Partial<Entity>>(initialValues)
const [errors, setErrors] = useState<Record<string, string>>({})
const [submitting, setSubmitting] = useState(false)
```

### Data Fetching Patterns

#### List Page Data Fetching
```typescript
useEffect(() => {
  const fetchData = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/module/entity')
      const json = await response.json()
      setData(json.data || [])
    } catch (err) {
      setError('Failed to load data')
    } finally {
      setLoading(false)
    }
  }
  fetchData()
}, [])
```

#### Detail Page Data Fetching
```typescript
useEffect(() => {
  const fetchEntity = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/module/entity/${id}`)
      if (!response.ok) throw new Error('Not found')
      const data = await response.json()
      setEntity(data)
    } catch (err) {
      setError('Entity not found')
    } finally {
      setLoading(false)
    }
  }
  fetchEntity()
}, [id])
```

#### Form Submission Pattern
```typescript
const handleSubmit = async () => {
  setSaving(true)
  try {
    const response = await fetch('/api/module/entity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
    if (!response.ok) {
      const { error } = await response.json()
      throw new Error(error || 'Failed to save')
    }
    const created = await response.json()
    router.push(`/module/entity/${created.id}`)
  } catch (err) {
    setError(err.message)
  } finally {
    setSaving(false)
  }
}
```

### Validation Strategy

#### Client-Side Validation

Each form implements validation before submission:

```typescript
const validateForm = (data: Partial<Entity>): Record<string, string> => {
  const errors: Record<string, string> = {}
  
  // Required field validation
  if (!data.name?.trim()) {
    errors.name = 'Name is required'
  }
  
  // Format validation
  if (data.email && !isValidEmail(data.email)) {
    errors.email = 'Invalid email format'
  }
  
  // Range validation
  if (data.amount && data.amount < 0) {
    errors.amount = 'Amount must be positive'
  }
  
  return errors
}
```

#### Server-Side Validation

API routes validate incoming data:

```typescript
// In API route handler
if (!body.name || !body.date) {
  return NextResponse.json(
    { error: 'Missing required fields' },
    { status: 400 }
  )
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property Reflection

After analyzing all acceptance criteria, several properties can be consolidated:

- **File creation properties (1.1-3.6)**: All 18 file creation criteria test the same behavior (file exists at path) and can be consolidated into a single property that validates all 21 files exist.
- **List page structure properties (4.1-4.2)**: Can be combined into one comprehensive property about list page structure.
- **Detail page structure properties (4.3-4.4)**: Can be combined into one comprehensive property about detail page structure.
- **Create page structure properties (4.5-4.6)**: Can be combined into one comprehensive property about create page structure.
- **Navigation properties (5.1-5.3)**: Can be combined into one property about navigation links.
- **API endpoint properties (6.2-6.5)**: Can be combined into one property about correct HTTP methods.
- **API route verification properties (11.1-11.6)**: Can be combined into one property about API route existence checks.

### Property 1: All Required Page Files Exist

*For all* 21 missing pages specified in the requirements (9 HR pages, 3 purchases pages, 6 top-level entity pages), each page file SHALL exist at its designated path in the file system.

**Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6**

### Property 2: List Pages Have Required Structure

*For all* generated list pages (customers, invoices), each page SHALL contain a data table component, filtering controls, sorting capabilities, and a "Create New" button that links to the corresponding /new route.

**Validates: Requirements 4.1, 4.2**

### Property 3: Detail Pages Have Required Structure

*For all* generated detail pages, each page SHALL contain form fields for entity properties, a Save button, a Cancel button, and a back navigation button.

**Validates: Requirements 4.3, 4.4, 5.2**

### Property 4: Create Pages Have Required Structure

*For all* generated create pages, each page SHALL contain form fields for required entity properties, a Create button, and a Cancel button that navigates back to the list page.

**Validates: Requirements 4.5, 4.6, 5.3**

### Property 5: Component Import Consistency

*For all* pages of the same type (list, detail, or create), each page SHALL import the same core set of components from /components/ui and use consistent React patterns (useState, useEffect, useRouter, useParams).

**Validates: Requirements 4.7, 4.8, 7.2**

### Property 6: List Pages Link to Detail Pages

*For all* generated list pages, each row in the data table SHALL include a navigation link to the corresponding detail page using the record's identifier.

**Validates: Requirements 5.1**

### Property 7: Successful Create Redirects to Detail

*For all* create pages, when a record is successfully created (API returns success), the page SHALL redirect to the detail page of the newly created record.

**Validates: Requirements 5.4**

### Property 8: Successful Update Shows Feedback

*For all* detail pages, when a record is successfully updated (API returns success), the page SHALL display a success message or indicator and remain on the detail page.

**Validates: Requirements 5.5**

### Property 9: API Endpoints Use Correct HTTP Methods

*For all* generated pages, list pages SHALL use GET requests, detail pages SHALL use GET for fetching and PUT/PATCH for updating, create pages SHALL use POST for creating, and all pages SHALL use the correct API route structure (/api/{module}/{entity}).

**Validates: Requirements 6.1, 6.2, 6.3, 6.4, 6.5**

### Property 10: Loading States Are Handled

*For all* generated pages that fetch data, each page SHALL display a loading indicator while data is being fetched and hide it once the fetch completes (success or error).

**Validates: Requirements 6.6**

### Property 11: Error States Are Handled

*For all* generated pages that fetch data, when an API call fails, each page SHALL display an appropriate error message to the user.

**Validates: Requirements 6.7**

### Property 12: Tailwind CSS Classes Are Used

*For all* generated pages, each page SHALL use Tailwind CSS utility classes for styling and SHALL use module-specific color classes (e.g., hr-DEFAULT, purchases-DEFAULT) where appropriate.

**Validates: Requirements 7.1, 7.5**

### Property 13: Layout Components Are Used

*For all* generated pages, each page SHALL follow the existing layout patterns including Card components, proper spacing classes, and consistent page structure.

**Validates: Requirements 7.3**

### Property 14: Form Validation Displays Errors

*For all* generated create and detail pages with forms, when a user submits invalid data, the page SHALL display field-level error messages for each invalid field.

**Validates: Requirements 8.1**

### Property 15: Required Field Validation

*For all* generated create and detail pages with forms, when a user attempts to submit with missing required fields, the page SHALL prevent submission and highlight the missing fields.

**Validates: Requirements 8.2**

### Property 16: Zod Schema Validation

*For all* generated pages where Zod validation schemas exist in the codebase, the pages SHALL use those schemas for form validation.

**Validates: Requirements 8.4**

### Property 17: Submit Button State Management

*For all* generated create and detail pages with forms, the submit button SHALL be disabled while submission is in progress and enabled when validation passes.

**Validates: Requirements 8.5, 8.6**

### Property 18: Empty State Display

*For all* generated list pages, when the data array is empty, the page SHALL display an empty state message with a "Create First Record" call-to-action button.

**Validates: Requirements 9.1, 9.2**

### Property 19: Empty State Consistency

*For all* generated list pages, empty state messages SHALL follow a consistent format and tone across all modules.

**Validates: Requirements 9.3**

### Property 20: ARIA Labels on Interactive Elements

*For all* generated pages, interactive elements (buttons, inputs, links) SHALL include appropriate ARIA labels or aria-label attributes for screen reader accessibility.

**Validates: Requirements 10.1**

### Property 21: Semantic HTML Usage

*For all* generated pages, the HTML structure SHALL use semantic elements (button, nav, main, form, table) rather than generic div elements for interactive and structural components.

**Validates: Requirements 10.3**

### Property 22: Error Message Accessibility

*For all* generated pages, when error messages are displayed, they SHALL include appropriate ARIA attributes (aria-live, role="alert") to announce them to screen readers.

**Validates: Requirements 10.5**

### Property 23: Focus Indicators Present

*For all* generated pages, interactive elements SHALL have visible focus indicators defined through CSS (focus:ring, focus:outline classes).

**Validates: Requirements 10.6**

### Property 24: API Route Existence Verification

*For all* entities requiring page generation, the generator SHALL verify that corresponding API routes exist at /api/{module}/{entity} before creating the pages.

**Validates: Requirements 11.1, 11.2, 11.3, 11.4, 11.5, 11.6**

### Property 25: Missing API Routes Are Created

*For all* entities where API routes are missing, the generator SHALL create the necessary API route files following the existing pattern with demo data.

**Validates: Requirements 11.7, 11.8**

## Error Handling

### Client-Side Error Handling

#### Network Errors
```typescript
try {
  const response = await fetch('/api/...')
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }
  const data = await response.json()
  // Process data
} catch (error) {
  if (error instanceof TypeError) {
    // Network error (no connection)
    setError('Unable to connect. Please check your internet connection.')
  } else {
    // HTTP error or other
    setError('Failed to load data. Please try again.')
  }
}
```

#### Validation Errors
```typescript
const errors = validateForm(formData)
if (Object.keys(errors).length > 0) {
  setErrors(errors)
  return // Prevent submission
}
```

#### Not Found Errors
```typescript
if (!response.ok) {
  if (response.status === 404) {
    setError('Record not found')
    // Optionally redirect to list page
    setTimeout(() => router.push('/module/entity'), 2000)
  }
}
```

### Server-Side Error Handling

#### API Route Error Responses
```typescript
// Missing required fields
if (!body.name || !body.date) {
  return NextResponse.json(
    { error: 'Missing required fields: name, date' },
    { status: 400 }
  )
}

// Record not found
const record = await findRecord(id)
if (!record) {
  return NextResponse.json(
    { error: 'Record not found' },
    { status: 404 }
  )
}

// Server error
try {
  // Database operation
} catch (error) {
  console.error('Database error:', error)
  return NextResponse.json(
    { error: 'Internal server error' },
    { status: 500 }
  )
}
```

### Error Display Patterns

#### Inline Field Errors
```tsx
<div className="space-y-1">
  <Input
    value={value}
    onChange={onChange}
    className={errors.field ? 'border-red-400' : ''}
  />
  {errors.field && (
    <p className="text-xs text-red-600" role="alert">
      {errors.field}
    </p>
  )}
</div>
```

#### Page-Level Errors
```tsx
{error && (
  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4" role="alert">
    <p className="text-sm text-red-800">{error}</p>
  </div>
)}
```

#### Loading States
```tsx
if (loading) {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      <span className="ml-3 text-gray-500">Loading...</span>
    </div>
  )
}
```

## Testing Strategy

### Dual Testing Approach

This feature requires both unit tests and property-based tests to ensure comprehensive coverage:

- **Unit tests**: Verify specific examples, edge cases, and error conditions
- **Property tests**: Verify universal properties across all inputs

### Unit Testing

Unit tests will focus on:

1. **File Existence Tests**: Verify each of the 21 page files exists at the correct path
2. **Component Rendering**: Test that pages render without errors
3. **Navigation**: Test that links navigate to correct routes
4. **Form Submission**: Test specific form submission scenarios
5. **Error Handling**: Test specific error conditions (404, 500, network errors)
6. **Edge Cases**: Empty data arrays, missing optional fields, boundary values

Example unit test structure:
```typescript
describe('Attendance Detail Page', () => {
  it('should render attendance details', () => {
    // Test specific rendering
  })
  
  it('should handle 404 errors', () => {
    // Test specific error case
  })
  
  it('should navigate back on cancel', () => {
    // Test specific navigation
  })
})
```

### Property-Based Testing

Property-based tests will verify universal properties across all generated pages. We will use **fast-check** (for TypeScript/JavaScript) as the property-based testing library.

Each property test will:
- Run a minimum of 100 iterations
- Generate random test data
- Verify the property holds for all inputs
- Reference the design document property

Example property test structure:
```typescript
import fc from 'fast-check'

describe('Property Tests: Complete Missing Pages', () => {
  /**
   * Feature: complete-missing-pages, Property 1: All Required Page Files Exist
   * For all 21 missing pages, each page file SHALL exist at its designated path
   */
  it('should have all 21 required page files', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...REQUIRED_PAGE_PATHS),
        (pagePath) => {
          const fullPath = path.join(process.cwd(), 'app/(app)', pagePath)
          return fs.existsSync(fullPath)
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Feature: complete-missing-pages, Property 5: Component Import Consistency
   * For all pages of the same type, each SHALL import the same core components
   */
  it('should have consistent imports across page types', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('list', 'detail', 'create'),
        (pageType) => {
          const pages = getPagesByType(pageType)
          const imports = pages.map(extractImports)
          const coreImports = getCoreImportsForType(pageType)
          return imports.every(imp => 
            coreImports.every(core => imp.includes(core))
          )
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Feature: complete-missing-pages, Property 12: Tailwind CSS Classes Are Used
   * For all generated pages, each SHALL use Tailwind CSS utility classes
   */
  it('should use Tailwind classes in all pages', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...ALL_GENERATED_PAGES),
        (pagePath) => {
          const content = fs.readFileSync(pagePath, 'utf-8')
          const hasTailwindClasses = /className="[^"]*\b(flex|grid|p-|m-|text-|bg-|border-)/
          return hasTailwindClasses.test(content)
        }
      ),
      { numRuns: 100 }
    )
  })
})
```

### Test Configuration

- **Test Framework**: Jest or Vitest
- **Property Testing Library**: fast-check
- **Minimum Iterations**: 100 per property test
- **Coverage Target**: 80% code coverage for unit tests
- **Property Coverage**: All 25 correctness properties must have corresponding property tests

### Integration Testing

Integration tests will verify:
1. End-to-end page flows (list → create → detail → edit)
2. API integration with demo data
3. Navigation between pages
4. Form submission and data persistence

### Accessibility Testing

Accessibility tests will verify:
1. ARIA labels on interactive elements
2. Semantic HTML structure
3. Keyboard navigation (manual testing)
4. Screen reader compatibility (manual testing)
5. Color contrast (manual testing)

