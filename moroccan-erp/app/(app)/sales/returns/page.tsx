import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, RotateCcw, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import Link from 'next/link'

const returns = [
  { id: 'RET-2025-0018', blOrigin: 'BL-2025-0072', client: 'Alpha Trading SARL', date: '20/02/2025', reason: 'Produit défectueux', amount: 4200, status: 'validated' },
  { id: 'RET-2025-0017', blOrigin: 'BL-2025-0068', client: 'Maroc Distribution', date: '18/02/2025', reason: 'Erreur de commande', amount: 1850, status: 'pending' },
  { id: 'RET-2025-0016', blOrigin: 'BL-2025-0065', client: 'Atlas Commerce', date: '15/02/2025', reason: 'Non conforme', amount: 9500, status: 'processing' },
  { id: 'RET-2025-0015', blOrigin: 'BL-2025-0061', client: 'Casablanca Supplies', date: '12/02/2025', reason: 'Produit endommagé', amount: 3100, status: 'validated' },
  { id: 'RET-2025-0014', blOrigin: 'BL-2025-0058', client: 'Ménara Trading', date: '10/02/2025', reason: 'Date de péremption', amount: 6700, status: 'pending' },
  { id: 'RET-2025-0013', blOrigin: 'BL-2025-0054', client: 'Fès Export SARL', date: '08/02/2025', reason: 'Mauvaise référence', amount: 2300, status: 'validated' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-800' },
  processing: { label: 'En traitement', color: 'bg-blue-100 text-blue-800' },
  validated: { label: 'Validé', color: 'bg-green-100 text-green-800' },
  rejected: { label: 'Refusé', color: 'bg-red-100 text-red-800' },
}

export default function ReturnsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/sales" className="hover:text-gray-700">Ventes</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Retours</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Retours clients</h1>
          <p className="text-gray-600 mt-1">Gestion des retours marchandises et avoirs clients</p>
        </div>
        <Link
          href="/sales/returns/new"
          className="inline-flex items-center gap-2 bg-sales-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-sales-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau retour
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-sales-light rounded-xl">
            <RotateCcw className="w-6 h-6 text-sales-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total retours</p>
            <p className="text-2xl font-bold text-gray-900">18</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-50 rounded-xl">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En attente</p>
            <p className="text-2xl font-bold text-gray-900">7</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Validés</p>
            <p className="text-2xl font-bold text-gray-900">9</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <AlertCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Montant total</p>
            <p className="text-2xl font-bold text-gray-900">27 650</p>
            <p className="text-xs text-gray-400">MAD</p>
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
              placeholder="Rechercher par N° retour ou client..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT">
              <option value="">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="processing">En traitement</option>
              <option value="validated">Validé</option>
              <option value="rejected">Refusé</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Returns Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N° Retour</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">BL Origine</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Motif</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Montant</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {returns.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-medium text-sales-DEFAULT">{r.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-blue-600">{r.blOrigin}</span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{r.client}</td>
                  <td className="px-6 py-4 text-gray-600">{r.date}</td>
                  <td className="px-6 py-4 text-gray-600">{r.reason}</td>
                  <td className="px-6 py-4 text-right font-medium text-red-600">-{r.amount.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[r.status].color}`}>
                      {statusConfig[r.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/sales/returns/${r.id}`} className="text-sales-DEFAULT hover:underline text-sm font-medium">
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
