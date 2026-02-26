import {
  LayoutDashboard,
  Calculator,
  Package,
  ShoppingCart,
  FileText,
  Receipt,
  Users,
  BarChart3,
  Settings,
  LucideIcon,
} from 'lucide-react'

export interface NavItem {
  id: string
  name: string
  nameAr?: string
  href: string
  icon: LucideIcon
  color: string
  description?: string
  children: NavChild[]
}

export interface NavChild {
  name: string
  href: string
  badge?: string
}

// Modular navigation configuration - add/remove modules here
export const navigationConfig: NavItem[] = [
  {
    id: 'dashboard',
    name: 'Tableau de bord',
    href: '/dashboard',
    icon: LayoutDashboard,
    color: 'primary',
    children: [],
  },
  {
    id: 'accounting',
    name: 'Comptabilité',
    nameAr: 'المحاسبة',
    href: '/accounting',
    icon: Calculator,
    color: 'accounting',
    description: 'CGNC',
    children: [
      { name: 'Vue d\'ensemble', href: '/accounting' },
      { name: 'Plan comptable', href: '/accounting/chart-of-accounts' },
      { name: 'Journaux', href: '/accounting/journals' },
      { name: 'Écritures', href: '/accounting/entries' },
      { name: 'Exercices', href: '/accounting/fiscal-years' },
      { name: 'Tiers', href: '/accounting/third-parties' },
    ],
  },
  {
    id: 'sales',
    name: 'Ventes',
    nameAr: 'المبيعات',
    href: '/sales',
    icon: ShoppingCart,
    color: 'sales',
    description: 'Commandes clients',
    children: [
      { name: 'Vue d\'ensemble', href: '/sales' },
      { name: 'Devis', href: '/sales/quotations' },
      { name: 'Commandes', href: '/sales/orders' },
      { name: 'Livraisons', href: '/sales/deliveries' },
      { name: 'Retours', href: '/sales/returns' },
    ],
  },
  {
    id: 'purchases',
    name: 'Achats',
    nameAr: 'المشتريات',
    href: '/purchases',
    icon: FileText,
    color: 'purchases',
    description: 'Fournisseurs',
    children: [
      { name: 'Vue d\'ensemble', href: '/purchases' },
      { name: 'Demandes', href: '/purchases/requests' },
      { name: 'Commandes', href: '/purchases/orders' },
      { name: 'Réceptions', href: '/purchases/receipts' },
      { name: 'Fournisseurs', href: '/purchases/suppliers' },
    ],
  },
  {
    id: 'inventory',
    name: 'Stock',
    nameAr: 'المخزون',
    href: '/inventory',
    icon: Package,
    color: 'inventory',
    description: 'Inventaire',
    children: [
      { name: 'Vue d\'ensemble', href: '/inventory' },
      { name: 'Produits', href: '/inventory/products' },
      { name: 'Catégories', href: '/inventory/categories' },
      { name: 'Entrepôts', href: '/inventory/warehouses' },
      { name: 'Mouvements', href: '/inventory/movements' },
      { name: 'Inventaire', href: '/inventory/stock' },
      { name: 'Inventaire physique', href: '/inventory/physical' },
    ],
  },
  {
    id: 'invoicing',
    name: 'Facturation',
    nameAr: 'الفواتير',
    href: '/invoicing',
    icon: Receipt,
    color: 'invoicing',
    description: 'Factures & Paiements',
    children: [
      { name: 'Vue d\'ensemble', href: '/invoicing' },
      { name: 'Factures', href: '/invoicing/invoices' },
      { name: 'Avoirs', href: '/invoicing/credit-notes' },
      { name: 'Paiements', href: '/invoicing/payments' },
      { name: 'Relances', href: '/invoicing/reminders' },
    ],
  },
  {
    id: 'hr',
    name: 'RH',
    nameAr: 'الموارد البشرية',
    href: '/hr',
    icon: Users,
    color: 'hr',
    description: 'Paie & Personnel',
    children: [
      { name: 'Vue d\'ensemble', href: '/hr' },
      { name: 'Employés', href: '/hr/employees' },
      { name: 'Contrats', href: '/hr/contracts' },
      { name: 'Présences', href: '/hr/attendance' },
      { name: 'Congés', href: '/hr/leaves' },
      { name: 'Paie', href: '/hr/payroll' },
      { name: 'Bulletins', href: '/hr/payslips' },
      { name: 'CNSS/AMO', href: '/hr/social' },
    ],
  },
  {
    id: 'reports',
    name: 'Rapports',
    nameAr: 'التقارير',
    href: '/reports',
    icon: BarChart3,
    color: 'reports',
    description: 'États financiers',
    children: [
      { name: 'Vue d\'ensemble', href: '/reports' },
      { name: 'Bilan', href: '/reports/balance-sheet' },
      { name: 'Compte de résultat', href: '/reports/profit-loss' },
      { name: 'Trésorerie', href: '/reports/cash-flow' },
      { name: 'TVA', href: '/reports/vat' },
      { name: 'Personnalisés', href: '/reports/custom' },
    ],
  },
]

// Helper to get module by id
export function getModuleById(id: string): NavItem | undefined {
  return navigationConfig.find(item => item.id === id)
}

// Helper to get module color classes
export function getModuleColor(color: string): { bg: string; text: string; border: string; light: string } {
  const colors: Record<string, { bg: string; text: string; border: string; light: string }> = {
    primary: {
      bg: 'bg-primary-500',
      text: 'text-primary-600',
      border: 'border-primary-500',
      light: 'bg-primary-50',
    },
    accounting: {
      bg: 'bg-accounting-DEFAULT',
      text: 'text-accounting-DEFAULT',
      border: 'border-accounting-DEFAULT',
      light: 'bg-accounting-light',
    },
    sales: {
      bg: 'bg-sales-DEFAULT',
      text: 'text-sales-DEFAULT',
      border: 'border-sales-DEFAULT',
      light: 'bg-sales-light',
    },
    purchases: {
      bg: 'bg-purchases-DEFAULT',
      text: 'text-purchases-DEFAULT',
      border: 'border-purchases-DEFAULT',
      light: 'bg-purchases-light',
    },
    inventory: {
      bg: 'bg-inventory-DEFAULT',
      text: 'text-inventory-DEFAULT',
      border: 'border-inventory-DEFAULT',
      light: 'bg-inventory-light',
    },
    invoicing: {
      bg: 'bg-primary-500',
      text: 'text-primary-600',
      border: 'border-primary-500',
      light: 'bg-primary-50',
    },
    hr: {
      bg: 'bg-hr-DEFAULT',
      text: 'text-hr-DEFAULT',
      border: 'border-hr-DEFAULT',
      light: 'bg-hr-light',
    },
    reports: {
      bg: 'bg-reports-DEFAULT',
      text: 'text-reports-DEFAULT',
      border: 'border-reports-DEFAULT',
      light: 'bg-reports-light',
    },
  }
  return colors[color] || colors.primary
}

// Settings is always at the end
export const settingsNav: NavItem = {
  id: 'settings',
  name: 'Paramètres',
  href: '/settings',
  icon: Settings,
  color: 'gray',
  children: [
    { name: 'Entreprise', href: '/settings/company' },
    { name: 'Utilisateurs', href: '/settings/users' },
    { name: 'Rôles', href: '/settings/roles' },
    { name: 'Numérotation', href: '/settings/numbering' },
    { name: 'Intégrations', href: '/settings/integrations' },
  ],
}
