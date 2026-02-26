'use client'

import { useState } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Eye, Edit, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import Link from 'next/link'

const PAYMENTS = [
  { id: 'REG-2024-001', client: 'Société Atlas SARL', invoice: 'FAC-2024-001', date: '2024-01-20', method: 'virement', bank: 'Attijariwafa', amount: 51000, status: 'confirmed' },
  { id: 'REG-2024-002', client: 'Maroc Industries SA', invoice: 'FAC-2024-002', date: '2024-01-25', method: 'cheque', bank: 'CIH Bank', amount: 18000, status: 'pending' },
  { id: 'REG-2024-003', client: 'Tech Solutions SARL', invoice: 'FAC-2024-003', date: '2024-02-02', method: 'especes', bank: null, amount: 10500, status: 'confirmed' },
  { id: 'REG-2024-004', client: 'Commerce Plus', invoice: 'FAC-2024-004', date: '2024-02-06', method: 'effet', bank: 'BMCE', amount: 13200, status: 'pending' },
  { id: 'REG-2024-005', client: 'Groupe Fès Trading', invoice: 'FAC-2024-005', date: '2024-02-10', method: 'virement', bank: 'BCP', amount: 3840, status: 'rejected' },
]

const METHOD_MAP: Record<string, { label: string; cls: string }> = {
  virement: { label: 'Virement', cls: 'bg-blue-100 text-blue-700' },
  cheque: { label: 'Chèque', cls: 'bg-purple-100 text-purple-700' },
  especes: { label: 'Espèces', cls: 'bg-green-100 text-green-700' },
  effet: { label: 'Effet', cls: 'bg-orange-100 text-orange-700' },
}

const STATUS_MAP: Record<string, { label: string; cls: string }> = {
  pending: { label: 'En attente', cls: 'bg-yellow-100 text-yellow-700' },
  confirmed: { label: 'Confirmé', cls: 'bg-green-100 text-green-700' },
  rejected: { label: 'Rejeté', cls: 'bg-red-100 text-red-700' },
}

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

export default function PaymentsPage() {
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [limit, setLimit] = useState(25)
  const [search, setSearch] = useState('')
  const [methodFilter, setMethodFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const toggleSort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = PAYMENTS.filter(p =>
    (!search || p.client.toLowerCase().includes(search.toLowerCase()) || p.id.includes(search) || p.invoice.includes(search)) &&
    (!methodFilter || p.method === methodFilter) &&
    (!statusFilter || p.status === statusFilter)
  )

  const allSelected = filtered.length > 0 && filtered.every(p => selected.includes(p.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map(p => p.id)) }
  const toggleOne = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  const total = filtered.filter(p => p.status === 'confirmed').reduce((acc, p) => acc + p.amount, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/invoicing" className="hover:text-gray-700">Facturation</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Règlements</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Règlements clients</h1>
          <p className="text-gray-600 mt-1">Encaissé: {total.toLocaleString('fr-MA')} MAD</p>
        </div>
        <Link href="/invoicing/payments/new" className="inline-flex items-center gap-2 bg-invoicing-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-invoicing-dark transition-colors">
          <Plus className="w-4 h-4" />Nouveau règlement
        </Link>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-invoicing-light border border-invoicing-DEFAULT rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-invoicing-dark">{selected.length} sélectionné(s)</span>
          <button className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 ml-4"><Trash2 className="w-4 h-4" />Supprimer</button>
          <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-700"><Download className="w-4 h-4" />Exporter</button>
          <button className="ml-auto text-xs text-gray-500 hover:text-gray-700" onClick={() => setSelected([])}>Désélectionner</button>
        </div>
      )}

      <Card className="!p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="N° règlement, client, facture..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-invoicing-DEFAULT" />
          </div>
          <select value={methodFilter} onChange={e => setMethodFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Tous modes</option>
            {Object.entries(METHOD_MAP).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Tous statuts</option>
            {Object.entries(STATUS_MAP).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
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
                  <span className="text-xs font-semibold text-gray-600 uppercase">N° Règlement<SortIcon field="id" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Facture liée</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Mode / Banque</th>
                <th className="px-4 py-2.5 text-right group cursor-pointer select-none" onClick={() => toggleSort('amount')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Montant<SortIcon field="amount" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-4 py-2.5 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((pay) => {
                const m = METHOD_MAP[pay.method] || { label: pay.method, cls: 'bg-gray-100 text-gray-600' }
                const s = STATUS_MAP[pay.status] || { label: pay.status, cls: 'bg-gray-100 text-gray-600' }
                return (
                  <tr key={pay.id} className="group hover:bg-gray-50">
                    <td className="px-4 py-2.5"><input type="checkbox" checked={selected.includes(pay.id)} onChange={() => toggleOne(pay.id)} className="w-4 h-4 rounded border-gray-300" /></td>
                    <td className="px-4 py-2.5">
                      <p className="text-sm font-medium text-gray-900">{pay.id}</p>
                      <p className="text-xs text-gray-400">{new Date(pay.date).toLocaleDateString('fr-MA')}</p>
                    </td>
                    <td className="px-4 py-2.5 text-sm text-gray-900">{pay.client}</td>
                    <td className="px-4 py-2.5">
                      <Link href={`/invoicing/invoices/${pay.invoice}`} className="text-sm text-invoicing-DEFAULT hover:underline">{pay.invoice}</Link>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${m.cls}`}>{m.label}</span>
                      {pay.bank && <p className="text-xs text-gray-400 mt-0.5">{pay.bank}</p>}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <p className="text-sm font-medium text-gray-900">{pay.amount.toLocaleString('fr-MA')} MAD</p>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${s.cls}`}>{s.label}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/invoicing/payments/${pay.id}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Eye className="w-4 h-4" /></Link>
                        <Link href={`/invoicing/payments/${pay.id}/edit`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Edit className="w-4 h-4" /></Link>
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
            <p className="text-sm text-gray-500">{filtered.length} règlement(s)</p>
            <select value={limit} onChange={e => setLimit(Number(e.target.value))} className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none">
              <option value={25}>25 / page</option><option value={50}>50 / page</option><option value={100}>100 / page</option>
            </select>
          </div>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 disabled:opacity-40" disabled>Précédent</button>
            <button className="px-3 py-1.5 bg-invoicing-DEFAULT text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Suivant</button>
          </div>
        </div>
      </Card>
    </div>
  )
}
