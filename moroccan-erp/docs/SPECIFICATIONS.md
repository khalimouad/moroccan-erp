# Moroccan ERP - Functional Specifications

## Overview
This document defines the functional requirements for the Moroccan ERP system, tailored to Moroccan business practices and legal requirements.

---

## 1. Accounting (Comptabilité)

### CGNC Compliance
- Full compliance with **Code Général de Normalisation Comptable (CGNC)**
- Chart of Accounts pre-loaded with Classes 1-8

### Chart of Accounts (Plan Comptable Marocain)
| Class | Name | Description |
|-------|------|-------------|
| 1 | Capital | Comptes de capital, réserves, résultats |
| 2 | Immobilisations | Actifs immobilisés |
| 3 | Stocks | Comptes de stocks |
| 4 | Tiers | Clients, fournisseurs, personnel, État |
| 5 | Trésorerie | Comptes financiers |
| 6 | Charges | Comptes de charges |
| 7 | Produits | Comptes de produits |
| 8 | Résultats | Comptes de résultats |

### Journal Types
- **ACH** - Achats (Purchases)
- **VTE** - Ventes (Sales)
- **TRE** - Trésorerie (Cash/Bank)
- **OD** - Opérations Diverses (General)
- **ANO** - A Nouveaux (Opening)

### VAT Management (TVA)
| Rate | Description | Use Case |
|------|-------------|----------|
| 20% | Standard rate | Most goods/services |
| 14% | Reduced rate | Hotels, restaurants |
| 10% | Reduced rate | Food, water |
| 7% | Super reduced | Basic necessities |

- Support for **TVA sur encaissement** (cash basis - standard)
- Support for **TVA sur débit** (accrual basis)

### Bank Integration
- Import statements from Moroccan banks:
  - **BMCE** - CSV/MT940
  - **Attijariwafa** - CSV/MT940
  - **BMCI** - CSV/MT940
  - **Banque Populaire** - CSV/MT940
- Automatic bank reconciliation

### Key Reports
- **Grand Livre** (General Ledger)
- **Balance** (Trial Balance)
- **Bilan** (Balance Sheet)
- **CPC** (Compte de Produits et Charges)
- **Liasse Fiscale** generation for tax authorities

---

## 2. Sales & Invoicing (Ventes & Facturation)

### Document Workflow (Chaîne Documentaire)
```
Devis → Bon de Commande (BC) → Bon de Livraison (BL) → Facture
```

### Documents

#### Quotes (Devis)
- Validity date (date de validité)
- Line items with quantities and prices
- Discount fields (remise)
- Terms and conditions
- Convertible to Sales Order

#### Sales Orders (Bon de Commande - BC)
- Customer approval workflow
- Reserved stock
- Delivery date
- Convertible to Delivery Note

#### Delivery Notes (Bon de Livraison - BL)
- **Critical for Moroccan logistics**
- **Triggers inventory decrease**
- Signature field
- Convertible to Invoice

#### Invoices (Factures)
**Mandatory fields (Moroccan law):**
- ICE (Identifiant Commun de l'Entreprise) - 15 chars
- RC (Registre de Commerce)
- IF (Identifiant Fiscal)
- Patente (Patent number)
- Invoice number (sequential)
- Date
- Client details
- Line items with VAT
- Payment terms

**Payment Methods:**
- Chèque (Check)
- LCN (Lettre de Change Normalisée)
- Virement (Bank Transfer)
- Espèces (Cash)

**Sub-documents:**
- Credit Notes (Avoirs)
- Payment tracking
- Aging report

---

## 3. Purchases (Achats)

### Document Workflow
```
Demande de Prix → BC Fournisseur → Bon de Réception → Facture Fournisseur
```

### Documents

#### Purchase Requisition (Demande d'Achat)
- Internal request
- Approval workflow
- Department tracking

#### Purchase Orders (BC Fournisseur)
- Official order to supplier
- Terms and delivery date
- Approval status

#### Reception Notes (Bon de Réception)
- **Validates physical goods vs. ordered**
- **Triggers inventory increase**
- Dispute handling for discrepancies
- Quality check

#### Supplier Invoices
- **Three-way match**: PO ↔ BL ↔ Invoice
- Prevents overpayment
- VAT tracking for deductions

---

## 4. Inventory (Stocks)

### Multi-Warehouse
- Track stock across depots
- Examples: Casablanca, Tangier, Rabat
- Location-based tracking (shelf, bin)

### Stock Movements
| Type | French | Trigger |
|------|--------|---------|
| Entry | Entrée | Purchase Reception |
| Exit | Sortie | Sales Delivery |
| Transfer | Transfert | Internal movement |
| Adjustment | Régularisation | Physical count |

### Valuation Methods (Moroccan Standards)
- **CMUP** (Coût Moyen Unitaire Pondéré) - Weighted Average - **RECOMMENDED**
- FIFO (First In, First Out)

### Inventory Features
- Minimum/Maximum stock levels
- Reorder points
- Inventory adjustment for physical counts
- End-of-year inventory reports

---

## 5. Human Resources (RH & Paie)

### Employee Cards
**Required fields:**
- CIN (Carte d'Identité Nationale)
- CNSS number (9 digits)
- CIMR (pension fund)
- Mutuelle / AMO (health insurance)
- Family situation (for IR calculation)
- Number of children
- Hire date

### Payroll (La Paie)

#### IR (Impôt sur le Revenu)
Progressive scale (2024/2025):
| Monthly Income (MAD) | Rate | Deduction |
|---------------------|------|-----------|
| 0 - 3,000 | 0% | - |
| 3,001 - 5,000 | 10% | 300 |
| 5,001 - 10,000 | 20% | 800 |
| 10,001 - 15,000 | 30% | 1,800 |
| 15,001 - 20,000 | 34% | 2,400 |
| 20,001+ | 38% | 3,200 |

**Deductions:**
- Family charges: +200 MAD (spouse working)
- +30 MAD per dependent child (max 6)
- Professional expenses: 20% of gross (max 30,000 MAD/year)

#### CNSS Contributions
| Type | Employer | Employee | Base |
|------|----------|----------|------|
| Plafonnée | 6.40% | 4.48% | Up to 6,000 MAD |
| Non-plafonnée | 8.98% | 2.26% | Full salary |
| **Total** | **15.38%** | **6.74%** | |

#### AMO (Assurance Maladie Obligatoire)
| Type | Rate |
|------|------|
| Employer | 1.60% |
| Employee | 0.50% |
| **Total** | **2.10%** |

#### Seniority Bonus (Prime d'Ancienneté)
| Years | Bonus |
|-------|-------|
| 2-5 years | 5% |
| 5-12 years | 10% |
| 12-20 years | 15% |
| 20-25 years | 20% |
| 25+ years | 25% |

### CNSS Declarations
- **État 9421** (monthly declaration)
- Detailed contribution report
- Employee roster

### Payslips (Bulletins de Paie)
- All earnings and deductions itemized
- Legal format compliant
- Printable/PDF

### Leave Management
- **Congé**: 1.5 days/month (standard)
- Leave balance tracking
- Approval workflow

---

## 6. Automation Workflow (Chaîne Documentaire)

### Sales Chain
```
1. Devis (Quote)
   ↓ Convert
2. Bon de Commande (Sales Order)
   ↓ Confirm
3. Bon de Livraison (Delivery Note)
   → [Stock Decrease]
   ↓ Deliver
4. Facture (Invoice)
   → [Journal Entry Created]
```

### Purchase Chain
```
1. Demande de Prix (Price Request)
   ↓ Approve
2. BC Fournisseur (Purchase Order)
   ↓ Order
3. Bon de Réception (Reception Note)
   → [Stock Increase]
   ↓ Receive
4. Facture Fournisseur (Supplier Invoice)
   → [Journal Entry Created]
```

### Accounting Trigger
- Validating a **Facture** automatically creates the **Journal Entry**
- Automatic VAT accounting
- Third-party reconciliation

---

## 7. Module Settings & History

### General Settings
- Company ICE (15 characters)
- RC, IF, Patente
- Logo (for documents)
- Address
- Currency (MAD - default)

### User Permissions
| Role | Access |
|------|--------|
| Admin | Full access |
| Commercial | Sales, Invoicing, Stock |
| Accountant | Accounting, Reports |
| HR | HR & Payroll |
| Warehouse | Stock only |

### Audit Trail (History)
Every action logged:
```
[Date/Time] User X performed ACTION on DOCUMENT
Example: "10:45 AM - Admin modified Unit Price on Invoice FAC-2024-0012"
```

**Tracked fields:**
- Created/Modified by
- Timestamp
- Previous value
- New value
- IP address

---

## 8. Technical Requirements

### Electronic Invoicing (2025+)
- QR Code generation
- Digital signature
- XML export for SIMPL integration
- Archive compliance (10 years)

### Reports
- All reports exportable to PDF/Excel
- Arabic/English language support
- Multi-company support

### Data Backup
- Daily automatic backups
- Point-in-time recovery
- Export functionality

---

*Last updated: February 2026*
