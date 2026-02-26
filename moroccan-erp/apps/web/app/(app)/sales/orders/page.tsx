import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter } from 'lucide-react'
import Link from 'next/link'

const orders = [
  { id: 'SO-2024-0048', customer: 'Alpha Trading SARL', date: '18/02/2024', delivery: '20/02/2024', items: 5, amount: 12500, status: 'processing' },
  { id: 'SO-2024-0047', customer: 'Beta Services', date: '17/02/2024', delivery: '19/02/2024', items: 3, amount: 8750, status: 'confirmed' },
  { id: 'SO-2024-0046', customer: 'Gamma Corp', date: '17/02/2024', delivery: '22/02/2024', items: 8, amount: 15200, status: 'shipped' },
  { id: 'SO-2024-0045', customer: 'Delta Industries', date: '16/02/2024', delivery: '18/02/2024', items: 2, amount: 6400, status: 'delivered' },
  { id: 'SO-2024-0044', customer: 'Epsilon Tech', date: '15/02/2024', delivery: '17/02/2024', items: 12, amount: 22100, status: 'delivered' },
]

const statusColors: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-700',
  processing: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
}

const statusLabels: Record<string, string> = {
  draft: 'Brouillon',
  processing: 'En traitement',
  confirmed: 'Confirmée',
  shipped: 'Expédiée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
}

export default function SalesOrdersPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/sales" className="hover:text-gray-700">Ventes</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Commandes</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Commandes clients</h1>
          <p className="text-gray-600 mt-1">Gestion des commandes et bons de livraison</p>
        </div>
        <Link
          href="/sales/orders/new"
          className="inline-flex items-center gap-2 bg-sales-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-sales-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvelle commande
        </Link>
      </div>

      {/* Filters */}
      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par numéro ou client..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT">
              <option value="">Tous les statuts</option>
              <option value="draft">Brouillon</option>
              <option value="processing">En traitement</option>
              <option value="confirmed">Confirmée</option>
              <option value="shipped">Expédiée</option>
              <option value="delivered">Livrée</option>
            </select>
            <input
              type="date"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT"
            />
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Orders Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N° Commande</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Livraison</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Articles</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Montant</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link href={`/sales/orders/${order.id}`} className="font-mono font-medium text-sales-DEFAULT hover:text-sales-dark">
                      {order.id}
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{order.customer}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{order.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{order.delivery}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-gray-500">{order.items}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">
                    {order.amount.toLocaleString('fr-MA')} MAD
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                      {statusLabels[order.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <Link
                      href={`/sales/orders/${order.id}`}
                      className="text-sales-DEFAULT hover:text-sales-dark font-medium text-sm"
                    >
                      Voir
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">Affichage de 1 à 5 sur 48 commandes</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50" disabled>
              Précédent
            </button>
            <button className="px-3 py-1.5 bg-sales-DEFAULT text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">3</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              Suivant
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
