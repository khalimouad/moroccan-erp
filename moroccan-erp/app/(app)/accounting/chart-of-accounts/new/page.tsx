'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

const CLASS_LABELS: Record<string, { label: string; color: string }> = {
  '1': { label: 'Classe 1 — Capitaux', color: 'bg-blue-100 text-blue-700' },
  '2': { label: 'Classe 2 — Immobilisations', color: 'bg-purple-100 text-purple-700' },
  '3': { label: 'Classe 3 — Stocks', color: 'bg-amber-100 text-amber-700' },
  '4': { label: 'Classe 4 — Tiers', color: 'bg-green-100 text-green-700' },
  '5': { label: 'Classe 5 — Financiers', color: 'bg-cyan-100 text-cyan-700' },
  '6': { label: 'Classe 6 — Charges', color: 'bg-red-100 text-red-700' },
  '7': { label: 'Classe 7 — Produits', color: 'bg-emerald-100 text-emerald-700' },
}

export default function NewAccountPage() {
  const router = useRouter()
  const [account, setAccount] = useState({ account_number: '', name: '', name_ar: '', parent_account: '', allow_entry: true, active: true })
  const [saving, setSaving] = useState(false)

  const handleSubmit = async () => {
    if (!account.account_number || !account.name) return
    setSaving(true)
    await fetch('/api/accounting/accounts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(account),
    })
    setSaving(false)
    router.push('/accounting/chart-of-accounts')
  }

  const cls = CLASS_LABELS[account.account_number[0]]

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/accounting/chart-of-accounts')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Nouveau compte</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Numéro de compte <span className="text-red-500">*</span></label>
          <div className="flex items-center gap-2">
            <Input
              value={account.account_number}
              onChange={e => setAccount({ ...account, account_number: e.target.value.replace(/\D/g, '') })}
              placeholder="Ex : 61110"
              className="font-mono"
            />
            {cls && <span className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${cls.color}`}>{cls.label}</span>}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Intitulé (français) <span className="text-red-500">*</span></label>
          <Input value={account.name} onChange={e => setAccount({ ...account, name: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Intitulé (arabe)</label>
          <Input value={account.name_ar} onChange={e => setAccount({ ...account, name_ar: e.target.value })}
            dir="rtl" className="text-right" />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Compte parent</label>
          <Input value={account.parent_account} onChange={e => setAccount({ ...account, parent_account: e.target.value })}
            placeholder="Numéro de compte parent" className="font-mono" />
        </div>

        <div className="flex items-center gap-3">
          <input type="checkbox" id="allow_entry" checked={account.allow_entry}
            onChange={e => setAccount({ ...account, allow_entry: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300" />
          <label htmlFor="allow_entry" className="text-sm text-gray-700">Autoriser la saisie sur ce compte</label>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/accounting/chart-of-accounts')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving || !account.account_number || !account.name}>
          {saving ? 'Création...' : 'Créer le compte'}
        </Button>
      </div>
    </div>
  )
}
