import { Card, MetricCard, QuickAction } from '@/components/dashboard'
import {
  DollarSign,
  Package,
  Users,
  FileText,
  TrendingUp,
  TrendingDown,
  Calculator,
  ShoppingCart,
  Receipt,
} from 'lucide-react'

export default function DashboardPage() {
  // Mock data - will be replaced with real data from Supabase
  const metrics = [
    {
      title: 'Revenus du mois',
      value: '245,000 MAD',
      change: '+12.5%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'sales',
    },
    {
      title: 'Commandes en cours',
      value: '48',
      change: '+8',
      trend: 'up' as const,
      icon: ShoppingCart,
      color: 'inventory',
    },
    {
      title: 'Factures impayées',
      value: '64,500 MAD',
      change: '-5.2%',
      trend: 'down' as const,
      icon: FileText,
      color: 'tax',
    },
    {
      title: 'Produits en stock',
      value: '1,234',
      change: '-23',
      trend: 'down' as const,
      icon: Package,
      color: 'inventory',
    },
  ]

  const quickActions = [
    { label: 'Nouvelle facture', icon: Receipt, href: '/invoicing/invoices/new', color: 'primary' },
    { label: 'Commande client', icon: ShoppingCart, href: '/sales/orders/new', color: 'sales' },
    { label: 'Écriture comptable', icon: Calculator, href: '/accounting/entries/new', color: 'accounting' },
    { label: 'Fiche produit', icon: Package, href: '/inventory/products/new', color: 'inventory' },
    { label: 'Nouveau client', icon: Users, href: '/accounting/third-parties/new?customer', color: 'secondary' },
    { label: 'Déclaration TVA', icon: FileText, href: '/tax/vat', color: 'tax' },
  ]

  const recentInvoices = [
    { id: 'FAC-2024-0001', client: 'Alpha Trading SARL', amount: '12,500 MAD', status: 'paid', date: '18/02/2024' },
    { id: 'FAC-2024-0002', client: 'Beta Services', amount: '8,750 MAD', status: 'pending', date: '17/02/2024' },
    { id: 'FAC-2024-0003', client: 'Gamma Corp', amount: '15,200 MAD', status: 'overdue', date: '10/02/2024' },
    { id: 'FAC-2024-0004', client: 'Delta Industries', amount: '6,400 MAD', status: 'paid', date: '16/02/2024' },
    { id: 'FAC-2024-0005', client: 'Epsilon Tech', amount: '22,100 MAD', status: 'pending', date: '15/02/2024' },
  ]

  const modules = [
    { name: 'Comptabilité', icon: Calculator, color: 'accounting', href: '/accounting', description: 'CGNC' },
    { name: 'Ventes', icon: ShoppingCart, color: 'sales', href: '/sales', description: 'Commandes' },
    { name: 'Stock', icon: Package, color: 'inventory', href: '/inventory', description: 'Inventaire' },
    { name: 'Achats', icon: FileText, color: 'purchases', href: '/purchases', description: 'Fournisseurs' },
    { name: 'Taxes', icon: Receipt, color: 'tax', href: '/tax', description: 'TVA, IS, IR' },
    { name: 'Paie', icon: Users, color: 'payroll', href: '/payroll', description: 'CNSS, AMO' },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Tableau de bord</h2>
        <p className="text-gray-600 mt-1">Bienvenue! Voici un aperçu de votre activité.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Quick Actions & Recent Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <QuickAction key={index} {...action} />
            ))}
          </div>
        </Card>

        {/* Recent Invoices */}
        <Card className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Factures récentes</h3>
            <a href="/invoicing" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              Voir tout →
            </a>
          </div>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">N° Facture</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Montant</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Statut</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentInvoices.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{invoice.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{invoice.client}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{invoice.amount}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        invoice.status === 'paid' ? 'bg-green-100 text-green-800' :
                        invoice.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {invoice.status === 'paid' ? 'Payée' :
                         invoice.status === 'pending' ? 'En attente' :
                         'En retard'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{invoice.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Modules Overview */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Modules</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {modules.map((module) => {
            const Icon = module.icon
            const colorMap: Record<string, { bg: string; text: string; hover: string; border: string }> = {
              accounting: { bg: 'bg-accounting-light', text: 'text-accounting-DEFAULT', hover: 'hover:bg-accounting-DEFAULT hover:text-white', border: 'hover:border-accounting-DEFAULT' },
              sales: { bg: 'bg-sales-light', text: 'text-sales-DEFAULT', hover: 'hover:bg-sales-DEFAULT hover:text-white', border: 'hover:border-sales-DEFAULT' },
              inventory: { bg: 'bg-inventory-light', text: 'text-inventory-DEFAULT', hover: 'hover:bg-inventory-DEFAULT hover:text-white', border: 'hover:border-inventory-DEFAULT' },
              purchases: { bg: 'bg-purchases-light', text: 'text-purchases-DEFAULT', hover: 'hover:bg-purchases-DEFAULT hover:text-white', border: 'hover:border-purchases-DEFAULT' },
              tax: { bg: 'bg-tax-light', text: 'text-tax-DEFAULT', hover: 'hover:bg-tax-DEFAULT hover:text-white', border: 'hover:border-tax-DEFAULT' },
              payroll: { bg: 'bg-payroll-light', text: 'text-payroll-DEFAULT', hover: 'hover:bg-payroll-DEFAULT hover:text-white', border: 'hover:border-payroll-DEFAULT' },
            }
            const colors = colorMap[module.color] || colorMap.accounting

            return (
              <a
                key={module.href}
                href={module.href}
                className={`bg-white rounded-xl border border-gray-200 p-4 text-center transition-all ${colors.border} ${colors.hover} group cursor-pointer`}
              >
                <div className={`w-12 h-12 ${colors.bg} rounded-lg mx-auto mb-3 flex items-center justify-center transition-colors`}>
                  <Icon className={`w-6 h-6 ${colors.text} group-hover:text-white transition-colors`} />
                </div>
                <h4 className="font-medium text-gray-900 group-hover:text-white transition-colors">{module.name}</h4>
                <p className="text-xs text-gray-500 mt-1 group-hover:text-white/80 transition-colors">{module.description}</p>
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}
