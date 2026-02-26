'use client'

import { useState } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Eye, Edit, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import Link from 'next/link'

const ENTRIES = [
  { id: 'EC-2024-0001', date: '2024-01-15', journal: 'VTE', description: 'Facture FAC-2024-001 — Société Atlas', linesCount: 3, debit: 51000, credit: 51000, status: 'posted' },
  { id: 'EC-2024-0002', date: '2024-01-20', journal: 'ACH', description: "Facture fournisseur ATL-123", linesCount: 4, debit: 18000, credit: 18000, status: 'posted' },
  { id: 'EC-2024-0003', date: '2024-01-31', journal: 'TRE', description: 'Règlement client Maroc Industries', linesCount: 2, debit: 15000, credit: 15000, status: 'posted' },
  { id: 'EC-2024-0004', date: '2024-02-01', journal: 'OD', description: 'Amortissement — Janvier 2024', linesCount: 6, debit: 5500, credit: 5500, status: 'draft' },
  { id: 'EC-2024-0005', date: '2024-02-05', journal: 'VTE', description: 'Facture FAC-2024-003 — Tech Solutions', linesCount: 3, debit: 10500, credit: 10500, status: 'draft' },
]

const JOURNAL_COLORS: Record<string, string> = {
  VTE: 'bg-blue-100 text-blue-700',
  ACH: 'bg-purple-100 text-purple-700',
  TRE: 'bg-green-100 text-green-700',
  OD: 'bg-orange-100 text-orange-700',
}

const JOURNAL_LABELS: Record<string, string> = {
  VTE: 'Ventes', ACH: 'Achats', TRE: 'Trésorerie', OD: 'Op. Diverses',
}

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

export default function EntriesPage() {
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [limit, setLimit] = useState(25)
  const [search, setSearch] = useState('')
  const [journalFilter, setJournalFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const toggleSort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = ENTRIES.filter(e =>
    (!search || e.description.toLowerCase().includes(search.toLowerCase()) || e.id.includes(search)) &&
    (!journalFilter || e.journal === journalFilter) &&
    (!statusFilter || e.status === statusFilter)
  )

  const allSelected = filtered.length > 0 && filtered.every(e => selected.includes(e.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map(e => e.id)) }
  const toggleOne = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/accounting" className="hover:text-gray-700">Comptabilité</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Écritures</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Journal des écritures</h1>
        </div>
        <Link href="/accounting/entries/new" className="inline-flex items-center gap-2 bg-accounting-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-accounting-dark transition-colors">
          <Plus className="w-4 h-4" />Nouvelle écriture
        </Link>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-accounting-light border border-accounting-DEFAULT rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-accounting-dark">{selected.length} sélectionnée(s)</span>
          <button className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 ml-4"><Trash2 className="w-4 h-4" />Supprimer</button>
          <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-700"><Download className="w-4 h-4" />Exporter</button>
          <button className="ml-auto text-xs text-gray-500 hover:text-gray-700" onClick={() => setSelected([])}>Désélectionner</button>
        </div>
      )}

      <Card className="!p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Numéro, libellé..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accounting-DEFAULT" />
          </div>
          <select value={journalFilter} onChange={e => setJournalFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Tous journaux</option>
            <option value="VTE">VTE — Ventes</option>
            <option value="ACH">ACH — Achats</option>
            <option value="TRE">TRE — Trésorerie</option>
            <option value="OD">OD — Op. Diverses</option>
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Tous statuts</option>
            <option value="draft">Brouillon</option>
            <option value="posted">Comptabilisée</option>
          </select>
        </div>
      </Card>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2.5 w-8"><input type="checkbox" checked={allSelected} onChange={toggleAll} className="w-4 h-4 rounded border-gray-300" /></th>
                <th className="px-4 py-2.5 text-left group cursor-pointer select-none" onClick={() => toggleSort('id')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">N° / Date<SortIcon field="id" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Journal</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Libellé</th>
                <th className="px-4 py-2.5 text-right group cursor-pointer select-none" onClick={() => toggleSort('debit')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Débit<SortIcon field="debit" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-right text-xs font-semibold text-gray-600 uppercase">Crédit</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Balance</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-4 py-2.5 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((entry) => {
                const diff = entry.debit - entry.credit
                return (
                  <tr key={entry.id} className="group hover:bg-gray-50">
                    <td className="px-4 py-2.5"><input type="checkbox" checked={selected.includes(entry.id)} onChange={() => toggleOne(entry.id)} className="w-4 h-4 rounded border-gray-300" /></td>
                    <td className="px-4 py-2.5">
                      <p className="text-sm font-medium text-gray-900">{entry.id}</p>
                      <p className="text-xs text-gray-400">{new Date(entry.date).toLocaleDateString('fr-MA')} • {entry.linesCount} ligne{entry.linesCount > 1 ? 's' : ''}</p>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${JOURNAL_COLORS[entry.journal] || 'bg-gray-100 text-gray-700'}`}>{entry.journal}</span>
                      <p className="text-xs text-gray-400 mt-0.5">{JOURNAL_LABELS[entry.journal]}</p>
                    </td>
                    <td className="px-4 py-2.5 max-w-xs">
                      <p className="text-sm text-gray-900 truncate">{entry.description}</p>
                    </td>
                    <td className="px-4 py-2.5 text-right font-medium text-sm text-gray-900">{entry.debit.toLocaleString('fr-MA')}</td>
                    <td className="px-4 py-2.5 text-right font-medium text-sm text-gray-900">{entry.credit.toLocaleString('fr-MA')}</td>
                    <td className="px-4 py-2.5 text-center">
                      {diff === 0
                        ? <span className="text-xs text-green-600">Équilibré</span>
                        : <span className="text-xs text-red-600">Écart: {Math.abs(diff).toLocaleString('fr-MA')}</span>}
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${entry.status === 'posted' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {entry.status === 'posted' ? 'Comptabilisée' : 'Brouillon'}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/accounting/entries/${entry.id}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Eye className="w-4 h-4" /></Link>
                        {entry.status === 'draft' && <Link href={`/accounting/entries/${entry.id}/edit`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Edit className="w-4 h-4" /></Link>}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <p className="text-sm text-gray-500">{filtered.length} écriture(s)</p>
            <select value={limit} onChange={e => setLimit(Number(e.target.value))} className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none">
              <option value={25}>25 / page</option><option value={50}>50 / page</option><option value={100}>100 / page</option>
            </select>
          </div>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 disabled:opacity-40" disabled>Précédent</button>
            <button className="px-3 py-1.5 bg-accounting-DEFAULT text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Suivant</button>
          </div>
        </div>
      </Card>
    </div>
  )
}
