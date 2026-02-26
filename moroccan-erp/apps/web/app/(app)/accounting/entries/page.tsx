import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, Calendar } from 'lucide-react'
import Link from 'next/link'

const entries = [
  {
    number: 'EC-2024-0892',
    date: '18/02/2024',
    journal: { code: 'ACH', name: 'Achats' },
    description: 'Achat fournitures de bureau - Fournisseur ABC',
    lines: 2,
    debit: 2500.00,
    credit: 2500.00,
    status: 'posted',
    user: 'Admin'
  },
  {
    number: 'EC-2024-0891',
    date: '18/02/2024',
    journal: { code: 'VTE', name: 'Ventes' },
    description: 'Vente produits - Client XYZ SARL',
    lines: 3,
    debit: 18000.00,
    credit: 18000.00,
    status: 'posted',
    user: 'Admin'
  },
  {
    number: 'EC-2024-0890',
    date: '17/02/2024',
    journal: { code: 'TRE', name: 'Trésorerie' },
    description: 'Paiement loyer mensuel février 2024',
    lines: 2,
    debit: 8000.00,
    credit: 8000.00,
    status: 'posted',
    user: 'Admin'
  },
  {
    number: 'EC-2024-0889',
    date: '17/02/2024',
    journal: { code: 'OD', name: 'Opérations diverses' },
    description: 'Dotation amortissement matériel informatique',
    lines: 2,
    debit: 1250.00,
    credit: 1250.00,
    status: 'draft',
    user: 'Admin'
  },
  {
    number: 'EC-2024-0888',
    date: '16/02/2024',
    journal: { code: 'ACH', name: 'Achats' },
    description: 'Achat matière première - FRS Export',
    lines: 4,
    debit: 45000.00,
    credit: 45000.00,
    status: 'validated',
    user: 'Admin'
  },
]

const statusColors: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-700',
  posted: 'bg-blue-100 text-blue-700',
  validated: 'bg-green-100 text-green-700',
}

const statusLabels: Record<string, string> = {
  draft: 'Brouillon',
  posted: 'Validé',
  validated: 'Lettré',
}

export default function JournalEntriesPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/accounting" className="hover:text-gray-700">Comptabilité</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Écritures</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Écritures comptables</h1>
          <p className="text-gray-600 mt-1">Journal des écritures comptables</p>
        </div>
        <Link
          href="/accounting/entries/new"
          className="inline-flex items-center gap-2 bg-accounting-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-accounting-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvelle écriture
        </Link>
      </div>

      {/* Filters */}
      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par numéro ou description..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accounting-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accounting-DEFAULT">
              <option value="">Tous les journaux</option>
              <option value="ACH">ACH - Achats</option>
              <option value="VTE">VTE - Ventes</option>
              <option value="TRE">TRE - Trésorerie</option>
              <option value="OD">OD - Op. diverses</option>
            </select>
            <input
              type="date"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accounting-DEFAULT"
            />
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Plus de filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Entries Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N° Écriture</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Journal</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Lignes</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Débit</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Crédit</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {entries.map((entry) => (
                <tr key={entry.number} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono font-medium text-accounting-DEFAULT">{entry.number}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{entry.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-accounting-light text-accounting-DEFAULT text-xs font-medium">
                      {entry.journal.code}
                    </span>
                    <span className="text-xs text-gray-500 ml-1">{entry.journal.name}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-900 max-w-xs truncate">{entry.description}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-gray-500">{entry.lines}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-red-600">
                    {entry.debit.toLocaleString('fr-MA', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-green-600">
                    {entry.credit.toLocaleString('fr-MA', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[entry.status]}`}>
                      {statusLabels[entry.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <Link
                      href={`/accounting/entries/${entry.number}`}
                      className="text-accounting-DEFAULT hover:text-accounting-dark font-medium text-sm"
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
          <p className="text-sm text-gray-500">Affichage de 1 à 5 sur 156 écritures</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50" disabled>
              Précédent
            </button>
            <button className="px-3 py-1.5 bg-accounting-DEFAULT text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">3</button>
            <span className="text-gray-400">...</span>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">32</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              Suivant
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
