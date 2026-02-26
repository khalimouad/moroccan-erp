import { Card } from '@/components/dashboard'
import { ChevronRight, Search, Filter, TrendingUp, TrendingDown, DollarSign, BarChart2 } from 'lucide-react'
import Link from 'next/link'

const cashFlowItems = [
  { date: '22/02/2025', description: 'Encaissement FAC-2025-0118 - Alpha Trading', type: 'encaissement', amount: 51000, balance: 1248500 },
  { date: '21/02/2025', description: 'Virement fournisseur SOPRIAM - PO-2025-0065', type: 'decaissement', amount: 85200, balance: 1197500 },
  { date: '20/02/2025', description: 'Encaissement FAC-2025-0108 - Atlas Commerce', type: 'encaissement', amount: 114000, balance: 1282700 },
  { date: '19/02/2025', description: 'Salaires Fevrier 2025 - 42 employes', type: 'decaissement', amount: 281804, balance: 1168700 },
  { date: '18/02/2025', description: 'Encaissement FAC-2025-0112 - Maroc Distribution', type: 'encaissement', amount: 22440, balance: 1450504 },
  { date: '15/02/2025', description: 'Charges sociales CNSS/AMO Janvier 2025', type: 'decaissement', amount: 74615, balance: 1428064 },
  { date: '14/02/2025', description: 'Encaissement FAC-2025-0089 - Menara Trading', type: 'encaissement', amount: 37800, balance: 1502679 },
  { date: '12/02/2025', description: 'Reglement CMR Industries - PO-2025-0063', type: 'decaissement', amount: 61800, balance: 1464879 },
]

export default function CashFlowPage() {
  const totalEncaissements = cashFlowItems.filter(i => i.type === 'encaissement').reduce((s, i) => s + i.amount, 0)
  const totalDecaissements = cashFlowItems.filter(i => i.type === 'decaissement').reduce((s, i) => s + i.amount, 0)
  const netBalance = totalEncaissements - totalDecaissements

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/reports" className="hover:text-gray-700">Rapports</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Flux de tresorerie</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Flux de tresorerie</h1>
          <p className="text-gray-600 mt-1">Tableau de flux - Fevrier 2025</p>
        </div>
        <div className="flex gap-2">
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none">
            <option>Fevrier 2025</option>
            <option>Janvier 2025</option>
            <option>Decembre 2024</option>
          </select>
          <button className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50">
            Exporter PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Encaissements</p>
            <p className="text-2xl font-bold text-green-600">{totalEncaissements.toLocaleString('fr-MA')}</p>
            <p className="text-xs text-gray-400">MAD</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <TrendingDown className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Decaissements</p>
            <p className="text-2xl font-bold text-red-600">{totalDecaissements.toLocaleString('fr-MA')}</p>
            <p className="text-xs text-gray-400">MAD</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className={`p-3 rounded-xl ${netBalance >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
            <BarChart2 className={`w-6 h-6 ${netBalance >= 0 ? 'text-green-600' : 'text-red-600'}`} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Solde net</p>
            <p className={`text-2xl font-bold ${netBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {netBalance >= 0 ? '+' : ''}{netBalance.toLocaleString('fr-MA')}
            </p>
            <p className="text-xs text-gray-400">MAD</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-reports-light rounded-xl">
            <DollarSign className="w-6 h-6 text-reports-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Tresorerie fin periode</p>
            <p className="text-2xl font-bold text-gray-900">1 248 500</p>
            <p className="text-xs text-gray-400">MAD</p>
          </div>
        </Card>
      </div>

      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une operation..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-reports-DEFAULT"
            />
          </div>
          <div className="flex gap-2">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none">
              <option value="">Tous types</option>
              <option value="encaissement">Encaissements</option>
              <option value="decaissement">Decaissements</option>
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
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Type</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Montant</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Solde cumule</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {cashFlowItems.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-600">{item.date}</td>
                  <td className="px-6 py-4 text-gray-900">{item.description}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                      item.type === 'encaissement' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {item.type === 'encaissement' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {item.type === 'encaissement' ? 'Encaissement' : 'Decaissement'}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right font-medium ${item.type === 'encaissement' ? 'text-green-600' : 'text-red-600'}`}>
                    {item.type === 'encaissement' ? '+' : '-'}{item.amount.toLocaleString('fr-MA')} MAD
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-gray-900">{item.balance.toLocaleString('fr-MA')} MAD</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
