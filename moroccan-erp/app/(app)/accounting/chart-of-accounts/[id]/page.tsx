'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

type Account = {
  id: string; account_number: string; name: string; name_ar: string
  type: string; parent_account: string; allow_entry: boolean; active: boolean
}

export default function AccountDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [account, setAccount] = useState<Account | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/accounting/accounts/${id}`)
      .then(r => r.json())
      .then(data => { setAccount(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!account) return
    setSaving(true)
    await fetch(`/api/accounting/accounts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(account),
    })
    setSaving(false)
    router.push('/accounting/chart-of-accounts')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce compte ? Cette action est irréversible.')) return
    await fetch(`/api/accounting/accounts/${id}`, { method: 'DELETE' })
    router.push('/accounting/chart-of-accounts')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!account) return <div className="p-8 text-red-500">Compte introuvable.</div>

  const classNum = parseInt(account.account_number?.[0] ?? '0')
  const classLabels: Record<number, { label: string; color: string }> = {
    1: { label: 'Classe 1 — Capitaux', color: 'bg-blue-100 text-blue-700' },
    2: { label: 'Classe 2 — Immobilisations', color: 'bg-purple-100 text-purple-700' },
    3: { label: 'Classe 3 — Stocks', color: 'bg-amber-100 text-amber-700' },
    4: { label: 'Classe 4 — Tiers', color: 'bg-green-100 text-green-700' },
    5: { label: 'Classe 5 — Financiers', color: 'bg-cyan-100 text-cyan-700' },
    6: { label: 'Classe 6 — Charges', color: 'bg-red-100 text-red-700' },
    7: { label: 'Classe 7 — Produits', color: 'bg-emerald-100 text-emerald-700' },
  }
  const cls = classLabels[classNum]

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/accounting/chart-of-accounts')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Compte {account.account_number}</h1>
            <p className="text-sm text-gray-500">{account.name}</p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Numéro de compte</label>
          <div className="flex items-center gap-2">
            <Input value={account.account_number} disabled className="font-mono bg-gray-50 text-gray-500" />
            {cls && <span className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${cls.color}`}>{cls.label}</span>}
          </div>
          <p className="text-xs text-gray-400">Le numéro de compte ne peut pas être modifié.</p>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Intitulé (français)</label>
          <Input value={account.name} onChange={e => setAccount({ ...account, name: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Intitulé (arabe)</label>
          <Input
            value={account.name_ar}
            onChange={e => setAccount({ ...account, name_ar: e.target.value })}
            dir="rtl"
            className="text-right"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Compte parent</label>
          <Input value={account.parent_account ?? ''} onChange={e => setAccount({ ...account, parent_account: e.target.value })} />
        </div>

        <div className="flex items-center gap-3 pt-1">
          <input
            type="checkbox"
            id="allow_entry"
            checked={account.allow_entry}
            onChange={e => setAccount({ ...account, allow_entry: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300"
          />
          <label htmlFor="allow_entry" className="text-sm text-gray-700">Autoriser la saisie sur ce compte</label>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="active"
            checked={account.active}
            onChange={e => setAccount({ ...account, active: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300"
          />
          <label htmlFor="active" className="text-sm text-gray-700">Compte actif</label>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/accounting/chart-of-accounts')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
