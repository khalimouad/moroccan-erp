import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, FileText, Clock, CheckCircle, XCircle } from 'lucide-react'
import Link from 'next/link'

const quotations = [
  { id: 'DEV-2025-0042', client: 'Alpha Trading SARL', date: '20/02/2025', validity: '20/03/2025', amountHT: 42500, tva: 8500, amountTTC: 51000, status: 'sent' },
  { id: 'DEV-2025-0041', client: 'Maroc Distribution', date: '18/02/2025', validity: '18/03/2025', amountHT: 18700, tva: 3740, amountTTC: 22440, status: 'accepted' },
  { id: 'DEV-2025-0040', client: 'Atlas Commerce', date: '15/02/2025', validity: '15/03/2025', amountHT: 95000, tva: 19000, amountTTC: 114000, status: 'draft' },
  { id: 'DEV-2025-0039', client: 'Casablanca Supplies', date: '12/02/2025', validity: '12/03/2025', amountHT: 7200, tva: 1440, amountTTC: 8640, status: 'refused' },
  { id: 'DEV-2025-0038', client: 'Ménara Trading', date: '10/02/2025', validity: '10/03/2025', amountHT: 31500, tva: 6300, amountTTC: 37800, status: 'accepted' },
  { id: 'DEV-2025-0037', client: 'Tanger Med Logistics', date: '08/02/2025', validity: '08/03/2025', amountHT: 55000, tva: 11000, amountTTC: 66000, status: 'sent' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  draft: { label: 'Brouillon', color: 'bg-gray-100 text-gray-700' },
  sent: { label: 'Envoyé', color: 'bg-blue-100 text-blue-800' },
  accepted: { label: 'Accepté', color: 'bg-green-100 text-green-800' },
  refused: { label: 'Refusé', color: 'bg-red-100 text-red-800' },
}

export default function QuotationsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/sales" className="hover:text-gray-700">Ventes</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Devis</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Devis</h1>
          <p className="text-gray-600 mt-1">Propositions commerciales et offres de prix</p>
        </div>
        <Link
          href="/sales/quotations/new"
          className="inline-flex items-center gap-2 bg-sales-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-sales-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau devis
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-sales-light rounded-xl">
            <FileText className="w-6 h-6 text-sales-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total devis</p>
            <p className="text-2xl font-bold text-gray-900">42</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Clock className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En attente</p>
            <p className="text-2xl font-bold text-gray-900">18</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Acceptés ce mois</p>
            <p className="text-2xl font-bold text-gray-900">12</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <XCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Taux conversion</p>
            <p className="text-2xl font-bold text-gray-900">68%</p>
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
              placeholder="Rechercher par numéro ou client..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT">
              <option value="">Tous les statuts</option>
              <option value="draft">Brouillon</option>
              <option value="sent">Envoyé</option>
              <option value="accepted">Accepté</option>
              <option value="refused">Refusé</option>
            </select>
            <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT" />
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Quotations Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N° Devis</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Validité</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Montant HT</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">TVA</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Montant TTC</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {quotations.map((q) => (
                <tr key={q.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-medium text-sales-DEFAULT">{q.id}</span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{q.client}</td>
                  <td className="px-6 py-4 text-gray-600">{q.date}</td>
                  <td className="px-6 py-4 text-gray-600">{q.validity}</td>
                  <td className="px-6 py-4 text-right text-gray-700">{q.amountHT.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-right text-gray-500">{q.tva.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-right font-medium text-gray-900">{q.amountTTC.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[q.status].color}`}>
                      {statusConfig[q.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/sales/quotations/${q.id}`} className="text-sales-DEFAULT hover:underline text-sm font-medium">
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
