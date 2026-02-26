'use client'

import { useState } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Eye, Edit, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown, FileText } from 'lucide-react'
import Link from 'next/link'

const INVOICES = [
  { id: 'FAC-2024-001', client: 'Société Atlas SARL', clientCity: 'Casablanca', date: '2024-01-15', dueDate: '2024-02-14', amountHT: 42500, tva: 8500, amountTTC: 51000, paid: 51000, status: 'paid' },
  { id: 'FAC-2024-002', client: 'Maroc Industries SA', clientCity: 'Rabat', date: '2024-01-20', dueDate: '2024-02-19', amountHT: 15000, tva: 3000, amountTTC: 18000, paid: 0, status: 'overdue' },
  { id: 'FAC-2024-003', client: 'Tech Solutions SARL', clientCity: 'Casablanca', date: '2024-02-01', dueDate: '2024-03-02', amountHT: 8750, tva: 1750, amountTTC: 10500, paid: 0, status: 'pending' },
  { id: 'FAC-2024-004', client: 'Commerce Plus', clientCity: 'Marrakech', date: '2024-02-05', dueDate: '2024-03-06', amountHT: 22000, tva: 4400, amountTTC: 26400, paid: 13200, status: 'partial' },
  { id: 'FAC-2024-005', client: 'Groupe Fès Trading', clientCity: 'Fès', date: '2024-02-10', dueDate: '2024-03-11', amountHT: 3200, tva: 640, amountTTC: 3840, paid: 0, status: 'draft' },
]

const STATUS_MAP: Record<string, { label: string; cls: string }> = {
  draft: { label: 'Brouillon', cls: 'bg-gray-100 text-gray-600' },
  pending: { label: 'En attente', cls: 'bg-blue-100 text-blue-700' },
  paid: { label: 'Payée', cls: 'bg-green-100 text-green-700' },
  overdue: { label: 'En retard', cls: 'bg-red-100 text-red-700' },
  partial: { label: 'Partiel', cls: 'bg-orange-100 text-orange-700' },
  cancelled: { label: 'Annulée', cls: 'bg-gray-100 text-gray-400' },
}

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

function daysOverdue(dueDate: string) {
  return Math.max(0, Math.floor((new Date().getTime() - new Date(dueDate).getTime()) / 86400000))
}

export default function InvoicesPage() {
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [limit, setLimit] = useState(25)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const toggleSort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = INVOICES.filter(i =>
    (!search || i.client.toLowerCase().includes(search.toLowerCase()) || i.id.includes(search)) &&
    (!statusFilter || i.status === statusFilter)
  )

  const allSelected = filtered.length > 0 && filtered.every(i => selected.includes(i.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map(i => i.id)) }
  const toggleOne = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/invoicing" className="hover:text-gray-700">Facturation</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Factures</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Factures clients</h1>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50"><Download className="w-4 h-4" />Exporter</button>
          <Link href="/invoicing/invoices/new" className="inline-flex items-center gap-2 bg-invoicing-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-invoicing-dark transition-colors">
            <Plus className="w-4 h-4" />Nouvelle facture
          </Link>
        </div>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-invoicing-light border border-invoicing-DEFAULT rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-invoicing-dark">{selected.length} sélectionnée(s)</span>
          <button className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 ml-4"><Trash2 className="w-4 h-4" />Supprimer</button>
          <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-700"><Download className="w-4 h-4" />Exporter PDF</button>
          <button className="ml-auto text-xs text-gray-500 hover:text-gray-700" onClick={() => setSelected([])}>Désélectionner</button>
        </div>
      )}

      <Card className="!p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Numéro, client..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-invoicing-DEFAULT" />
          </div>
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
                  <span className="text-xs font-semibold text-gray-600 uppercase">Facture<SortIcon field="id" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-4 py-2.5 text-right group cursor-pointer select-none" onClick={() => toggleSort('amountTTC')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">HT / TVA / TTC<SortIcon field="amountTTC" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-center group cursor-pointer select-none" onClick={() => toggleSort('dueDate')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Échéance<SortIcon field="dueDate" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Paiement</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-4 py-2.5 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((inv) => {
                const s = STATUS_MAP[inv.status] || { label: inv.status, cls: 'bg-gray-100 text-gray-600' }
                const overdue = daysOverdue(inv.dueDate)
                const paidPct = inv.amountTTC > 0 ? Math.round((inv.paid / inv.amountTTC) * 100) : 0
                return (
                  <tr key={inv.id} className="group hover:bg-gray-50">
                    <td className="px-4 py-2.5"><input type="checkbox" checked={selected.includes(inv.id)} onChange={() => toggleOne(inv.id)} className="w-4 h-4 rounded border-gray-300" /></td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-invoicing-DEFAULT flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{inv.id}</p>
                          <p className="text-xs text-gray-400">{new Date(inv.date).toLocaleDateString('fr-MA')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <p className="text-sm text-gray-900">{inv.client}</p>
                      <p className="text-xs text-gray-400">{inv.clientCity}</p>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <p className="text-sm font-medium text-gray-900">{inv.amountHT.toLocaleString('fr-MA')} HT</p>
                      <p className="text-xs text-gray-400">{inv.tva.toLocaleString('fr-MA')} TVA • {inv.amountTTC.toLocaleString('fr-MA')} TTC</p>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <p className="text-sm text-gray-900">{new Date(inv.dueDate).toLocaleDateString('fr-MA')}</p>
                      {overdue > 0 && inv.status !== 'paid' && <p className="text-xs text-red-500">+{overdue}j retard</p>}
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <div className="w-20 mx-auto">
                        <div className="w-full h-1.5 bg-gray-200 rounded-full">
                          <div className={`h-full rounded-full ${paidPct === 100 ? 'bg-green-500' : paidPct > 0 ? 'bg-orange-400' : 'bg-gray-300'}`} style={{ width: `${paidPct}%` }} />
                        </div>
                        <p className="text-xs text-gray-400 mt-0.5">{paidPct}%</p>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${s.cls}`}>{s.label}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/invoicing/invoices/${inv.id}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Eye className="w-4 h-4" /></Link>
                        <Link href={`/invoicing/invoices/${inv.id}/edit`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Edit className="w-4 h-4" /></Link>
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
            <p className="text-sm text-gray-500">{filtered.length} facture(s)</p>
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
