import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, Truck, Package, CheckCircle, Clock } from 'lucide-react'
import Link from 'next/link'

const deliveries = [
  { id: 'BL-2025-0089', order: 'SO-2025-0048', client: 'Alpha Trading SARL', date: '22/02/2025', items: 5, status: 'delivered' },
  { id: 'BL-2025-0088', order: 'SO-2025-0047', client: 'Maroc Distribution', date: '21/02/2025', items: 3, status: 'shipped' },
  { id: 'BL-2025-0087', order: 'SO-2025-0046', client: 'Atlas Commerce', date: '20/02/2025', items: 8, status: 'preparing' },
  { id: 'BL-2025-0086', order: 'SO-2025-0045', client: 'Casablanca Supplies', date: '19/02/2025', items: 2, status: 'delivered' },
  { id: 'BL-2025-0085', order: 'SO-2025-0044', client: 'Ménara Trading', date: '18/02/2025', items: 6, status: 'shipped' },
  { id: 'BL-2025-0084', order: 'SO-2025-0043', client: 'Tanger Med Logistics', date: '17/02/2025', items: 4, status: 'delivered' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  preparing: { label: 'En préparation', color: 'bg-yellow-100 text-yellow-800' },
  shipped: { label: 'Expédié', color: 'bg-blue-100 text-blue-800' },
  delivered: { label: 'Livré', color: 'bg-green-100 text-green-800' },
}

export default function DeliveriesPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/sales" className="hover:text-gray-700">Ventes</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Livraisons</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Bons de livraison</h1>
          <p className="text-gray-600 mt-1">Suivi des expéditions et livraisons clients</p>
        </div>
        <Link
          href="/sales/deliveries/new"
          className="inline-flex items-center gap-2 bg-sales-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-sales-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvelle livraison
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-sales-light rounded-xl">
            <Truck className="w-6 h-6 text-sales-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total BL ce mois</p>
            <p className="text-2xl font-bold text-gray-900">89</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-50 rounded-xl">
            <Package className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En préparation</p>
            <p className="text-2xl font-bold text-gray-900">12</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Clock className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Expédiés</p>
            <p className="text-2xl font-bold text-gray-900">28</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Livrés</p>
            <p className="text-2xl font-bold text-gray-900">49</p>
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
              placeholder="Rechercher par N° BL ou client..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT">
              <option value="">Tous les statuts</option>
              <option value="preparing">En préparation</option>
              <option value="shipped">Expédié</option>
              <option value="delivered">Livré</option>
            </select>
            <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" />
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Deliveries Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N° BL</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Commande</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Articles</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {deliveries.map((d) => (
                <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-medium text-sales-DEFAULT">{d.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Link href={`/sales/orders/${d.order}`} className="font-mono text-sm text-blue-600 hover:underline">{d.order}</Link>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{d.client}</td>
                  <td className="px-6 py-4 text-gray-600">{d.date}</td>
                  <td className="px-6 py-4 text-center text-gray-700">{d.items}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[d.status].color}`}>
                      {statusConfig[d.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/sales/deliveries/${d.id}`} className="text-sales-DEFAULT hover:underline text-sm font-medium">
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
