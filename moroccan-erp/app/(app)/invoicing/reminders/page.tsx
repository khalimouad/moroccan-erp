import { Card } from '@/components/dashboard'
import { ChevronRight, Search, Filter, Bell, AlertTriangle, Clock, TrendingDown } from 'lucide-react'
import Link from 'next/link'

const reminders = [
  { client: 'Alpha Trading SARL', invoice: 'FAC-2025-0045', amountDue: 48500, dueDate: '15/01/2025', daysLate: 38, level: 3, email: 'comptabilite@alphatrading.ma' },
  { client: 'CMR Industries', invoice: 'FAC-2025-0038', amountDue: 22400, dueDate: '20/01/2025', daysLate: 33, level: 2, email: 'finance@cmrindustries.ma' },
  { client: 'Fes Export SARL', invoice: 'FAC-2024-0312', amountDue: 61800, dueDate: '31/12/2024', daysLate: 55, level: 3, email: 'contact@fesexport.ma' },
  { client: 'Atlas Commerce', invoice: 'FAC-2025-0052', amountDue: 14200, dueDate: '25/01/2025', daysLate: 28, level: 2, email: 'recouvrement@atlascommerce.ma' },
  { client: 'Maroc Distribution', invoice: 'FAC-2025-0061', amountDue: 9800, dueDate: '01/02/2025', daysLate: 21, level: 1, email: 'info@marocdistrib.ma' },
  { client: 'Casablanca Supplies', invoice: 'FAC-2025-0074', amountDue: 31500, dueDate: '10/02/2025', daysLate: 12, level: 1, email: 'compta@casasupplies.ma' },
]

const levelConfig: Record<number, { label: string; color: string }> = {
  1: { label: 'Relance 1', color: 'bg-yellow-100 text-yellow-800' },
  2: { label: 'Relance 2', color: 'bg-orange-100 text-orange-800' },
  3: { label: 'Relance 3', color: 'bg-red-100 text-red-800' },
}

export default function RemindersPage() {
  const totalDue = reminders.reduce((sum, r) => sum + r.amountDue, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/invoicing" className="hover:text-gray-700">Facturation</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Relances</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Relances clients</h1>
          <p className="text-gray-600 mt-1">Suivi des factures impayees et relances automatiques</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors">
          <Bell className="w-4 h-4" />
          Envoyer relances
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <TrendingDown className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total impaye</p>
            <p className="text-2xl font-bold text-red-600">{totalDue.toLocaleString('fr-MA')}</p>
            <p className="text-xs text-gray-400">MAD</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-50 rounded-xl">
            <Bell className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Relances niveau 1</p>
            <p className="text-2xl font-bold text-gray-900">8</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-orange-50 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Relances niveau 2</p>
            <p className="text-2xl font-bold text-gray-900">4</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <Clock className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Relances niveau 3</p>
            <p className="text-2xl font-bold text-gray-900">2</p>
          </div>
        </Card>
      </div>

      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par client ou facture..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex gap-2">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Tous niveaux</option>
              <option value="1">Relance 1</option>
              <option value="2">Relance 2</option>
              <option value="3">Relance 3</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Facture</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Montant du</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Echeance</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Jours retard</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Niveau relance</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {reminders.map((r) => (
                <tr key={r.invoice} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{r.client}</td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-blue-600">{r.invoice}</span>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-red-600">{r.amountDue.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-gray-600">{r.dueDate}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`font-bold ${r.daysLate > 30 ? 'text-red-600' : r.daysLate > 14 ? 'text-orange-600' : 'text-yellow-600'}`}>
                      {r.daysLate} j
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${levelConfig[r.level].color}`}>
                      {levelConfig[r.level].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-primary-600 hover:underline text-sm font-medium">
                      Envoyer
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
