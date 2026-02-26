'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { AlertCircle, CheckCircle, Loader2, X } from 'lucide-react'

interface Journal {
  id: string
  code: string
  name: string
  type: string
}

interface AccountLookup {
  id: string
  account_number: string
  account_name: string
  account_name_ar?: string
}

interface EntryLine {
  id: string
  accountNumber: string
  accountUUID: string
  accountName: string
  accountError: boolean
  accountLoading: boolean
  thirdPartyId: string
  debit: number
  credit: number
  label: string
}

function emptyLine(id: string): EntryLine {
  return {
    id,
    accountNumber: '',
    accountUUID: '',
    accountName: '',
    accountError: false,
    accountLoading: false,
    thirdPartyId: '',
    debit: 0,
    credit: 0,
    label: '',
  }
}

export default function JournalEntryNewPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [journals, setJournals] = useState<Journal[]>([])
  const [journalsLoading, setJournalsLoading] = useState(true)

  const [entry, setEntry] = useState({
    number: '',
    date: new Date().toISOString().split('T')[0],
    journalId: '',
    reference: '',
    label: '',
  })

  const [lines, setLines] = useState<EntryLine[]>([
    emptyLine('1'),
    emptyLine('2'),
  ])

  useEffect(() => {
    fetch('/api/accounting/journals')
      .then(r => r.json())
      .then(json => {
        const list: Journal[] = json.data || []
        setJournals(list)
        if (list.length > 0) setEntry(e => ({ ...e, journalId: list[0].id }))
      })
      .finally(() => setJournalsLoading(false))
  }, [])

  const updateLine = (id: string, patch: Partial<EntryLine>) => {
    setLines(prev => prev.map(l => l.id === id ? { ...l, ...patch } : l))
  }

  const handleAccountBlur = async (lineId: string, number: string) => {
    if (!number.trim()) return
    updateLine(lineId, { accountLoading: true, accountError: false })
    try {
      const res = await fetch(`/api/accounting/accounts?number=${encodeURIComponent(number.trim())}`)
      const json = await res.json()
      const account: AccountLookup | undefined = json.data?.[0]
      if (account) {
        updateLine(lineId, {
          accountUUID: account.id,
          accountName: account.account_name,
          accountError: false,
          accountLoading: false,
        })
      } else {
        updateLine(lineId, {
          accountUUID: '',
          accountName: '',
          accountError: true,
          accountLoading: false,
        })
      }
    } catch {
      updateLine(lineId, { accountError: true, accountLoading: false })
    }
  }

  const addLine = () => {
    setLines(prev => [...prev, emptyLine(Date.now().toString())])
  }

  const removeLine = (id: string) => {
    if (lines.length > 2) setLines(prev => prev.filter(l => l.id !== id))
  }

  const totalDebit = lines.reduce((sum, l) => sum + l.debit, 0)
  const totalCredit = lines.reduce((sum, l) => sum + l.credit, 0)
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01

  const handleSubmit = async (status: 'draft' | 'post') => {
    if (!isBalanced && status === 'post') {
      alert('L\'écriture doit être équilibrée (Débit = Crédit)')
      return
    }
    const invalidAccounts = lines.filter(l => l.accountNumber && !l.accountUUID)
    if (invalidAccounts.length > 0) {
      alert('Certains comptes sont introuvables. Vérifiez les numéros de compte.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/accounting/entries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          number: entry.number,
          date: entry.date,
          journal_id: entry.journalId,
          reference: entry.reference || null,
          label: entry.label,
          status: status === 'post' ? 'posted' : 'draft',
          lines: lines.map(l => ({
            account_id: l.accountUUID,
            third_party_id: l.thirdPartyId || null,
            debit: l.debit,
            credit: l.credit,
            label: l.label,
          })),
        }),
      })
      if (!res.ok) {
        const { error } = await res.json()
        alert(error || 'Erreur lors de la création de l\'écriture')
        return
      }
      router.push('/accounting/entries')
    } catch {
      alert('Erreur réseau, veuillez réessayer')
    } finally {
      setLoading(false)
    }
  }

  const journalOptions = journals.map(j => ({ value: j.id, label: `${j.code} - ${j.name}` }))

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouvelle Écriture</h1>
          <p className="text-gray-600 mt-1">Écriture comptable manuelle</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>

      {/* Entry Info */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations écriture</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <Input
            label="N° Pièce"
            value={entry.number}
            onChange={(e) => setEntry({ ...entry, number: e.target.value })}
            required
          />
          <DatePicker
            label="Date"
            value={entry.date}
            onChange={(e) => setEntry({ ...entry, date: e.target.value })}
            required
          />
          {journalsLoading ? (
            <div className="flex items-end pb-2">
              <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
            </div>
          ) : (
            <Select
              label="Journal"
              value={entry.journalId}
              onChange={(e) => setEntry({ ...entry, journalId: e.target.value })}
              options={journalOptions}
            />
          )}
          <Input
            label="Référence"
            value={entry.reference}
            onChange={(e) => setEntry({ ...entry, reference: e.target.value })}
            placeholder="Optionnel"
          />
        </div>
        <div className="mt-4">
          <Input
            label="Libellé"
            value={entry.label}
            onChange={(e) => setEntry({ ...entry, label: e.target.value })}
            required
            placeholder="Description de l'écriture..."
          />
        </div>
      </Card>

      {/* Lines */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Lignes de l'écriture</h2>
          <Button variant="outline" size="sm" onClick={addLine}>+ Ajouter une ligne</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead>
              <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
                <th className="text-left pb-2 w-28">N° Compte</th>
                <th className="text-left pb-2">Libellé compte</th>
                <th className="text-left pb-2 w-36">Tiers</th>
                <th className="text-left pb-2">Libellé ligne</th>
                <th className="text-right pb-2 w-28">Débit</th>
                <th className="text-right pb-2 w-28">Crédit</th>
                <th className="w-8"></th>
              </tr>
            </thead>
            <tbody>
              {lines.map((line) => (
                <tr key={line.id} className="border-b border-gray-100">
                  {/* Account number */}
                  <td className="py-2 pr-2">
                    <input
                      type="text"
                      className={`w-full px-2 py-1.5 border rounded text-sm font-mono ${
                        line.accountError ? 'border-red-400 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="711100"
                      value={line.accountNumber}
                      onChange={(e) => updateLine(line.id, {
                        accountNumber: e.target.value,
                        accountUUID: '',
                        accountName: '',
                        accountError: false,
                      })}
                      onBlur={(e) => handleAccountBlur(line.id, e.target.value)}
                    />
                  </td>

                  {/* Account name (resolved) */}
                  <td className="py-2 pr-2 text-sm">
                    {line.accountLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
                    ) : line.accountError ? (
                      <span className="text-red-500 text-xs">Compte introuvable</span>
                    ) : line.accountName ? (
                      <span className="text-gray-700">{line.accountName}</span>
                    ) : (
                      <span className="text-gray-300 italic text-xs">—</span>
                    )}
                  </td>

                  {/* Third party */}
                  <td className="py-2 pr-2">
                    <input
                      type="text"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
                      placeholder="Optionnel"
                      value={line.thirdPartyId}
                      onChange={(e) => updateLine(line.id, { thirdPartyId: e.target.value })}
                    />
                  </td>

                  {/* Line label */}
                  <td className="py-2 pr-2">
                    <input
                      type="text"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
                      value={line.label}
                      onChange={(e) => updateLine(line.id, { label: e.target.value })}
                    />
                  </td>

                  {/* Debit */}
                  <td className="py-2 px-1">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm text-right"
                      value={line.debit || ''}
                      onChange={(e) => updateLine(line.id, { debit: parseFloat(e.target.value) || 0 })}
                    />
                  </td>

                  {/* Credit */}
                  <td className="py-2 px-1">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm text-right"
                      value={line.credit || ''}
                      onChange={(e) => updateLine(line.id, { credit: parseFloat(e.target.value) || 0 })}
                    />
                  </td>

                  {/* Remove */}
                  <td className="py-2 pl-1">
                    <button
                      className="text-gray-300 hover:text-red-500 disabled:invisible"
                      disabled={lines.length <= 2}
                      onClick={() => removeLine(line.id)}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-end items-center gap-8">
            <div className="text-right">
              <p className="text-sm text-gray-500">Total Débit</p>
              <p className="text-lg font-bold text-gray-900">
                {totalDebit.toLocaleString('fr-MA', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Total Crédit</p>
              <p className="text-lg font-bold text-gray-900">
                {totalCredit.toLocaleString('fr-MA', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              {isBalanced ? (
                <span className="flex items-center gap-1 text-green-600 font-medium">
                  <CheckCircle className="w-5 h-5" /> Équilibré
                </span>
              ) : (
                <span className="flex items-center gap-1 text-red-600 font-medium">
                  <AlertCircle className="w-5 h-5" />
                  Différence: {(totalDebit - totalCredit).toLocaleString('fr-MA', { minimumFractionDigits: 2 })}
                </span>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <Card>
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">
            ⚠ Une écriture validée ne peut plus être modifiée.
          </p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => handleSubmit('draft')} loading={loading}>
              Enregistrer brouillon
            </Button>
            <Button
              onClick={() => handleSubmit('post')}
              loading={loading}
              disabled={!isBalanced}
            >
              Valider l'écriture
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
