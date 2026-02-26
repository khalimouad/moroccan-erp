import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, PackageCheck, Package, CheckCircle, AlertCircle } from 'lucide-react'
import Link from 'next/link'

const receipts = [
  { id: 'BL-F-2025-0045', order: 'PO-2025-0065', supplier: 'Fès Export SARL', date: '21/02/2025', items: 12, status: 'complete' },
  { id: 'BL-F-2025-0044', order: 'PO-2025-0063', supplier: 'Tanger Med Logistics', date: '19/02/2025', items: 8, status: 'partial' },
  { id: 'BL-F-2025-0043', order: 'PO-2025-0061', supplier: 'SOPRIAM', date: '17/02/2025', items: 5, status: 'complete' },
  { id: 'BL-F-2025-0042', order: 'PO-2025-0059', supplier: 'CMR Industries', date: '15/02/2025', items: 20, status: 'complete' },
  { id: 'BL-F-2025-0041', order: 'PO-2025-0058', supplier: 'Atlas Commerce', date: '13/02/2025', items: 3, status: 'partial' },
  { id: 'BL-F-2025-0040', order: 'PO-2025-0056', supplier: 'Maroc Distribution', date: '11/02/2025', items: 15, status: 'complete' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  partial: { label: 'Partiel', color: 'bg-yellow-100 text-yellow-800' },
  complete: { label: 'Complet', color: 'bg-green-100 text-green-800' },
}

export default function ReceiptsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/purchases" className="hover:text-gray-700">Achats</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Réceptions</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Réceptions fournisseurs</h1>
          <p className="text-gray-600 mt-1">Suivi des livraisons et contrôle qualité</p>
        </div>
        <Link
          href="/purchases/receipts/new"
          className="inline-flex items-center gap-2 bg-purchases-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-purchases-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvelle réception
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purchases-light rounded-xl">
            <PackageCheck className="w-6 h-6 text-purchases-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total réceptions</p>
            <p className="text-2xl font-bold text-gray-900">45</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-50 rounded-xl">
            <AlertCircle className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Réceptions partielles</p>
            <p className="text-2xl font-bold text-gray-900">12</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Complètes</p>
            <p className="text-2xl font-bold text-gray-900">33</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Package className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Articles reçus</p>
            <p className="text-2xl font-bold text-gray-900">486</p>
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
              placeholder="Rechercher par N° BL ou fournisseur..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT">
              <option value="">Tous les statuts</option>
              <option value="partial">Partiel</option>
              <option value="complete">Complet</option>
            </select>
            <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" />
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Receipts Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N° BL Fournisseur</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Commande</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Fournisseur</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date réception</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Articles</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {receipts.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-medium text-purchases-DEFAULT">{r.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Link href={`/purchases/orders/${r.order}`} className="font-mono text-sm text-blue-600 hover:underline">{r.order}</Link>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{r.supplier}</td>
                  <td className="px-6 py-4 text-gray-600">{r.date}</td>
                  <td className="px-6 py-4 text-center text-gray-700">{r.items}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[r.status].color}`}>
                      {statusConfig[r.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/purchases/receipts/${r.id}`} className="text-purchases-DEFAULT hover:underline text-sm font-medium">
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
