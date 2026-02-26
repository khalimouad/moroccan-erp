'use client'

import { useState } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Eye, Edit, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown, ShoppingCart } from 'lucide-react'
import Link from 'next/link'

const ORDERS = [
  { id: 'CMD-2024-001', ref: 'BC-001', customer: 'Société Atlas SARL', city: 'Casablanca', date: '2024-01-15', lineCount: 5, amountHT: 42500, amountTTC: 51000, status: 'delivered' },
  { id: 'CMD-2024-002', ref: 'BC-002', customer: 'Maroc Industries SA', city: 'Rabat', date: '2024-01-20', lineCount: 3, amountHT: 15000, amountTTC: 18000, status: 'shipped' },
  { id: 'CMD-2024-003', ref: 'BC-003', customer: 'Tech Solutions SARL', city: 'Casablanca', date: '2024-02-01', lineCount: 8, amountHT: 8750, amountTTC: 10500, status: 'processing' },
  { id: 'CMD-2024-004', ref: 'BC-004', customer: 'Commerce Plus', city: 'Marrakech', date: '2024-02-05', lineCount: 2, amountHT: 22000, amountTTC: 26400, status: 'confirmed' },
  { id: 'CMD-2024-005', ref: 'BC-005', customer: 'Groupe Fès Trading', city: 'Fès', date: '2024-02-10', lineCount: 1, amountHT: 3200, amountTTC: 3840, status: 'draft' },
]

const STATUS_MAP: Record<string, { label: string; cls: string }> = {
  draft: { label: 'Brouillon', cls: 'bg-gray-100 text-gray-600' },
  processing: { label: 'En traitement', cls: 'bg-blue-100 text-blue-700' },
  confirmed: { label: 'Confirmé', cls: 'bg-indigo-100 text-indigo-700' },
  shipped: { label: 'Expédié', cls: 'bg-orange-100 text-orange-700' },
  delivered: { label: 'Livré', cls: 'bg-green-100 text-green-700' },
  cancelled: { label: 'Annulé', cls: 'bg-red-100 text-red-700' },
}

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

export default function OrdersPage() {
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

  const filtered = ORDERS.filter(o =>
    (!search || o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search) || o.ref.includes(search)) &&
    (!statusFilter || o.status === statusFilter)
  )

  const allSelected = filtered.length > 0 && filtered.every(o => selected.includes(o.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map(o => o.id)) }
  const toggleOne = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/sales" className="hover:text-gray-700">Ventes</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Commandes</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Commandes clients</h1>
        </div>
        <Link href="/sales/orders/new" className="inline-flex items-center gap-2 bg-sales-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-sales-dark transition-colors">
          <Plus className="w-4 h-4" />Nouvelle commande
        </Link>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-sales-light border border-sales-DEFAULT rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-sales-dark">{selected.length} sélectionnée(s)</span>
          <button className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 ml-4"><Trash2 className="w-4 h-4" />Supprimer</button>
          <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-700"><Download className="w-4 h-4" />Exporter</button>
          <button className="ml-auto text-xs text-gray-500 hover:text-gray-700" onClick={() => setSelected([])}>Désélectionner</button>
        </div>
      )}

      <Card className="!p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="N° commande, client, référence..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT" />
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
                  <span className="text-xs font-semibold text-gray-600 uppercase">Commande / Réf<SortIcon field="id" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Client / Ville</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Lignes</th>
                <th className="px-4 py-2.5 text-right group cursor-pointer select-none" onClick={() => toggleSort('amountTTC')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Montant<SortIcon field="amountTTC" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-4 py-2.5 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((order) => {
                const s = STATUS_MAP[order.status] || { label: order.status, cls: 'bg-gray-100 text-gray-600' }
                return (
                  <tr key={order.id} className="group hover:bg-gray-50">
                    <td className="px-4 py-2.5"><input type="checkbox" checked={selected.includes(order.id)} onChange={() => toggleOne(order.id)} className="w-4 h-4 rounded border-gray-300" /></td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <ShoppingCart className="w-4 h-4 text-sales-DEFAULT flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{order.id}</p>
                          <p className="text-xs text-gray-400">{order.ref} • {new Date(order.date).toLocaleDateString('fr-MA')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <p className="text-sm text-gray-900">{order.customer}</p>
                      <p className="text-xs text-gray-400">{order.city}</p>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className="text-xs font-medium px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-700">{order.lineCount} ligne{order.lineCount > 1 ? 's' : ''}</span>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <p className="text-sm font-medium text-gray-900">{order.amountHT.toLocaleString('fr-MA')} HT</p>
                      <p className="text-xs text-gray-400">{order.amountTTC.toLocaleString('fr-MA')} TTC</p>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${s.cls}`}>{s.label}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/sales/orders/${order.id}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Eye className="w-4 h-4" /></Link>
                        <Link href={`/sales/orders/${order.id}/edit`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Edit className="w-4 h-4" /></Link>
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
            <p className="text-sm text-gray-500">{filtered.length} commande(s)</p>
            <select value={limit} onChange={e => setLimit(Number(e.target.value))} className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none">
              <option value={25}>25 / page</option><option value={50}>50 / page</option><option value={100}>100 / page</option>
            </select>
          </div>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 disabled:opacity-40" disabled>Précédent</button>
            <button className="px-3 py-1.5 bg-sales-DEFAULT text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Suivant</button>
          </div>
        </div>
      </Card>
    </div>
  )
}
