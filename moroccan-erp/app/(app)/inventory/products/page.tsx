'use client'

import { useState } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Package, AlertTriangle, Eye, Edit, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import Link from 'next/link'

const PRODUCTS = [
  { sku: 'PRD-001', name: 'Produit Alpha', category: 'Catégorie A', unit: 'PCS', stock: 156, minStock: 20, priceHT: 375, vat: 20, status: 'active' },
  { sku: 'PRD-002', name: 'Produit Beta', category: 'Catégorie B', unit: 'KG', stock: 12, minStock: 25, priceHT: 100, vat: 20, status: 'low_stock' },
  { sku: 'PRD-003', name: 'Produit Gamma', category: 'Catégorie A', unit: 'L', stock: 89, minStock: 15, priceHT: 70.83, vat: 20, status: 'active' },
  { sku: 'PRD-004', name: 'Produit Delta', category: 'Catégorie C', unit: 'PCS', stock: 3, minStock: 10, priceHT: 208.33, vat: 14, status: 'low_stock' },
  { sku: 'PRD-005', name: 'Produit Epsilon', category: 'Catégorie B', unit: 'M', stock: 234, minStock: 50, priceHT: 62.5, vat: 20, status: 'active' },
  { sku: 'PRD-006', name: 'Produit Zeta', category: 'Catégorie A', unit: 'PCS', stock: 0, minStock: 30, priceHT: 266.67, vat: 20, status: 'out_of_stock' },
]

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

export default function ProductsPage() {
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [limit, setLimit] = useState(25)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const toggleSort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = PRODUCTS.filter(p =>
    (!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.includes(search)) &&
    (!categoryFilter || p.category === categoryFilter) &&
    (!statusFilter || p.status === statusFilter)
  )

  const allSelected = filtered.length > 0 && filtered.every(p => selected.includes(p.sku))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map(p => p.sku)) }
  const toggleOne = (sku: string) => setSelected(s => s.includes(sku) ? s.filter(x => x !== sku) : [...s, sku])

  const statusBadge = (status: string) => {
    const map: Record<string, string> = { active: 'bg-green-100 text-green-700', low_stock: 'bg-orange-100 text-orange-700', out_of_stock: 'bg-red-100 text-red-700' }
    const labels: Record<string, string> = { active: 'En stock', low_stock: 'Faible', out_of_stock: 'Rupture' }
    return <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${map[status] || 'bg-gray-100 text-gray-700'}`}>{labels[status] || status}</span>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/inventory" className="hover:text-gray-700">Stock</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Produits</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Produits</h1>
          <p className="text-gray-600 mt-1">Gestion des fiches produits</p>
        </div>
        <div className="flex gap-2">
          <Link href="/inventory/categories" className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50">Catégories</Link>
          <Link href="/inventory/products/new" className="inline-flex items-center gap-2 bg-inventory-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-inventory-dark transition-colors">
            <Plus className="w-4 h-4" />Nouveau produit
          </Link>
        </div>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-inventory-light border border-inventory-DEFAULT rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-inventory-dark">{selected.length} sélectionné(s)</span>
          <button className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 ml-4"><Trash2 className="w-4 h-4" />Supprimer</button>
          <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-700"><Download className="w-4 h-4" />Exporter</button>
          <button className="ml-auto text-xs text-gray-500 hover:text-gray-700" onClick={() => setSelected([])}>Désélectionner</button>
        </div>
      )}

      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher par SKU, nom..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT text-sm" />
          </div>
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Toutes catégories</option>
            <option value="Catégorie A">Catégorie A</option>
            <option value="Catégorie B">Catégorie B</option>
            <option value="Catégorie C">Catégorie C</option>
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Tous statuts</option>
            <option value="active">En stock</option>
            <option value="low_stock">Stock faible</option>
            <option value="out_of_stock">Rupture</option>
          </select>
        </div>
      </Card>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2.5 w-8">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll} className="w-4 h-4 rounded border-gray-300 text-inventory-DEFAULT" />
                </th>
                <th className="px-4 py-2.5 text-left group cursor-pointer select-none" onClick={() => toggleSort('name')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Produit / SKU<SortIcon field="name" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Catégorie</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Stock</th>
                <th className="px-4 py-2.5 text-right group cursor-pointer select-none" onClick={() => toggleSort('priceHT')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Prix HT / TTC<SortIcon field="priceHT" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">TVA</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-4 py-2.5 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((product) => {
                const priceTTC = product.priceHT * (1 + product.vat / 100)
                return (
                  <tr key={product.sku} className="group hover:bg-gray-50">
                    <td className="px-4 py-2.5">
                      <input type="checkbox" checked={selected.includes(product.sku)} onChange={() => toggleOne(product.sku)} className="w-4 h-4 rounded border-gray-300 text-inventory-DEFAULT" />
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-inventory-light rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package className="w-4 h-4 text-inventory-DEFAULT" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{product.name}</p>
                          <p className="text-xs text-gray-400">{product.sku} • {product.unit}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="text-xs font-medium px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-700">{product.category}</span>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <span className={`text-sm font-medium ${product.stock === 0 ? 'text-red-600' : product.stock <= product.minStock ? 'text-orange-600' : 'text-gray-900'}`}>
                          {product.stock}
                        </span>
                        {product.stock > 0 && product.stock <= product.minStock && <AlertTriangle className="w-3.5 h-3.5 text-orange-400" />}
                      </div>
                      <div className="w-20 h-1 bg-gray-200 rounded-full mx-auto mt-1">
                        <div className={`h-full rounded-full ${product.stock === 0 ? 'bg-red-400' : product.stock <= product.minStock ? 'bg-orange-400' : 'bg-green-400'}`}
                          style={{ width: `${Math.min(100, product.minStock > 0 ? (product.stock / (product.minStock * 3)) * 100 : 0)}%` }} />
                      </div>
                      <p className="text-xs text-gray-400">Min: {product.minStock}</p>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <p className="text-sm font-medium text-gray-900">{product.priceHT.toLocaleString('fr-MA', { minimumFractionDigits: 2 })} HT</p>
                      <p className="text-xs text-gray-400">{priceTTC.toLocaleString('fr-MA', { minimumFractionDigits: 2 })} TTC</p>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className="text-xs font-medium px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700">{product.vat}%</span>
                    </td>
                    <td className="px-4 py-2.5 text-center">{statusBadge(product.status)}</td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/inventory/products/${product.sku}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Eye className="w-4 h-4" /></Link>
                        <Link href={`/inventory/products/${product.sku}/edit`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Edit className="w-4 h-4" /></Link>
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
            <p className="text-sm text-gray-500">{filtered.length} produit(s)</p>
            <select value={limit} onChange={e => setLimit(Number(e.target.value))} className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none">
              <option value={25}>25 / page</option>
              <option value={50}>50 / page</option>
              <option value={100}>100 / page</option>
            </select>
          </div>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 disabled:opacity-40" disabled>Précédent</button>
            <button className="px-3 py-1.5 bg-inventory-DEFAULT text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Suivant</button>
          </div>
        </div>
      </Card>
    </div>
  )
}
