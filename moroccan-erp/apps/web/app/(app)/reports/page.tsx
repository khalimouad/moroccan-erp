import { Card } from '@/components/dashboard'
import { BarChart3, FileText, TrendingUp, TrendingDown, Calendar, Download, PieChart } from 'lucide-react'
import Link from 'next/link'

export default function ReportsOverview() {
  const quickReports = [
    { name: 'Bilan', description: 'Situation patrimoniale', href: '/reports/balance-sheet', icon: FileText, color: 'accounting' },
    { name: 'Compte de résultat', description: 'Charges et produits', href: '/reports/profit-loss', icon: TrendingUp, color: 'sales' },
    { name: 'Trésorerie', description: 'Flux de trésorerie', href: '/reports/cash-flow', icon: BarChart3, color: 'inventory' },
    { name: 'TVA', description: 'Déclarations TVA', href: '/reports/vat', icon: PieChart, color: 'tax' },
  ]

  const monthlySummary = [
    { month: 'Février 2024', revenue: 890000, expenses: 545000, profit: 345000 },
    { month: 'Janvier 2024', revenue: 820000, expenses: 510000, profit: 310000 },
    { month: 'Décembre 2023', revenue: 950000, expenses: 580000, profit: 370000 },
  ]

  const keyMetrics = [
    { label: 'Chiffre d\'affaires', value: '2.67M MAD', change: '+8.5%', trend: 'up' },
    { label: 'Résultat net', value: '655K MAD', change: '+12%', trend: 'up' },
    { label: 'Trésorerie', value: '320K MAD', change: '-5%', trend: 'down' },
    { label: 'Créances clients', value: '180K MAD', change: '-8%', trend: 'up' },
  ]

  const scheduledReports = [
    { name: 'Bilan mensuel', schedule: 'Dernier jour du mois', lastRun: '31/01/2024' },
    { name: 'Déclaration TVA', schedule: '20 de chaque mois', lastRun: '20/01/2024' },
    { name: 'États financiers', schedule: 'Trimestriel', lastRun: '31/12/2023' },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Rapports</h1>
          <p className="text-gray-600 mt-1">États financiers et analyses</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50">
            <Calendar className="w-4 h-4" />
            Période
          </button>
          <Link
            href="/reports/custom"
            className="inline-flex items-center gap-2 bg-reports-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-reports-dark transition-colors"
          >
            <Download className="w-4 h-4" />
            Exporter
          </Link>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {keyMetrics.map((metric, index) => (
          <Card key={index}>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{metric.label}</span>
              <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {metric.trend === 'up' ? <TrendingUp className="w-4 h-4 inline" /> : <TrendingDown className="w-4 h-4 inline" />}
                {' '}{metric.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">{metric.value}</p>
          </Card>
        ))}
      </div>

      {/* Quick Reports & Monthly Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Reports */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Rapports rapides</h3>
          <div className="grid grid-cols-2 gap-4">
            {quickReports.map((report) => {
              const colorMap: Record<string, string> = {
                accounting: 'bg-accounting-light text-accounting-DEFAULT hover:bg-accounting-DEFAULT',
                sales: 'bg-sales-light text-sales-DEFAULT hover:bg-sales-DEFAULT',
                inventory: 'bg-inventory-light text-inventory-DEFAULT hover:bg-inventory-DEFAULT',
                tax: 'bg-tax-light text-tax-DEFAULT hover:bg-tax-DEFAULT',
              }
              const Icon = report.icon

              return (
                <Link
                  key={report.href}
                  href={report.href}
                  className={`p-4 rounded-lg transition-all group ${colorMap[report.color]} hover:text-white`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className="w-6 h-6" />
                    <span className="font-medium">{report.name}</span>
                  </div>
                  <p className="text-sm opacity-70 group-hover:opacity-100">{report.description}</p>
                </Link>
              )
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <Link
              href="/reports/custom"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <FileText className="w-5 h-5 text-gray-500" />
              <span className="font-medium text-gray-700">Créer un rapport personnalisé</span>
            </Link>
          </div>
        </Card>

        {/* Monthly Summary */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Résumé mensuel</h3>
          <div className="space-y-4">
            {monthlySummary.map((month) => (
              <div key={month.month} className="p-3 border border-gray-200 rounded-lg">
                <p className="text-sm font-medium text-gray-900 mb-2">{month.month}</p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">CA</span>
                    <span className="font-medium text-gray-900">{(month.revenue / 1000).toFixed(0)}K MAD</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Charges</span>
                    <span className="font-medium text-red-600">{(month.expenses / 1000).toFixed(0)}K MAD</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-gray-100">
                    <span className="text-gray-700 font-medium">Résultat</span>
                    <span className="font-bold text-green-600">{(month.profit / 1000).toFixed(0)}K MAD</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Scheduled Reports */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Rapports planifiés</h3>
          <button className="text-sm text-reports-DEFAULT hover:text-reports-dark font-medium">
            + Ajouter
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Rapport</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Planification</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Dernière exécution</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {scheduledReports.map((report) => (
                <tr key={report.name} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{report.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{report.schedule}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{report.lastRun}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-sm text-reports-DEFAULT hover:text-reports-dark font-medium">
                      Exécuter
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
