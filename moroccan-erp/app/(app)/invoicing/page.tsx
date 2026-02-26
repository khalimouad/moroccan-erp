import { Card } from '@/components/dashboard'
import { Receipt, DollarSign, FileText, Clock, TrendingUp, TrendingDown, Plus, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function InvoicingOverview() {
  const stats = [
    { label: 'Factures du mois', value: '156', change: '+12', trend: 'up', icon: Receipt },
    { label: 'Montant facturé', value: '890,000 MAD', change: '+8.5%', trend: 'up', icon: DollarSign },
    { label: 'En attente', value: '64,500 MAD', change: '-5.2%', trend: 'down', icon: Clock },
    { label: 'En retard', value: '23,100 MAD', change: '+2 factures', trend: 'up', icon: AlertCircle },
  ]

  const recentInvoices = [
    { id: 'FAC-2024-0156', customer: 'Alpha Trading SARL', date: '18/02/2024', dueDate: '18/03/2024', amount: 12500, status: 'paid' },
    { id: 'FAC-2024-0155', customer: 'Beta Services', date: '17/02/2024', dueDate: '17/03/2024', amount: 8750, status: 'pending' },
    { id: 'FAC-2024-0154', customer: 'Gamma Corp', date: '10/02/2024', dueDate: '10/03/2024', amount: 15200, status: 'overdue' },
    { id: 'FAC-2024-0153', customer: 'Delta Industries', date: '16/02/2024', dueDate: '16/03/2024', amount: 6400, status: 'paid' },
    { id: 'FAC-2024-0152', customer: 'Epsilon Tech', date: '15/02/2024', dueDate: '15/03/2024', amount: 22100, status: 'pending' },
  ]

  const overdueInvoices = [
    { id: 'FAC-2024-0154', customer: 'Gamma Corp', amount: 15200, dueDate: '10/03/2024', daysOverdue: 8 },
    { id: 'FAC-2024-0148', customer: 'Zeta Solutions', amount: 8900, dueDate: '05/03/2024', daysOverdue: 13 },
  ]

  const paymentSummary = [
    { label: 'Paiements reçus ce mois', value: '425,000 MAD' },
    { label: 'Encaissé aujourd\'hui', value: '18,500 MAD' },
    { label: 'À encaisser', value: '64,500 MAD' },
  ]

  const statusColors: Record<string, string> = {
    paid: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    overdue: 'bg-red-100 text-red-800',
    draft: 'bg-gray-100 text-gray-800',
  }

  const statusLabels: Record<string, string> = {
    paid: 'Payée',
    pending: 'En attente',
    overdue: 'En retard',
    draft: 'Brouillon',
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Facturation</h1>
          <p className="text-gray-600 mt-1">Gestion des factures, avoirs et paiements</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/invoicing/invoices?status=draft"
            className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Brouillons
          </Link>
          <Link
            href="/invoicing/invoices/new"
            className="inline-flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nouvelle facture
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary-600" />
                </div>
                <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-4 h-4 inline" /> : <TrendingDown className="w-4 h-4 inline" />}
                  {' '}{stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-3">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </Card>
          )
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Invoices */}
        <Card className="lg:col-span-2 !p-0 overflow-hidden">
          <div className="flex justify-between items-center p-6 pb-4">
            <h3 className="text-lg font-semibold text-gray-900">Factures récentes</h3>
            <Link href="/invoicing/invoices" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              Voir tout →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">N° Facture</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Montant</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentInvoices.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <Link href={`/invoicing/invoices/${invoice.id}`} className="font-mono font-medium text-primary-600 hover:text-primary-700">
                        {invoice.id}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{invoice.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{invoice.date}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                      {invoice.amount.toLocaleString('fr-MA')} MAD
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[invoice.status]}`}>
                        {statusLabels[invoice.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Side Panels */}
        <div className="space-y-6">
          {/* Payment Summary */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Encaissements</h3>
            <div className="space-y-3">
              {paymentSummary.map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <span className="text-sm font-medium text-gray-900">{item.value}</span>
                </div>
              ))}
            </div>
            <Link
              href="/invoicing/payments"
              className="block mt-4 text-center text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Voir les paiements →
            </Link>
          </Card>

          {/* Overdue Invoices */}
          {overdueInvoices.length > 0 && (
            <Card className="border-red-200 bg-red-50">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <h3 className="text-lg font-semibold text-red-900">Factures en retard</h3>
              </div>
              <div className="space-y-3">
                {overdueInvoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{invoice.customer}</p>
                      <p className="text-xs text-gray-500">{invoice.id} • {invoice.daysOverdue} jours de retard</p>
                    </div>
                    <p className="font-medium text-red-600">{invoice.amount.toLocaleString('fr-MA')} MAD</p>
                  </div>
                ))}
              </div>
              <Link
                href="/invoicing/reminders"
                className="block mt-4 text-center text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Envoyer des relances →
              </Link>
            </Card>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link href="/invoicing/invoices" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-primary-50 transition-colors group">
            <Receipt className="w-5 h-5 text-gray-500 group-hover:text-primary-600" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Factures</span>
          </Link>
          <Link href="/invoicing/credit-notes" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-primary-50 transition-colors group">
            <FileText className="w-5 h-5 text-gray-500 group-hover:text-primary-600" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Avoirs</span>
          </Link>
          <Link href="/invoicing/payments" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-primary-50 transition-colors group">
            <DollarSign className="w-5 h-5 text-gray-500 group-hover:text-primary-600" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Paiements</span>
          </Link>
          <Link href="/invoicing/reminders" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-primary-50 transition-colors group">
            <Clock className="w-5 h-5 text-gray-500 group-hover:text-primary-600" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Relances</span>
          </Link>
        </div>
      </Card>
    </div>
  )
}
