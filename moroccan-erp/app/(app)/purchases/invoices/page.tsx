'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui'
import { Plus, Eye, Edit, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'

type PurchaseInvoice = {
  id: string; number: string; supplier: string; date: string; due_date: string
  amount_ht: number; tva: number; amount_ttc: number; paid_amount: number; status: string
}

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  paid: { label: 'Payée', color: 'bg-green-100 text-green-700' },
  pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-700' },
  overdue: { label: 'En retard', color: 'bg-red-100 text-red-700' },
  partial: { label: 'Partielle', color: 'bg-blue-100 text-blue-700' },
}

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

export default function PurchaseInvoicesPage() {
  const router = useRouter()
  const [invoices, setInvoices] = useState<PurchaseInvoice[]>([])
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [limit, setLimit] = useState(25)
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/purchases/invoices')
      .then(r => r.json())
      .then(data => { setInvoices(data.data ?? []); setLoading(false) })
  }, [])

  const sort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = invoices.filter(i => !statusFilter || i.status === statusFilter)
  const sorted = [...filtered].sort((a, b) => {
    if (!sortField) return 0
    const va = (a as Record<string, unknown>)[sortField]
    const vb = (b as Record<string, unknown>)[sortField]
    if (va === vb) return 0
    const cmp = (va ?? '') < (vb ?? '') ? -1 : 1
    return sortDir === 'asc' ? cmp : -cmp
  }).slice(0, limit)

  const toggleSelect = (id: string) => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])
  const toggleAll = () => setSelected(selected.length === sorted.length ? [] : sorted.map(i => i.id))

  const totalDue = invoices.filter(i => i.status !== 'paid').reduce((s, i) => s + (i.amount_ttc - i.paid_amount), 0)

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Factures d'achat</h1>
          <p className="text-sm text-gray-500">À régler : <span className="font-medium text-red-600">{totalDue.toLocaleString('fr-MA')} MAD</span></p>
        </div>
        <Button onClick={() => router.push('/purchases/invoices/new')} className="bg-purchases-DEFAULT hover:bg-purchases-dark">
          <Plus className="w-4 h-4 mr-2" /> Nouvelle facture
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT/30">
          <option value="">Tous les statuts</option>
          {Object.entries(STATUS_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 px-4 py-2.5 bg-gray-900 text-white rounded-lg text-sm">
          <span>{selected.length} sélectionné{selected.length > 1 ? 's' : ''}</span>
          <div className="flex-1" />
          <button className="hover:text-red-300 transition-colors">Supprimer</button>
          <button onClick={() => setSelected([])} className="text-gray-400 hover:text-white ml-2">✕</button>
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="w-10 px-4 py-2.5">
                <input type="checkbox" checked={selected.length === sorted.length && sorted.length > 0}
                  onChange={toggleAll} className="w-4 h-4 rounded border-gray-300" />
              </th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600 group cursor-pointer" onClick={() => sort('number')}>
                N° Facture <SortIcon field="number" sortField={sortField} sortDir={sortDir} />
              </th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600 group cursor-pointer" onClick={() => sort('supplier')}>
                Fournisseur <SortIcon field="supplier" sortField={sortField} sortDir={sortDir} />
              </th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600 group cursor-pointer" onClick={() => sort('due_date')}>
                Échéance <SortIcon field="due_date" sortField={sortField} sortDir={sortDir} />
              </th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600">HT</th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600">TTC</th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600">Réglé</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600">Statut</th>
              <th className="w-20 px-4 py-2.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={9} className="px-4 py-8 text-center text-gray-400">Chargement...</td></tr>
            ) : sorted.map(inv => {
              const statusInfo = STATUS_CONFIG[inv.status] ?? { label: inv.status, color: 'bg-gray-100 text-gray-600' }
              const daysOverdue = inv.status === 'overdue' ? Math.floor((Date.now() - new Date(inv.due_date).getTime()) / 86400000) : 0
              return (
                <tr key={inv.id} className="group hover:bg-gray-50">
                  <td className="px-4 py-2.5">
                    <input type="checkbox" checked={selected.includes(inv.id)}
                      onChange={() => toggleSelect(inv.id)} className="w-4 h-4 rounded border-gray-300" />
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="font-mono text-xs font-medium text-gray-900">{inv.number}</div>
                    <div className="text-xs text-gray-400">{new Date(inv.date).toLocaleDateString('fr-MA')}</div>
                  </td>
                  <td className="px-4 py-2.5 font-medium text-gray-900">{inv.supplier}</td>
                  <td className="px-4 py-2.5">
                    <div>{new Date(inv.due_date).toLocaleDateString('fr-MA')}</div>
                    {daysOverdue > 0 && (
                      <div className="text-xs text-red-500">{daysOverdue}j de retard</div>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-right text-gray-600">{inv.amount_ht.toLocaleString('fr-MA')}</td>
                  <td className="px-4 py-2.5 text-right font-medium text-gray-900">{inv.amount_ttc.toLocaleString('fr-MA')}</td>
                  <td className="px-4 py-2.5 text-right text-gray-600">{inv.paid_amount.toLocaleString('fr-MA')}</td>
                  <td className="px-4 py-2.5">
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${statusInfo.color}`}>{statusInfo.label}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => router.push(`/purchases/invoices/${inv.id}`)}
                        className="p-1 rounded hover:bg-gray-200 text-gray-500"><Eye className="w-4 h-4" /></button>
                      <button onClick={() => router.push(`/purchases/invoices/${inv.id}`)}
                        className="p-1 rounded hover:bg-gray-200 text-gray-500"><Edit className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50 text-sm text-gray-500">
          <span>{filtered.length} facture{filtered.length > 1 ? 's' : ''}</span>
          <div className="flex items-center gap-2">
            <span>Afficher</span>
            <select value={limit} onChange={e => setLimit(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-xs">
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
