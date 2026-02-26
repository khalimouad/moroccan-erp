# Development Roadmap

## Overview

This roadmap outlines the development phases for the Moroccan ERP system. Each phase builds upon the previous, delivering incremental value.

---

## Phase 1: Foundation (Weeks 1-4)

**Goal**: Core infrastructure and authentication

### Deliverables
- [ ] Next.js 14 project setup with App Router
- [ ] Supabase project configuration
- [ ] Database migrations (initial schema)
- [ ] Authentication system (email/password, OAuth)
- [ ] Multi-company support
- [ ] User management with roles
- [ ] Base UI components (shadcn/ui)
- [ ] Dashboard layout

### Technical Tasks
```
apps/web/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   ├── dashboard/page.tsx
│   │   ├── settings/
│   │   │   ├── company/page.tsx
│   │   │   └── users/page.tsx
│   │   └── layout.tsx
│   └── layout.tsx
├── components/
│   ├── ui/           # shadcn components
│   ├── layout/
│   │   ├── sidebar.tsx
│   │   ├── header.tsx
│   │   └── footer.tsx
│   └── auth/
│       └── auth-form.tsx
└── lib/
    ├── supabase/
    │   ├── client.ts
    │   ├── server.ts
    │   └── middleware.ts
    └── auth/
        └── permissions.ts
```

### Acceptance Criteria
- User can register, login, logout
- User can create/join a company
- User can invite team members
- Responsive UI works on mobile, tablet, desktop

---

## Phase 2: Core Accounting (Weeks 5-8)

**Goal**: Complete accounting module with CGNC compliance

### Deliverables
- [ ] Chart of accounts (CGNC 9 classes)
- [ ] Journal management
- [ ] Journal entries (manual and automatic)
- [ ] Fiscal years management
- [ ] Third parties (customers, suppliers)
- [ ] Basic reports (trial balance, general ledger)

### Technical Tasks
```
apps/web/app/(dashboard)/
├── accounting/
│   ├── chart-of-accounts/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── journals/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── entries/
│   │   ├── page.tsx
│   │   ├── new/page.tsx
│   │   └── [id]/page.tsx
│   ├── third-parties/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── fiscal-years/
│   │   └── page.tsx
│   └── reports/
│       ├── trial-balance/page.tsx
│       └── general-ledger/page.tsx
```

### Accounting Features
- Multi-currency support (MAD default)
- Automatic journal entry numbering
- Third-party reconciliation
- Closing entries generation

### Acceptance Criteria
- User can create chart of accounts
- User can post journal entries
- System validates double-entry (debits = credits)
- Reports show correct balances

---

## Phase 3: Inventory & Sales (Weeks 9-12)

**Goal**: Complete inventory and sales management

### Deliverables
- [ ] Products and categories
- [ ] Warehouses and locations
- [ ] Stock management (in, out, transfers)
- [ ] Stock valuation (weighted average)
- [ ] Sales orders and quotations
- [ ] Purchase orders
- [ ] Delivery notes

### Technical Tasks
```
apps/web/app/(dashboard)/
├── inventory/
│   ├── products/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── categories/page.tsx
│   ├── warehouses/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── stock/
│   │   ├── page.tsx
│   │   ├── movements/page.tsx
│   │   └── adjustments/page.tsx
│   └── reports/
│       ├── stock-level/page.tsx
│       └── stock-card/page.tsx
├── sales/
│   ├── quotations/
│   │   ├── page.tsx
│   │   ├── new/page.tsx
│   │   └── [id]/page.tsx
│   ├── orders/
│   │   ├── page.tsx
│   │   ├── new/page.tsx
│   │   └── [id]/page.tsx
│   └── deliveries/
│       └── page.tsx
├── purchases/
│   ├── orders/
│   │   ├── page.tsx
│   │   ├── new/page.tsx
│   │   └── [id]/page.tsx
│   └── receipts/
│       └── page.tsx
```

### Inventory Features
- Real-time stock updates
- Minimum stock alerts
- Stock movements history
- Barcode scanning (mobile)

### Acceptance Criteria
- User can manage products and stock
- Stock automatically updates on sales/purchases
- User can create sales and purchase orders
- Orders can be converted to invoices

---

## Phase 4: Invoicing & Payments (Weeks 13-16)

**Goal**: Complete invoicing with electronic invoicing support

### Deliverables
- [ ] Invoice creation and management
- [ ] Credit notes and debit notes
- [ ] Payment tracking
- [ ] Aging report
- [ ] Electronic invoice QR codes
- [ ] Invoice templates (PDF)

### Technical Tasks
```
apps/web/app/(dashboard)/
├── invoicing/
│   ├── invoices/
│   │   ├── page.tsx
│   │   ├── new/page.tsx
│   │   └── [id]/page.tsx
│   ├── credit-notes/
│   │   └── page.tsx
│   ├── templates/
│   │   └── page.tsx
│   └── reports/
│       ├── aging/page.tsx
│       └── sales-by-customer/page.tsx
├── payments/
│   ├── page.tsx
│   ├── new/page.tsx
│   └── [id]/page.tsx
└── banking/
    ├── accounts/page.tsx
    └── reconciliation/page.tsx
```

### Electronic Invoicing Features
- QR code generation (per Moroccan standards)
- XML export for SIMPL
- Digital signature support
- Invoice archiving

### Acceptance Criteria
- User can create and send invoices
- System generates QR codes for electronic invoicing
- Payments are tracked and linked to invoices
- Aging report shows outstanding balances

---

## Phase 5: Tax & Payroll (Weeks 17-20)

**Goal**: Complete tax management and payroll

### Deliverables
- [ ] VAT declarations (monthly/quarterly)
- [ ] IS declarations (corporate tax)
- [ ] IR declarations (income tax withholding)
- [ ] Employee management
- [ ] Payroll processing
- [ ] Pay slips generation
- [ ] CNSS/AMO calculations

### Technical Tasks
```
apps/web/app/(dashboard)/
├── tax/
│   ├── vat/
│   │   ├── page.tsx
│   │   └── declarations/
│   │       ├── page.tsx
│   │       └── [id]/page.tsx
│   ├── is/
│   │   └── declarations/page.tsx
│   ├── ir/
│   │   └── declarations/page.tsx
│   └── reports/
│       ├── vat-summary/page.tsx
│       └── tax-liability/page.tsx
├── payroll/
│   ├── employees/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── runs/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── pay-slips/
│   │   └── page.tsx
│   └── reports/
│       ├── payroll-summary/page.tsx
│       └── social-charges/page.tsx
```

### Tax Features (2025 Finance Law)
- VAT: 7%, 10%, 14%, 20% rates
- IS: 15% (≤1M MAD), 20% (>1M MAD)
- IR: Progressive brackets (0-30%)
- CNSS: 6.24% employee, 12.08% employer
- AMO: 2.26% employee, 4.26% employer

### Acceptance Criteria
- System calculates VAT automatically
- Payroll calculates correctly with all deductions
- Tax declarations can be exported for SIMPL
- Pay slips are generated correctly

---

## Phase 6: Reporting & Analytics (Weeks 21-24)

**Goal**: Comprehensive reporting and analytics

### Deliverables
- [ ] Financial statements (Balance sheet, P&L)
- [ ] Cash flow statement
- [ ] Custom report builder
- [ ] Dashboard widgets
- [ ] Export to Excel/PDF
- [ ] SIMPL integration

### Technical Tasks
```
apps/web/app/(dashboard)/
├── reports/
│   ├── financial/
│   │   ├── balance-sheet/page.tsx
│   │   ├── profit-loss/page.tsx
│   │   └── cash-flow/page.tsx
│   ├── sales/
│   │   ├── by-customer/page.tsx
│   │   ├── by-product/page.tsx
│   │   └── by-period/page.tsx
│   ├── inventory/
│   │   ├── valuation/page.tsx
│   │   └── turnover/page.tsx
│   └── custom/
│       ├── builder/page.tsx
│       └── saved/page.tsx
└── analytics/
    └── page.tsx
```

### SIMPL Integration
- EDI/XML generation
- SOAP/REST API integration
- Submission tracking
- Receipt confirmation

### Acceptance Criteria
- Financial statements are accurate
- Reports can be exported
- Dashboard shows key metrics
- SIMPL submissions are tracked

---

## Phase 7: Mobile & Polish (Weeks 25-28)

**Goal**: Mobile optimization and final polish

### Deliverables
- [ ] Progressive Web App (PWA)
- [ ] Offline support for key features
- [ ] Push notifications
- [ ] Performance optimization
- [ ] Accessibility (WCAG 2.1)
- [ ] Documentation
- [ ] Testing (unit, integration, e2e)

### Technical Tasks
```
apps/web/
├── app/
│   └── manifest.json
├── public/
│   ├── sw.js (service worker)
│   └── icons/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
└── docs/
    ├── user-guide.md
    └── api-reference.md
```

### Mobile Features
- Offline product lookup
- Barcode scanning
- Quick invoice creation
- Push notifications for alerts

### Acceptance Criteria
- PWA is installable
- Key features work offline
- App is accessible (screen readers)
- Tests pass with >80% coverage

---

## Technology Decisions

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **State**: React Query + Zustand
- **Forms**: React Hook Form + Zod

### Backend
- **Database**: PostgreSQL (Supabase)
- **Auth**: Supabase Auth
- **Storage**: Supabase Storage
- **Realtime**: Supabase Realtime
- **Edge Functions**: Supabase Functions

### Development
- **Package Manager**: pnpm
- **Testing**: Vitest + Playwright
- **Linting**: ESLint + Prettier
- **CI/CD**: GitHub Actions

---

## Success Metrics

| Phase | Key Metric | Target |
|-------|-----------|--------|
| 1 | User Registration | < 2 min |
| 2 | Journal Entry Creation | < 30 sec |
| 3 | Product Search | < 500ms |
| 4 | Invoice Generation | < 10 sec |
| 5 | Payroll Processing | < 5 min |
| 6 | Report Generation | < 10 sec |
| 7 | Page Load Time | < 2 sec |

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Scope creep | Strict phase boundaries |
| Technical debt | Weekly refactoring sprints |
| Performance issues | Early load testing |
| Regulatory changes | Modular tax calculation |

---

_Last updated: February 2026_
