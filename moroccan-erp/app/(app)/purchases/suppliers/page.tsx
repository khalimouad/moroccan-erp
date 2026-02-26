'use client'

import { useState } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Eye, Edit, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown, Building2 } from 'lucide-react'
import Link from 'next/link'

const SUPPLIERS = [
  { id: 'FRN-001', code: 'FRN-001', name: 'Atlas Fournitures SARL', ice: '001234567890123', rc: '12345/Casa', city: 'Casablanca', balance: -45000, lastOrder: '2024-01-15', active: true },
  { id: 'FRN-002', code: 'FRN-002', name: 'Maroc Matériaux SA', ice: '002345678901234', rc: '23456/Rabat', city: 'Rabat', balance: 0, lastOrder: '2024-01-20', active: true },
  { id: 'FRN-003', code: 'FRN-003', name: 'Tech Import SARL', ice: '003456789012345', rc: '34567/Casa', city: 'Casablanca', balance: -12500, lastOrder: '2024-02-01', active: true },
  { id: 'FRN-004', code: 'FRN-004', name: 'Solutions Pro', ice: '004567890123456', rc: '45678/Fès', city: 'Fès', balance: -8000, lastOrder: '2023-12-10', active: true },
  { id: 'FRN-005', code: 'FRN-005', name: 'Agadir Commerce', ice: '005678901234567', rc: '56789/Agadir', city: 'Agadir', balance: 5000, lastOrder: '2024-01-05', active: false },
]

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

export default function SuppliersPage() {
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [limit, setLimit] = useState(25)
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('')

  const toggleSort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = SUPPLIERS.filter(s =>
    (!search || s.name.toLowerCase().includes(search.toLowerCase()) || s.ice.includes(search) || s.city.toLowerCase().includes(search.toLowerCase())) &&
    (!activeFilter || String(s.active) === activeFilter)
  )

  const allSelected = filtered.length > 0 && filtered.every(s => selected.includes(s.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map(s => s.id)) }
  const toggleOne = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/purchases" className="hover:text-gray-700">Achats</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Fournisseurs</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Fournisseurs</h1>
          <p className="text-gray-600 mt-1">{SUPPLIERS.filter(s => s.active).length} actifs sur {SUPPLIERS.length}</p>
        </div>
        <Link href="/purchases/suppliers/new" className="inline-flex items-center gap-2 bg-purchases-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-purchases-dark transition-colors">
          <Plus className="w-4 h-4" />Nouveau fournisseur
        </Link>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-purchases-light border border-purchases-DEFAULT rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-purchases-dark">{selected.length} sélectionné(s)</span>
          <button className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 ml-4"><Trash2 className="w-4 h-4" />Supprimer</button>
          <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-700"><Download className="w-4 h-4" />Exporter</button>
          <button className="ml-auto text-xs text-gray-500 hover:text-gray-700" onClick={() => setSelected([])}>Désélectionner</button>
        </div>
      )}

      <Card className="!p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Nom, ICE, ville..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT" />
          </div>
          <select value={activeFilter} onChange={e => setActiveFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Tous</option>
            <option value="true">Actifs</option>
            <option value="false">Inactifs</option>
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
                  <span className="text-xs font-semibold text-gray-600 uppercase">Fournisseur<SortIcon field="name" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">ICE / RC</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Ville</th>
                <th className="px-4 py-2.5 text-right group cursor-pointer select-none" onClick={() => toggleSort('balance')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Solde<SortIcon field="balance" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Dernière cde.</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-4 py-2.5 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((sup) => (
                <tr key={sup.id} className="group hover:bg-gray-50">
                  <td className="px-4 py-2.5"><input type="checkbox" checked={selected.includes(sup.id)} onChange={() => toggleOne(sup.id)} className="w-4 h-4 rounded border-gray-300" /></td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-purchases-light rounded-lg flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-4 h-4 text-purchases-DEFAULT" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{sup.name}</p>
                        <p className="text-xs text-gray-400">{sup.code}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <p className="text-sm font-mono text-gray-900">{sup.ice}</p>
                    <p className="text-xs text-gray-400">{sup.rc}</p>
                  </td>
                  <td className="px-4 py-2.5 text-sm text-gray-900">{sup.city}</td>
                  <td className="px-4 py-2.5 text-right">
                    <p className={`text-sm font-medium ${sup.balance < 0 ? 'text-red-600' : sup.balance > 0 ? 'text-green-600' : 'text-gray-500'}`}>
                      {sup.balance < 0 ? '−' : sup.balance > 0 ? '+' : ''}{Math.abs(sup.balance).toLocaleString('fr-MA')} MAD
                    </p>
                    {sup.balance < 0 && <p className="text-xs text-red-400">Dû</p>}
                    {sup.balance > 0 && <p className="text-xs text-green-400">Avance</p>}
                  </td>
                  <td className="px-4 py-2.5">
                    <p className="text-sm text-gray-900">{new Date(sup.lastOrder).toLocaleDateString('fr-MA')}</p>
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${sup.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {sup.active ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/purchases/suppliers/${sup.id}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Eye className="w-4 h-4" /></Link>
                      <Link href={`/purchases/suppliers/${sup.id}/edit`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Edit className="w-4 h-4" /></Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <p className="text-sm text-gray-500">{filtered.length} fournisseur(s)</p>
            <select value={limit} onChange={e => setLimit(Number(e.target.value))} className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none">
              <option value={25}>25 / page</option><option value={50}>50 / page</option><option value={100}>100 / page</option>
            </select>
          </div>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 disabled:opacity-40" disabled>Précédent</button>
            <button className="px-3 py-1.5 bg-purchases-DEFAULT text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Suivant</button>
          </div>
        </div>
      </Card>
    </div>
  )
}
