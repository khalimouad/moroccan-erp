'use client'

import { useState } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Eye, Edit, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown, Users } from 'lucide-react'
import Link from 'next/link'

const THIRD_PARTIES = [
  { code: 'CL-001', name: 'Société Atlas SARL', ice: '001234567890123', type: 'client', city: 'Casablanca', balance: 51000, phone: '+212 5 22 12 34 56' },
  { code: 'CL-002', name: 'Maroc Industries SA', ice: '002345678901234', type: 'client', city: 'Rabat', balance: 18000, phone: '+212 5 37 23 45 67' },
  { code: 'FRN-001', name: 'Atlas Fournitures SARL', ice: '003456789012345', type: 'supplier', city: 'Casablanca', balance: -45000, phone: '+212 5 22 34 56 78' },
  { code: 'FRN-002', name: 'Tech Import SARL', ice: '004567890123456', type: 'supplier', city: 'Casablanca', balance: -12500, phone: '+212 5 22 45 67 89' },
  { code: 'TP-001', name: 'Solutions Plus SARL', ice: '005678901234567', type: 'both', city: 'Marrakech', balance: 5000, phone: '+212 5 24 56 78 90' },
  { code: 'CL-003', name: 'Commerce Fès SA', ice: '006789012345678', type: 'client', city: 'Fès', balance: 3840, phone: '+212 5 35 67 89 01' },
]

const TYPE_MAP: Record<string, { label: string; cls: string }> = {
  client: { label: 'Client', cls: 'bg-blue-100 text-blue-700' },
  supplier: { label: 'Fournisseur', cls: 'bg-purple-100 text-purple-700' },
  both: { label: 'Client/Fourn.', cls: 'bg-orange-100 text-orange-700' },
}

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

export default function ThirdPartiesPage() {
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [limit, setLimit] = useState(25)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')

  const toggleSort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = THIRD_PARTIES.filter(t =>
    (!search || t.name.toLowerCase().includes(search.toLowerCase()) || t.code.includes(search) || t.ice.includes(search)) &&
    (!typeFilter || t.type === typeFilter)
  )

  const allSelected = filtered.length > 0 && filtered.every(t => selected.includes(t.code))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map(t => t.code)) }
  const toggleOne = (code: string) => setSelected(s => s.includes(code) ? s.filter(x => x !== code) : [...s, code])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/accounting" className="hover:text-gray-700">Comptabilité</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Tiers</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Tiers</h1>
          <p className="text-gray-600 mt-1">Clients, fournisseurs et tiers mixtes</p>
        </div>
        <Link href="/accounting/third-parties/new" className="inline-flex items-center gap-2 bg-accounting-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-accounting-dark transition-colors">
          <Plus className="w-4 h-4" />Nouveau tiers
        </Link>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-accounting-light border border-accounting-DEFAULT rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-accounting-dark">{selected.length} sélectionné(s)</span>
          <button className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 ml-4"><Trash2 className="w-4 h-4" />Supprimer</button>
          <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-700"><Download className="w-4 h-4" />Exporter</button>
          <button className="ml-auto text-xs text-gray-500 hover:text-gray-700" onClick={() => setSelected([])}>Désélectionner</button>
        </div>
      )}

      <Card className="!p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Code, nom, ICE..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accounting-DEFAULT" />
          </div>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Tous types</option>
            <option value="client">Clients</option>
            <option value="supplier">Fournisseurs</option>
            <option value="both">Mixtes</option>
          </select>
        </div>
      </Card>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2.5 w-8"><input type="checkbox" checked={allSelected} onChange={toggleAll} className="w-4 h-4 rounded border-gray-300" /></th>
                <th className="px-4 py-2.5 text-left group cursor-pointer select-none" onClick={() => toggleSort('name')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Tiers<SortIcon field="name" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">ICE</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Type</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Ville</th>
                <th className="px-4 py-2.5 text-right group cursor-pointer select-none" onClick={() => toggleSort('balance')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Solde<SortIcon field="balance" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((tp) => {
                const t = TYPE_MAP[tp.type] || { label: tp.type, cls: 'bg-gray-100 text-gray-600' }
                return (
                  <tr key={tp.code} className="group hover:bg-gray-50">
                    <td className="px-4 py-2.5"><input type="checkbox" checked={selected.includes(tp.code)} onChange={() => toggleOne(tp.code)} className="w-4 h-4 rounded border-gray-300" /></td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-accounting-light rounded-lg flex items-center justify-center flex-shrink-0">
                          <Users className="w-4 h-4 text-accounting-DEFAULT" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{tp.name}</p>
                          <p className="text-xs text-gray-400">{tp.code} • {tp.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-sm font-mono text-gray-900">{tp.ice}</td>
                    <td className="px-4 py-2.5 text-center">
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${t.cls}`}>{t.label}</span>
                    </td>
                    <td className="px-4 py-2.5 text-sm text-gray-900">{tp.city}</td>
                    <td className="px-4 py-2.5 text-right">
                      <p className={`text-sm font-medium ${tp.balance < 0 ? 'text-red-600' : tp.balance > 0 ? 'text-green-600' : 'text-gray-500'}`}>
                        {tp.balance < 0 ? '−' : tp.balance > 0 ? '+' : ''}{Math.abs(tp.balance).toLocaleString('fr-MA')} MAD
                      </p>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/accounting/third-parties/${tp.code}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Eye className="w-4 h-4" /></Link>
                        <Link href={`/accounting/third-parties/${tp.code}/edit`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Edit className="w-4 h-4" /></Link>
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
            <p className="text-sm text-gray-500">{filtered.length} tiers</p>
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
