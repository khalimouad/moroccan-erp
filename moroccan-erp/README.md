# Moroccan ERP Management System 🇲🇦

A comprehensive, mobile-first ERP system designed for Moroccan businesses with full CGNC (Comptabilité Générale Normalisée Marocaine) compliance.

## Features

### Core Modules
- **📊 Accounting** - Full CGNC compliance with 9-class chart of accounts
- **📦 Inventory** - Multi-warehouse, multi-location stock management
- **🛒 Sales & Purchases** - Complete order management with quotes, orders, deliveries
- **💵 Invoicing** - Electronic invoicing with digital signatures
- **👥 Payroll** - Moroccan payroll with CNSS, AMO, IR calculations
- **🏗️ Fixed Assets** - Asset tracking with depreciation (linear, declining)
- **📈 Reporting** - Financial statements, tax reports, analytics

### Tax & Compliance
- **VAT Management** - 7%, 10%, 14%, 20% rates with exemptions
- **IS (Corporate Tax)** - 2025 Finance Law rates
- **IR (Income Tax)** - Progressive brackets with deductions
- **SIMPL Integration** - Electronic tax filing via EDI/XML
- **Electronic Invoicing** - Digital signatures and archiving

### Technology Stack
- **Frontend**: Next.js 14+, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Supabase (PostgreSQL, Auth, Real-time, Storage)
- **Mobile**: Responsive design (mobile, tablet, desktop)
- **Deployment**: Vercel / Self-hosted

## Project Structure

```
moroccan-erp/
├── apps/
│   └── web/                    # Next.js application
│       ├── app/                # App router pages
│       ├── components/         # React components
│       ├── lib/                # Utilities and hooks
│       └── public/             # Static assets
├── packages/
│   ├── shared/                 # Shared utilities
│   ├── ui/                     # UI component library
│   └── config/                 # Configuration
├── supabase/
│   └── migrations/             # Database migrations
├── docs/
│   ├── DATABASE_SCHEMA.md      # Database documentation
│   └── ROADMAP.md              # Development roadmap
└── README.md
```

## Quick Start

```bash
# Clone the repository
cd moroccan-erp

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local

# Run development server
pnpm dev
```

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## Documentation

- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [Development Roadmap](./docs/ROADMAP.md)

## License

MIT

---

Built with ❤️ for Moroccan businesses
