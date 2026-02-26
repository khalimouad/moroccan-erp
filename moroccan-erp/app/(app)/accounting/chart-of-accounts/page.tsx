'use client'

import { useState } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Eye, Edit, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import Link from 'next/link'

const ACCOUNTS = [
  { number: '3111', nameFr: 'Marchandises', nameAr: 'بضائع', class: 3, classLabel: 'Stocks', parent: null, allowEntry: true },
  { number: '3121', nameFr: 'Matières premières', nameAr: 'مواد أولية', class: 3, classLabel: 'Stocks', parent: '312', allowEntry: true },
  { number: '3412', nameFr: 'Clients — Créances', nameAr: 'عملاء — حقوق', class: 3, classLabel: 'Stocks', parent: '341', allowEntry: true },
  { number: '4111', nameFr: 'Fournisseurs', nameAr: 'موردون', class: 4, classLabel: 'Tiers', parent: '411', allowEntry: true },
  { number: '4456', nameFr: 'État — TVA facturée', nameAr: 'الدولة — ضريبة على القيمة المضافة', class: 4, classLabel: 'Tiers', parent: '445', allowEntry: true },
  { number: '5141', nameFr: 'Banques (soldes débiteurs)', nameAr: 'بنوك (أرصدة مدينة)', class: 5, classLabel: 'Trésorerie', parent: '514', allowEntry: true },
  { number: '6111', nameFr: 'Achats de marchandises', nameAr: 'مشتريات بضائع', class: 6, classLabel: 'Charges', parent: '611', allowEntry: true },
  { number: '7111', nameFr: 'Ventes de marchandises', nameAr: 'مبيعات بضائع', class: 7, classLabel: 'Produits', parent: '711', allowEntry: true },
]

const CLASS_COLORS: Record<number, string> = {
  1: 'bg-blue-100 text-blue-700', 2: 'bg-indigo-100 text-indigo-700',
  3: 'bg-green-100 text-green-700', 4: 'bg-orange-100 text-orange-700',
  5: 'bg-teal-100 text-teal-700', 6: 'bg-red-100 text-red-700',
  7: 'bg-emerald-100 text-emerald-700', 8: 'bg-purple-100 text-purple-700',
  9: 'bg-gray-100 text-gray-700',
}

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

export default function ChartOfAccountsPage() {
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('number')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [limit, setLimit] = useState(25)
  const [search, setSearch] = useState('')
  const [classFilter, setClassFilter] = useState('')

  const toggleSort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = ACCOUNTS.filter(a =>
    (!search || a.number.includes(search) || a.nameFr.toLowerCase().includes(search.toLowerCase()) || a.nameAr.includes(search)) &&
    (!classFilter || String(a.class) === classFilter)
  )

  const allSelected = filtered.length > 0 && filtered.every(a => selected.includes(a.number))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map(a => a.number)) }
  const toggleOne = (num: string) => setSelected(s => s.includes(num) ? s.filter(x => x !== num) : [...s, num])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/accounting" className="hover:text-gray-700">Comptabilité</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Plan comptable</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Plan Comptable (CGNC)</h1>
        </div>
        <Link href="/accounting/chart-of-accounts/new" className="inline-flex items-center gap-2 bg-accounting-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-accounting-dark transition-colors">
          <Plus className="w-4 h-4" />Nouveau compte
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
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="N° compte, intitulé FR/AR..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accounting-DEFAULT" />
          </div>
          <select value={classFilter} onChange={e => setClassFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Toutes classes</option>
            {[1,2,3,4,5,6,7,8,9].map(c => <option key={c} value={String(c)}>Classe {c}</option>)}
          </select>
        </div>
      </Card>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2.5 w-8"><input type="checkbox" checked={allSelected} onChange={toggleAll} className="w-4 h-4 rounded border-gray-300" /></th>
                <th className="px-4 py-2.5 text-left group cursor-pointer select-none" onClick={() => toggleSort('number')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">N° Compte<SortIcon field="number" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Intitulé FR / AR</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Classe</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Compte parent</th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Saisie</th>
                <th className="px-4 py-2.5 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((account) => (
                <tr key={account.number} className="group hover:bg-gray-50">
                  <td className="px-4 py-2.5"><input type="checkbox" checked={selected.includes(account.number)} onChange={() => toggleOne(account.number)} className="w-4 h-4 rounded border-gray-300" /></td>
                  <td className="px-4 py-2.5">
                    <p className="text-sm font-mono font-medium text-gray-900">{account.number}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    <p className="text-sm text-gray-900">{account.nameFr}</p>
                    <p className="text-xs text-gray-400 text-right" dir="rtl">{account.nameAr}</p>
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${CLASS_COLORS[account.class] || 'bg-gray-100 text-gray-700'}`}>
                      Cl. {account.class} — {account.classLabel}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-sm text-gray-500 font-mono">{account.parent || '—'}</td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${account.allowEntry ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {account.allowEntry ? 'Oui' : 'Non'}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/accounting/chart-of-accounts/${account.number}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Eye className="w-4 h-4" /></Link>
                      <Link href={`/accounting/chart-of-accounts/${account.number}/edit`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Edit className="w-4 h-4" /></Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <p className="text-sm text-gray-500">{filtered.length} compte(s)</p>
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
