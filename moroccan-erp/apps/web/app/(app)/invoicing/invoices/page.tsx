import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, MoreVertical, Send, Download } from 'lucide-react'
import Link from 'next/link'

const invoices = [
  { id: 'FAC-2024-0156', customer: 'Alpha Trading SARL', ice: '001234567890123', date: '18/02/2024', dueDate: '18/03/2024', amount: 12500, status: 'paid' },
  { id: 'FAC-2024-0155', customer: 'Beta Services', ice: '002345678901234', date: '17/02/2024', dueDate: '17/03/2024', amount: 8750, status: 'pending' },
  { id: 'FAC-2024-0154', customer: 'Gamma Corp', ice: '003456789012345', date: '10/02/2024', dueDate: '10/03/2024', amount: 15200, status: 'overdue' },
  { id: 'FAC-2024-0153', customer: 'Delta Industries', ice: '004567890123456', date: '16/02/2024', dueDate: '16/03/2024', amount: 6400, status: 'paid' },
  { id: 'FAC-2024-0152', customer: 'Epsilon Tech', ice: '005678901234567', date: '15/02/2024', dueDate: '15/03/2024', amount: 22100, status: 'pending' },
  { id: 'FAC-2024-0151', customer: 'Zeta Solutions', ice: '006789012345678', date: '14/02/2024', dueDate: '14/03/2024', amount: 8900, status: 'draft' },
]

const statusColors: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-700',
  pending: 'bg-yellow-100 text-yellow-800',
  paid: 'bg-green-100 text-green-800',
  overdue: 'bg-red-100 text-red-800',
  cancelled: 'bg-gray-100 text-gray-500',
}

const statusLabels: Record<string, string> = {
  draft: 'Brouillon',
  pending: 'En attente',
  paid: 'Payée',
  overdue: 'En retard',
  cancelled: 'Annulée',
}

export default function InvoicesPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/invoicing" className="hover:text-gray-700">Facturation</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Factures</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Factures</h1>
          <p className="text-gray-600 mt-1">Gestion des factures clients</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50">
            <Download className="w-4 h-4" />
            Exporter
          </button>
          <Link
            href="/invoicing/invoices/new"
            className="inline-flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nouvelle facture
          </Link>
        </div>
      </div>

      {/* Filters */}
      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par numéro, client, ICE..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Tous les statuts</option>
              <option value="draft">Brouillon</option>
              <option value="pending">En attente</option>
              <option value="paid">Payée</option>
              <option value="overdue">En retard</option>
            </select>
            <input
              type="date"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Invoices Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N° Facture</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Échéance</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Montant TTC</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link href={`/invoicing/invoices/${invoice.id}`} className="font-mono font-medium text-primary-600 hover:text-primary-700">
                      {invoice.id}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{invoice.customer}</p>
                      <p className="text-xs text-gray-500">ICE: {invoice.ice}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{invoice.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{invoice.dueDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">
                    {invoice.amount.toLocaleString('fr-MA')} MAD
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[invoice.status]}`}>
                      {statusLabels[invoice.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-2">
                      {invoice.status === 'draft' && (
                        <button className="p-1 hover:bg-gray-100 rounded" title="Envoyer">
                          <Send className="w-4 h-4 text-gray-400" />
                        </button>
                      )}
                      <button className="p-1 hover:bg-gray-100 rounded" title="Télécharger PDF">
                        <Download className="w-4 h-4 text-gray-400" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <MoreVertical className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">Affichage de 1 à 6 sur 156 factures</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50" disabled>
              Précédent
            </button>
            <button className="px-3 py-1.5 bg-primary-500 text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">3</button>
            <span className="text-gray-400">...</span>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">26</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              Suivant
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
