import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, ArrowUpCircle, ArrowDownCircle, ArrowRightCircle, TrendingUp } from 'lucide-react'
import Link from 'next/link'

const movements = [
  { id: 'MVT-2025-0312', date: '22/02/2025', product: 'Acier inoxydable 304 - 1mm', type: 'entry', quantity: 500, unit: 'KG', warehouse: 'ENT-001' },
  { id: 'MVT-2025-0311', date: '22/02/2025', product: 'Carton ondulé 50x30x20', type: 'exit', quantity: 200, unit: 'PCS', warehouse: 'ENT-001' },
  { id: 'MVT-2025-0310', date: '21/02/2025', product: 'Huile hydraulique ISO 46', type: 'entry', quantity: 100, unit: 'L', warehouse: 'ENT-002' },
  { id: 'MVT-2025-0309', date: '21/02/2025', product: 'Produit fini Alpha-X200', type: 'transfer', quantity: 50, unit: 'PCS', warehouse: 'ENT-001 → ENT-003' },
  { id: 'MVT-2025-0308', date: '20/02/2025', product: 'Vis M6x20 inox (boîte 100)', type: 'exit', quantity: 15, unit: 'BTE', warehouse: 'ENT-004' },
  { id: 'MVT-2025-0307', date: '20/02/2025', product: 'Câble électrique 2.5mm²', type: 'entry', quantity: 1000, unit: 'M', warehouse: 'ENT-001' },
  { id: 'MVT-2025-0306', date: '19/02/2025', product: 'Filtre à air ref FA-2024', type: 'exit', quantity: 8, unit: 'PCS', warehouse: 'ENT-002' },
]

const typeConfig: Record<string, { label: string; color: string; icon: string }> = {
  entry: { label: 'Entrée', color: 'bg-green-100 text-green-800', icon: 'up' },
  exit: { label: 'Sortie', color: 'bg-red-100 text-red-800', icon: 'down' },
  transfer: { label: 'Transfert', color: 'bg-blue-100 text-blue-800', icon: 'right' },
}

export default function MovementsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/inventory" className="hover:text-gray-700">Stock</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Mouvements</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Mouvements de stock</h1>
          <p className="text-gray-600 mt-1">Historique des entrées, sorties et transferts</p>
        </div>
        <Link
          href="/inventory/movements/new"
          className="inline-flex items-center gap-2 bg-inventory-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-inventory-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau mouvement
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-inventory-light rounded-xl">
            <TrendingUp className="w-6 h-6 text-inventory-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Mouvements ce mois</p>
            <p className="text-2xl font-bold text-gray-900">312</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <ArrowUpCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Entrées</p>
            <p className="text-2xl font-bold text-gray-900">142</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <ArrowDownCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Sorties</p>
            <p className="text-2xl font-bold text-gray-900">148</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <ArrowRightCircle className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Transferts</p>
            <p className="text-2xl font-bold text-gray-900">22</p>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par produit ou référence..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT">
              <option value="">Tous types</option>
              <option value="entry">Entrée</option>
              <option value="exit">Sortie</option>
              <option value="transfer">Transfert</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none">
              <option value="">Tous entrepôts</option>
              <option value="ENT-001">ENT-001 Casablanca</option>
              <option value="ENT-002">ENT-002 Rabat</option>
              <option value="ENT-003">ENT-003 Marrakech</option>
            </select>
            <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" />
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Movements Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N° Mouvement</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Produit</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Type</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Quantité</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Entrepôt</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {movements.map((m) => (
                <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-medium text-inventory-DEFAULT">{m.id}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{m.date}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{m.product}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${typeConfig[m.type].color}`}>
                      {m.type === 'entry' && <ArrowUpCircle className="w-3 h-3" />}
                      {m.type === 'exit' && <ArrowDownCircle className="w-3 h-3" />}
                      {m.type === 'transfer' && <ArrowRightCircle className="w-3 h-3" />}
                      {typeConfig[m.type].label}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right font-medium ${m.type === 'entry' ? 'text-green-600' : m.type === 'exit' ? 'text-red-600' : 'text-blue-600'}`}>
                    {m.type === 'exit' ? '-' : '+'}{m.quantity} {m.unit}
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm font-mono">{m.warehouse}</td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/inventory/movements/${m.id}`} className="text-inventory-DEFAULT hover:underline text-sm font-medium">
                      Voir
                    </Link>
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
