'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Eye, Edit, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown, Users } from 'lucide-react'
import Link from 'next/link'
import type { Customer } from '@/types/entities'

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [limit, setLimit] = useState(25)
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('')

  useEffect(() => {
    const fetchCustomers = async () => {
      setLoading(true)
      try {
        const response = await fetch('/api/customers')
        if (!response.ok) throw new Error('Failed to fetch customers')
        const json = await response.json()
        setCustomers(json.data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load customers')
      } finally {
        setLoading(false)
      }
    }
    fetchCustomers()
  }, [])

  const toggleSort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = customers.filter(c =>
    (!search || c.name.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase()) || (c.ice && c.ice.includes(search)) || (c.city && c.city.toLowerCase().includes(search.toLowerCase()))) &&
    (!activeFilter || String(c.active) === activeFilter)
  )

  const allSelected = filtered.length > 0 && filtered.every(c => selected.includes(c.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map(c => c.id)) }
  const toggleOne = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        <span className="ml-3 text-gray-500">Chargement...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      </div>
    )
  }

  if (customers.length === 0 && !search && !activeFilter) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
            <p className="text-gray-600 mt-1">Gérer vos clients</p>
          </div>
        </div>
        <Card className="!p-12 text-center">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun client</h3>
          <p className="text-gray-500 mb-6">Commencez par créer votre premier client</p>
          <Link href="/customers/new" className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />Créer le premier client
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
          <p className="text-gray-600 mt-1">{customers.filter(c => c.active).length} actifs sur {customers.length}</p>
        </div>
        <Link href="/customers/new" className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />Nouveau client
        </Link>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-blue-50 border border-blue-600 rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-blue-900">{selected.length} sélectionné(s)</span>
          <button className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 ml-4"><Trash2 className="w-4 h-4" />Supprimer</button>
          <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-700"><Download className="w-4 h-4" />Exporter</button>
          <button className="ml-auto text-xs text-gray-500 hover:text-gray-700" onClick={() => setSelected([])}>Désélectionner</button>
        </div>
      )}

      <Card className="!p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Nom, code, ICE, ville..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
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
                  <span className="text-xs font-semibold text-gray-600 uppercase">Client<SortIcon field="name" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">ICE</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Contact</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Ville</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-4 py-2.5 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((customer) => (
                <tr key={customer.id} className="group hover:bg-gray-50">
                  <td className="px-4 py-2.5"><input type="checkbox" checked={selected.includes(customer.id)} onChange={() => toggleOne(customer.id)} className="w-4 h-4 rounded border-gray-300" /></td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Users className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{customer.name}</p>
                        <p className="text-xs text-gray-400">{customer.code}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <p className="text-sm font-mono text-gray-900">{customer.ice || '—'}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    {customer.email && <p className="text-sm text-gray-900">{customer.email}</p>}
                    {customer.phone && <p className="text-xs text-gray-400">{customer.phone}</p>}
                    {!customer.email && !customer.phone && <p className="text-sm text-gray-400">—</p>}
                  </td>
                  <td className="px-4 py-2.5 text-sm text-gray-900">{customer.city || '—'}</td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${customer.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {customer.active ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/customers/${customer.id}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Eye className="w-4 h-4" /></Link>
                      <Link href={`/customers/${customer.id}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Edit className="w-4 h-4" /></Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <p className="text-sm text-gray-500">{filtered.length} client(s)</p>
            <select value={limit} onChange={e => setLimit(Number(e.target.value))} className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none">
              <option value={25}>25 / page</option><option value={50}>50 / page</option><option value={100}>100 / page</option>
            </select>
          </div>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 disabled:opacity-40" disabled>Précédent</button>
            <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Suivant</button>
          </div>
        </div>
      </Card>
    </div>
  )
}
