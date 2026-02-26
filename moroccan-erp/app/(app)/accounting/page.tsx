import { Card } from '@/components/dashboard'
import { Calculator, BookOpen, Users, FileSpreadsheet, Calendar, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function AccountingOverview() {
  const stats = [
    { label: 'Écritures ce mois', value: '156', change: '+12%', icon: FileSpreadsheet },
    { label: 'Comptes actifs', value: '89', change: '+2', icon: BookOpen },
    { label: 'Tiers', value: '234', change: '+8', icon: Users },
    { label: 'Journaux', value: '6', change: '0', icon: Calculator },
  ]

  const quickLinks = [
    { label: 'Nouvelle écriture', href: '/accounting/entries/new', icon: FileSpreadsheet, color: 'accounting' },
    { label: 'Plan comptable', href: '/accounting/chart-of-accounts', icon: BookOpen, color: 'primary' },
    { label: 'Journaux', href: '/accounting/journals', icon: Calculator, color: 'primary' },
    { label: 'Tiers', href: '/accounting/third-parties', icon: Users, color: 'primary' },
  ]

  const recentEntries = [
    { number: 'EC-2024-0892', date: '18/02/2024', journal: 'ACH', description: 'Achat fournitures bureau', debit: '2,500.00', credit: '' },
    { number: 'EC-2024-0891', date: '18/02/2024', journal: 'VTE', description: 'Vente produits - Client ABC', debit: '', credit: '15,000.00' },
    { number: 'EC-2024-0890', date: '17/02/2024', journal: 'TRE', description: 'Paiement loyer février', debit: '8,000.00', credit: '' },
    { number: 'EC-2024-0889', date: '17/02/2024', journal: 'OD', description: 'Amortissement matériel', debit: '1,250.00', credit: '' },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Comptabilité</h1>
          <p className="text-gray-600 mt-1">Gestion comptable conforme au CGNC</p>
        </div>
        <Link
          href="/accounting/entries/new"
          className="inline-flex items-center gap-2 bg-accounting-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-accounting-dark transition-colors"
        >
          <FileSpreadsheet className="w-4 h-4" />
          Nouvelle écriture
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-accounting-light rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-accounting-DEFAULT" />
                </div>
                <span className="text-sm text-green-600 font-medium">{stat.change}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-3">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </Card>
          )
        })}
      </div>

      {/* Quick Links & Recent Entries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Links */}
        <Card className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Accès rapide</h3>
          <div className="space-y-2">
            {quickLinks.map((link, index) => {
              const Icon = link.icon
              return (
                <Link
                  key={index}
                  href={link.href}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-accounting-light transition-colors group"
                >
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm group-hover:bg-accounting-DEFAULT transition-colors">
                    <Icon className="w-4 h-4 text-accounting-DEFAULT group-hover:text-white transition-colors" />
                  </div>
                  <span className="font-medium text-gray-700 group-hover:text-gray-900">{link.label}</span>
                </Link>
              )
            })}
          </div>
        </Card>

        {/* Recent Entries */}
        <Card className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Dernières écritures</h3>
            <Link href="/accounting/entries" className="text-sm text-accounting-DEFAULT hover:text-accounting-dark font-medium">
              Voir tout →
            </Link>
          </div>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">N° Écriture</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Journal</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Débit</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Crédit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentEntries.map((entry) => (
                  <tr key={entry.number} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-accounting-DEFAULT">{entry.number}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{entry.date}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-accounting-light text-accounting-DEFAULT">
                        {entry.journal}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{entry.description}</td>
                    <td className="px-4 py-3 text-sm text-right font-medium text-red-600">{entry.debit}</td>
                    <td className="px-4 py-3 text-sm text-right font-medium text-green-600">{entry.credit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* CGNC Classes Summary */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Classes CGNC</h3>
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
          {[
            { class: '1', name: 'Capital', accounts: 12 },
            { class: '2', name: 'Immobilisations', accounts: 24 },
            { class: '3', name: 'Stocks', accounts: 18 },
            { class: '4', name: 'Tiers', accounts: 45 },
            { class: '5', name: 'Trésorerie', accounts: 8 },
            { class: '6', name: 'Charges', accounts: 56 },
            { class: '7', name: 'Produits', accounts: 42 },
            { class: '8', name: 'Résultats', accounts: 15 },
            { class: '9', name: 'Analytique', accounts: 28 },
          ].map((cls) => (
            <Link
              key={cls.class}
              href={`/accounting/chart-of-accounts?class=${cls.class}`}
              className="text-center p-3 rounded-lg bg-gray-50 hover:bg-accounting-light transition-colors group"
            >
              <div className="text-2xl font-bold text-accounting-DEFAULT group-hover:scale-110 transition-transform">
                {cls.class}
              </div>
              <div className="text-xs text-gray-500 mt-1 line-clamp-1">{cls.name}</div>
              <div className="text-xs text-gray-400 mt-0.5">{cls.accounts} comptes</div>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  )
}
