'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui'
import { ArrowLeft, FileText, List, Printer } from 'lucide-react'

type EntryLine = { id: string; account_number: string; account_name: string; label: string; debit: number; credit: number }
type Entry = {
  id: string; number: string; date: string; journal_code: string; journal_name: string
  label: string; status: string; fiscal_year: string; lines: EntryLine[]
  total_debit: number; total_credit: number
}

export default function EntryDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [entry, setEntry] = useState<Entry | null>(null)
  const [activeTab, setActiveTab] = useState('header')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/accounting/entries/${id}`)
      .then(r => r.json())
      .then(data => { setEntry(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!confirm('Supprimer cette écriture ? Cette action est irréversible.')) return
    await fetch(`/api/accounting/entries/${id}`, { method: 'DELETE' })
    router.push('/accounting/entries')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!entry) return <div className="p-8 text-red-500">Écriture introuvable.</div>

  const isPosted = entry.status === 'posted'
  const balanced = Math.abs(entry.total_debit - entry.total_credit) < 0.01

  const tabs = [
    { id: 'header', label: 'Écriture', icon: FileText },
    { id: 'lines', label: `Lignes (${entry.lines?.length ?? 0})`, icon: List },
  ]

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/accounting/entries')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{entry.number}</h1>
            <p className="text-sm text-gray-500">{entry.label}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="w-4 h-4 mr-1" /> Imprimer
          </Button>
          {!isPosted && (
            <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
          )}
        </div>
      </div>

      {isPosted && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 text-sm text-blue-700">
          Cette écriture est comptabilisée — elle ne peut pas être modifiée.
        </div>
      )}

      <div className="border-b border-gray-200">
        <nav className="flex gap-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-accounting-DEFAULT text-accounting-DEFAULT'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'header' && (
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-4">
            <h2 className="font-medium text-gray-900">Informations générales</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Numéro</dt>
                <dd className="font-medium text-gray-900">{entry.number}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Date</dt>
                <dd>{new Date(entry.date).toLocaleDateString('fr-MA')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Journal</dt>
                <dd><span className="bg-accounting-light text-accounting-DEFAULT text-xs font-medium px-1.5 py-0.5 rounded">{entry.journal_code}</span> {entry.journal_name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Exercice</dt>
                <dd>{entry.fiscal_year}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Libellé</dt>
                <dd className="text-right max-w-48">{entry.label}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Statut</dt>
                <dd>
                  <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${isPosted ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {isPosted ? 'Comptabilisé' : 'Brouillon'}
                  </span>
                </dd>
              </div>
            </dl>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-4">
            <h2 className="font-medium text-gray-900">Totaux</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Total débit</dt>
                <dd className="font-medium text-gray-900">{(entry.total_debit ?? 0).toLocaleString('fr-MA')} MAD</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Total crédit</dt>
                <dd className="font-medium text-gray-900">{(entry.total_credit ?? 0).toLocaleString('fr-MA')} MAD</dd>
              </div>
              <div className="flex justify-between border-t pt-3">
                <dt className="text-gray-500">Équilibre</dt>
                <dd>
                  <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${balanced ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {balanced ? 'Équilibrée' : 'Déséquilibrée'}
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {activeTab === 'lines' && (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-2.5 font-medium text-gray-600">Compte</th>
                <th className="text-left px-4 py-2.5 font-medium text-gray-600">Libellé</th>
                <th className="text-right px-4 py-2.5 font-medium text-gray-600">Débit</th>
                <th className="text-right px-4 py-2.5 font-medium text-gray-600">Crédit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(entry.lines ?? []).map(line => (
                <tr key={line.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2.5">
                    <div className="font-mono text-xs text-gray-600">{line.account_number}</div>
                    <div className="text-gray-900">{line.account_name}</div>
                  </td>
                  <td className="px-4 py-2.5 text-gray-600">{line.label}</td>
                  <td className="px-4 py-2.5 text-right font-medium text-gray-900">
                    {line.debit > 0 ? line.debit.toLocaleString('fr-MA') : ''}
                  </td>
                  <td className="px-4 py-2.5 text-right font-medium text-gray-900">
                    {line.credit > 0 ? line.credit.toLocaleString('fr-MA') : ''}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t-2 border-gray-300 bg-gray-50">
              <tr>
                <td colSpan={2} className="px-4 py-2.5 font-semibold text-gray-700">Total</td>
                <td className="px-4 py-2.5 text-right font-semibold text-gray-900">{(entry.total_debit ?? 0).toLocaleString('fr-MA')}</td>
                <td className="px-4 py-2.5 text-right font-semibold text-gray-900">{(entry.total_credit ?? 0).toLocaleString('fr-MA')}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  )
}
