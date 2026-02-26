'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, CreditCard } from 'lucide-react'

type BankAccount = {
  id: string; bank: string; account_number: string; rib: string
  currency: string; balance: number; active: boolean
}

export default function BankAccountDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [account, setAccount] = useState<BankAccount | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/accounting/bank-accounts/${id}`)
      .then(r => r.json())
      .then(data => { setAccount(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!account) return
    setSaving(true)
    await fetch(`/api/accounting/bank-accounts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(account),
    })
    setSaving(false)
    router.push('/accounting/bank-accounts')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce compte bancaire ? Cette action est irréversible.')) return
    await fetch(`/api/accounting/bank-accounts/${id}`, { method: 'DELETE' })
    router.push('/accounting/bank-accounts')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!account) return <div className="p-8 text-red-500">Compte bancaire introuvable.</div>

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/accounting/bank-accounts')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{account.bank}</h1>
            <p className="text-sm text-gray-500 font-mono">{account.rib}</p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      {/* Balance read-only card */}
      <div className="bg-accounting-light border border-accounting-DEFAULT/20 rounded-lg p-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">Solde actuel</p>
          <p className="text-2xl font-bold text-accounting-DEFAULT">
            {account.balance.toLocaleString('fr-MA')} {account.currency}
          </p>
        </div>
        <CreditCard className="w-8 h-8 text-accounting-DEFAULT/40" />
      </div>
      <p className="text-xs text-gray-400 -mt-4">Le solde est calculé automatiquement à partir des opérations bancaires.</p>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Banque</label>
          <Input value={account.bank} onChange={e => setAccount({ ...account, bank: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Numéro de compte</label>
          <Input value={account.account_number} onChange={e => setAccount({ ...account, account_number: e.target.value })} className="font-mono" />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">RIB</label>
          <Input value={account.rib} onChange={e => setAccount({ ...account, rib: e.target.value })} className="font-mono" />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Devise</label>
          <Select value={account.currency} onValueChange={v => setAccount({ ...account, currency: v })}>
            <option value="MAD">MAD — Dirham marocain</option>
            <option value="EUR">EUR — Euro</option>
            <option value="USD">USD — Dollar américain</option>
          </Select>
        </div>

        <div className="flex items-center gap-3">
          <input type="checkbox" id="active" checked={account.active}
            onChange={e => setAccount({ ...account, active: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300" />
          <label htmlFor="active" className="text-sm text-gray-700">Compte actif</label>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/accounting/bank-accounts')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
