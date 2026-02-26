import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, ClipboardList, AlertTriangle, Clock, CheckCircle } from 'lucide-react'
import Link from 'next/link'

const requests = [
  { id: 'DA-2025-0034', description: 'Fournitures de bureau - papier A4, cartouches', requestor: 'Ahmed Benali', date: '22/02/2025', priority: 'normal', status: 'pending' },
  { id: 'DA-2025-0033', description: 'Pièces de rechange machine de découpe', requestor: 'Youssef Alami', date: '21/02/2025', priority: 'urgent', status: 'approved' },
  { id: 'DA-2025-0032', description: 'Matières premières - acier inoxydable 2T', requestor: 'Fatima Zahra', date: '20/02/2025', priority: 'urgent', status: 'ordered' },
  { id: 'DA-2025-0031', description: 'Équipements informatiques - 5 ordinateurs', requestor: 'Karim Tazi', date: '18/02/2025', priority: 'normal', status: 'pending' },
  { id: 'DA-2025-0030', description: 'Produits chimiques de nettoyage industriel', requestor: 'Said Ouali', date: '15/02/2025', priority: 'normal', status: 'approved' },
  { id: 'DA-2025-0029', description: 'Emballages carton 50x30x20 (1000 pcs)', requestor: 'Nadia Cherkaoui', date: '12/02/2025', priority: 'urgent', status: 'ordered' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-800' },
  approved: { label: 'Approuvé', color: 'bg-blue-100 text-blue-800' },
  ordered: { label: 'Commandé', color: 'bg-green-100 text-green-800' },
  rejected: { label: 'Refusé', color: 'bg-red-100 text-red-800' },
}

const priorityConfig: Record<string, { label: string; color: string }> = {
  normal: { label: 'Normale', color: 'bg-gray-100 text-gray-700' },
  urgent: { label: 'Urgente', color: 'bg-red-100 text-red-700' },
}

export default function PurchaseRequestsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/purchases" className="hover:text-gray-700">Achats</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Demandes d&apos;achat</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Demandes d&apos;achat</h1>
          <p className="text-gray-600 mt-1">Gestion des demandes internes et validation</p>
        </div>
        <Link
          href="/purchases/requests/new"
          className="inline-flex items-center gap-2 bg-purchases-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-purchases-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvelle demande
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purchases-light rounded-xl">
            <ClipboardList className="w-6 h-6 text-purchases-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total demandes</p>
            <p className="text-2xl font-bold text-gray-900">34</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Urgentes</p>
            <p className="text-2xl font-bold text-gray-900">8</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-50 rounded-xl">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En attente</p>
            <p className="text-2xl font-bold text-gray-900">14</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Commandées</p>
            <p className="text-2xl font-bold text-gray-900">18</p>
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
              placeholder="Rechercher par description ou demandeur..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT">
              <option value="">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="approved">Approuvé</option>
              <option value="ordered">Commandé</option>
              <option value="rejected">Refusé</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT">
              <option value="">Toutes priorités</option>
              <option value="urgent">Urgente</option>
              <option value="normal">Normale</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Requests Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N° Demande</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Demandeur</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Priorité</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {requests.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-medium text-purchases-DEFAULT">{r.id}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-900 max-w-xs">
                    <p className="truncate">{r.description}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{r.requestor}</td>
                  <td className="px-6 py-4 text-gray-600">{r.date}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${priorityConfig[r.priority].color}`}>
                      {priorityConfig[r.priority].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[r.status].color}`}>
                      {statusConfig[r.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/purchases/requests/${r.id}`} className="text-purchases-DEFAULT hover:underline text-sm font-medium">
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
