import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, ShoppingCart, Clock, CheckCircle, Package } from 'lucide-react'
import Link from 'next/link'

const orders = [
  { id: 'PO-2025-0067', supplier: 'SOPRIAM', date: '21/02/2025', delivery: '28/02/2025', amountTTC: 85200, status: 'confirmed' },
  { id: 'PO-2025-0066', supplier: 'CMR Industries', date: '20/02/2025', delivery: '27/02/2025', amountTTC: 42500, status: 'draft' },
  { id: 'PO-2025-0065', supplier: 'Fès Export SARL', date: '18/02/2025', delivery: '25/02/2025', amountTTC: 128000, status: 'received' },
  { id: 'PO-2025-0064', supplier: 'Atlas Commerce', date: '15/02/2025', delivery: '22/02/2025', amountTTC: 37600, status: 'confirmed' },
  { id: 'PO-2025-0063', supplier: 'Tanger Med Logistics', date: '12/02/2025', delivery: '19/02/2025', amountTTC: 61800, status: 'received' },
  { id: 'PO-2025-0062', supplier: 'Maroc Distribution', date: '10/02/2025', delivery: '17/02/2025', amountTTC: 22400, status: 'cancelled' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  draft: { label: 'Brouillon', color: 'bg-gray-100 text-gray-700' },
  confirmed: { label: 'Confirmé', color: 'bg-blue-100 text-blue-800' },
  received: { label: 'Reçu', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Annulé', color: 'bg-red-100 text-red-800' },
}

export default function PurchaseOrdersPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/purchases" className="hover:text-gray-700">Achats</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Commandes</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Commandes fournisseurs</h1>
          <p className="text-gray-600 mt-1">Gestion des bons de commande fournisseurs</p>
        </div>
        <Link
          href="/purchases/orders/new"
          className="inline-flex items-center gap-2 bg-purchases-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-purchases-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvelle commande
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purchases-light rounded-xl">
            <ShoppingCart className="w-6 h-6 text-purchases-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total commandes</p>
            <p className="text-2xl font-bold text-gray-900">67</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Clock className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En cours</p>
            <p className="text-2xl font-bold text-gray-900">23</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <Package className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Reçues ce mois</p>
            <p className="text-2xl font-bold text-gray-900">31</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purchases-light rounded-xl">
            <CheckCircle className="w-6 h-6 text-purchases-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Montant total</p>
            <p className="text-2xl font-bold text-gray-900">377 500</p>
            <p className="text-xs text-gray-400">MAD TTC</p>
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
              placeholder="Rechercher par N° commande ou fournisseur..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT">
              <option value="">Tous les statuts</option>
              <option value="draft">Brouillon</option>
              <option value="confirmed">Confirmé</option>
              <option value="received">Reçu</option>
              <option value="cancelled">Annulé</option>
            </select>
            <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" />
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
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Fournisseur</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Livraison prévue</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Montant TTC</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-medium text-purchases-DEFAULT">{o.id}</span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{o.supplier}</td>
                  <td className="px-6 py-4 text-gray-600">{o.date}</td>
                  <td className="px-6 py-4 text-gray-600">{o.delivery}</td>
                  <td className="px-6 py-4 text-right font-medium text-gray-900">{o.amountTTC.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[o.status].color}`}>
                      {statusConfig[o.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/purchases/orders/${o.id}`} className="text-purchases-DEFAULT hover:underline text-sm font-medium">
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
