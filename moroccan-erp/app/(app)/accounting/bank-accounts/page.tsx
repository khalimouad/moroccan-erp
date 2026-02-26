'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui'
import { Plus, Eye, Edit, CreditCard, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'

type BankAccount = { id: string; bank: string; account_number: string; rib: string; currency: string; balance: number; active: boolean }

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

export default function BankAccountsPage() {
  const router = useRouter()
  const [accounts, setAccounts] = useState<BankAccount[]>([])
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/accounting/bank-accounts')
      .then(r => r.json())
      .then(data => { setAccounts(data.data ?? []); setLoading(false) })
  }, [])

  const sort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const sorted = [...accounts].sort((a, b) => {
    if (!sortField) return 0
    const va = (a as Record<string, unknown>)[sortField]
    const vb = (b as Record<string, unknown>)[sortField]
    if (va === vb) return 0
    const cmp = (va ?? '') < (vb ?? '') ? -1 : 1
    return sortDir === 'asc' ? cmp : -cmp
  })

  const totalMAD = accounts.filter(a => a.currency === 'MAD').reduce((s, a) => s + a.balance, 0)
  const toggleSelect = (id: string) => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])
  const toggleAll = () => setSelected(selected.length === accounts.length ? [] : accounts.map(a => a.id))

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Comptes bancaires</h1>
          <p className="text-sm text-gray-500">Total MAD : <span className="font-medium text-accounting-DEFAULT">{totalMAD.toLocaleString('fr-MA')} MAD</span></p>
        </div>
        <Button onClick={() => router.push('/accounting/bank-accounts/new')} className="bg-accounting-DEFAULT hover:bg-accounting-dark">
          <Plus className="w-4 h-4 mr-2" /> Nouveau compte
        </Button>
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
                <input type="checkbox" checked={selected.length === accounts.length && accounts.length > 0}
                  onChange={toggleAll} className="w-4 h-4 rounded border-gray-300" />
              </th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600 group cursor-pointer" onClick={() => sort('bank')}>
                Banque <SortIcon field="bank" sortField={sortField} sortDir={sortDir} />
              </th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600">RIB</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600 group cursor-pointer" onClick={() => sort('currency')}>
                Devise <SortIcon field="currency" sortField={sortField} sortDir={sortDir} />
              </th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600 group cursor-pointer" onClick={() => sort('balance')}>
                Solde <SortIcon field="balance" sortField={sortField} sortDir={sortDir} />
              </th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600">Statut</th>
              <th className="w-20 px-4 py-2.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">Chargement...</td></tr>
            ) : sorted.map(account => (
              <tr key={account.id} className="group hover:bg-gray-50">
                <td className="px-4 py-2.5">
                  <input type="checkbox" checked={selected.includes(account.id)}
                    onChange={() => toggleSelect(account.id)} className="w-4 h-4 rounded border-gray-300" />
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-gray-400" />
                    <span className="font-medium text-gray-900">{account.bank}</span>
                  </div>
                  <div className="text-xs text-gray-400 ml-6">{account.account_number}</div>
                </td>
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{account.rib}</td>
                <td className="px-4 py-2.5">
                  <span className="text-xs font-medium px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-600">{account.currency}</span>
                </td>
                <td className="px-4 py-2.5 text-right font-semibold text-gray-900">
                  {account.balance.toLocaleString('fr-MA')}
                </td>
                <td className="px-4 py-2.5">
                  <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${account.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {account.active ? 'Actif' : 'Inactif'}
                  </span>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => router.push(`/accounting/bank-accounts/${account.id}`)}
                      className="p-1 rounded hover:bg-gray-200 text-gray-500 hover:text-gray-700">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => router.push(`/accounting/bank-accounts/${account.id}`)}
                      className="p-1 rounded hover:bg-gray-200 text-gray-500 hover:text-gray-700">
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
