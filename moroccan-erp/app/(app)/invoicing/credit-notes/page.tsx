import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, FileX, Clock, CheckCircle, TrendingDown } from 'lucide-react'
import Link from 'next/link'

const creditNotes = [
  { id: 'AV-2025-0024', invoiceOrigin: 'FAC-2025-0118', client: 'Alpha Trading SARL', date: '21/02/2025', amount: 4200, status: 'validated' },
  { id: 'AV-2025-0023', invoiceOrigin: 'FAC-2025-0112', client: 'Maroc Distribution', date: '18/02/2025', amount: 1850, status: 'draft' },
  { id: 'AV-2025-0022', invoiceOrigin: 'FAC-2025-0108', client: 'Atlas Commerce', date: '15/02/2025', amount: 9500, status: 'validated' },
  { id: 'AV-2025-0021', invoiceOrigin: 'FAC-2025-0098', client: 'Casablanca Supplies', date: '10/02/2025', amount: 3100, status: 'validated' },
  { id: 'AV-2025-0020', invoiceOrigin: 'FAC-2025-0089', client: 'Menara Trading', date: '05/02/2025', amount: 6700, status: 'applied' },
  { id: 'AV-2025-0019', invoiceOrigin: 'FAC-2025-0082', client: 'Tanger Med Logistics', date: '01/02/2025', amount: 2300, status: 'applied' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  draft: { label: 'Brouillon', color: 'bg-gray-100 text-gray-700' },
  validated: { label: 'Valide', color: 'bg-green-100 text-green-800' },
  applied: { label: 'Impute', color: 'bg-blue-100 text-blue-800' },
}

export default function CreditNotesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/invoicing" className="hover:text-gray-700">Facturation</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Avoirs</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Avoirs clients</h1>
          <p className="text-gray-600 mt-1">Notes de credit et remboursements clients</p>
        </div>
        <Link
          href="/invoicing/credit-notes/new"
          className="inline-flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvel avoir
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-primary-50 rounded-xl">
            <FileX className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total avoirs</p>
            <p className="text-2xl font-bold text-gray-900">24</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-50 rounded-xl">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En attente</p>
            <p className="text-2xl font-bold text-gray-900">4</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Valides</p>
            <p className="text-2xl font-bold text-gray-900">15</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <TrendingDown className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Montant total</p>
            <p className="text-2xl font-bold text-gray-900">27 650</p>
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
              placeholder="Rechercher par N avoir ou client..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex gap-2">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Tous statuts</option>
              <option value="draft">Brouillon</option>
              <option value="validated">Valide</option>
              <option value="applied">Impute</option>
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
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N Avoir</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Facture origine</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Montant (MAD)</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {creditNotes.map((cn) => (
                <tr key={cn.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-medium text-primary-600">{cn.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-blue-600">{cn.invoiceOrigin}</span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{cn.client}</td>
                  <td className="px-6 py-4 text-gray-600">{cn.date}</td>
                  <td className="px-6 py-4 text-right font-medium text-red-600">-{cn.amount.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[cn.status].color}`}>
                      {statusConfig[cn.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/invoicing/credit-notes/${cn.id}`} className="text-primary-600 hover:underline text-sm font-medium">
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
