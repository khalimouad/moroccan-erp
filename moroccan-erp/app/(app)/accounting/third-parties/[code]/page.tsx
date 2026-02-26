'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react'

type ThirdParty = {
  code: string; name: string; ice: string; rc: string; if_number: string
  type: string; city: string; address: string; phone: string; email: string
  balance: number; active: boolean
}

export default function ThirdPartyDetailPage() {
  const { code } = useParams()
  const router = useRouter()
  const [tp, setTp] = useState<ThirdParty | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/accounting/third-parties/${code}`)
      .then(r => r.json())
      .then(data => { setTp(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [code])

  const handleSubmit = async () => {
    if (!tp) return
    setSaving(true)
    await fetch(`/api/accounting/third-parties/${code}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tp),
    })
    setSaving(false)
    router.push('/accounting/third-parties')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce tiers ? Cette action est irréversible.')) return
    await fetch(`/api/accounting/third-parties/${code}`, { method: 'DELETE' })
    router.push('/accounting/third-parties')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!tp) return <div className="p-8 text-red-500">Tiers introuvable.</div>

  const typeLabels: Record<string, string> = { client: 'Client', supplier: 'Fournisseur', both: 'Client & Fournisseur' }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/accounting/third-parties')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{tp.name}</h1>
            <p className="text-sm text-gray-500">{tp.code} · {typeLabels[tp.type] ?? tp.type}</p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      {/* Balance card */}
      <div className={`rounded-lg p-4 flex items-center justify-between ${tp.balance >= 0 ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
        <div>
          <p className="text-sm text-gray-600">Solde courant</p>
          <p className={`text-2xl font-bold ${tp.balance >= 0 ? 'text-green-700' : 'text-red-700'}`}>
            {tp.balance >= 0 ? '+' : ''}{tp.balance.toLocaleString('fr-MA')} MAD
          </p>
        </div>
        {tp.balance >= 0
          ? <TrendingUp className="w-8 h-8 text-green-400" />
          : <TrendingDown className="w-8 h-8 text-red-400" />
        }
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-4">
          <h2 className="font-medium text-gray-900">Informations générales</h2>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Code</label>
            <Input value={tp.code} disabled className="bg-gray-50 text-gray-500 font-mono" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Raison sociale</label>
            <Input value={tp.name} onChange={e => setTp({ ...tp, name: e.target.value })} />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Type</label>
            <Select value={tp.type} onValueChange={v => setTp({ ...tp, type: v })}>
              <option value="client">Client</option>
              <option value="supplier">Fournisseur</option>
              <option value="both">Client & Fournisseur</option>
            </Select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">ICE</label>
            <Input value={tp.ice ?? ''} onChange={e => setTp({ ...tp, ice: e.target.value })} />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">RC</label>
            <Input value={tp.rc ?? ''} onChange={e => setTp({ ...tp, rc: e.target.value })} />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">IF</label>
            <Input value={tp.if_number ?? ''} onChange={e => setTp({ ...tp, if_number: e.target.value })} />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-4">
          <h2 className="font-medium text-gray-900">Coordonnées</h2>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Ville</label>
            <Input value={tp.city ?? ''} onChange={e => setTp({ ...tp, city: e.target.value })} />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Adresse</label>
            <Input value={tp.address ?? ''} onChange={e => setTp({ ...tp, address: e.target.value })} />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Téléphone</label>
            <Input value={tp.phone ?? ''} onChange={e => setTp({ ...tp, phone: e.target.value })} />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input type="email" value={tp.email ?? ''} onChange={e => setTp({ ...tp, email: e.target.value })} />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <input type="checkbox" id="active" checked={tp.active}
              onChange={e => setTp({ ...tp, active: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300" />
            <label htmlFor="active" className="text-sm text-gray-700">Tiers actif</label>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/accounting/third-parties')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
