'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

type Contract = {
  id: string; employee_id: string; employee_name: string; type: string
  start_date: string; end_date: string | null; gross_salary: number
  trial_period_months: number; status: string; conditions: string
}

export default function ContractDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [contract, setContract] = useState<Contract | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/hr/contracts/${id}`)
      .then(r => r.json())
      .then(data => { setContract(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!contract) return
    setSaving(true)
    await fetch(`/api/hr/contracts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contract),
    })
    setSaving(false)
    router.push('/hr/contracts')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce contrat ?')) return
    await fetch(`/api/hr/contracts/${id}`, { method: 'DELETE' })
    router.push('/hr/contracts')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!contract) return <div className="p-8 text-red-500">Contrat introuvable.</div>

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/hr/contracts')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Contrat {contract.type}</h1>
            <p className="text-sm text-gray-500">{contract.employee_name}</p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Employé</label>
          <Input value={contract.employee_name} disabled className="bg-gray-50 text-gray-500" />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Type de contrat</label>
          <Select value={contract.type} onValueChange={v => setContract({ ...contract, type: v })}>
            <option value="CDI">CDI — Contrat à durée indéterminée</option>
            <option value="CDD">CDD — Contrat à durée déterminée</option>
            <option value="Stage">Stage</option>
            <option value="Interim">Intérim</option>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de début</label>
            <Input type="date" value={contract.start_date}
              onChange={e => setContract({ ...contract, start_date: e.target.value })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de fin</label>
            <Input type="date" value={contract.end_date ?? ''}
              onChange={e => setContract({ ...contract, end_date: e.target.value || null })}
              disabled={contract.type === 'CDI'}
              placeholder={contract.type === 'CDI' ? 'Non applicable' : ''} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Salaire brut (MAD)</label>
            <Input type="number" value={contract.gross_salary}
              onChange={e => setContract({ ...contract, gross_salary: parseFloat(e.target.value) || 0 })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Période d'essai (mois)</label>
            <Input type="number" min="0" max="12" value={contract.trial_period_months}
              onChange={e => setContract({ ...contract, trial_period_months: parseInt(e.target.value) || 0 })} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Conditions particulières</label>
          <textarea value={contract.conditions ?? ''} onChange={e => setContract({ ...contract, conditions: e.target.value })}
            rows={3} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT/30 resize-none" />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Statut</label>
          <Select value={contract.status} onValueChange={v => setContract({ ...contract, status: v })}>
            <option value="active">Actif</option>
            <option value="expired">Expiré</option>
            <option value="terminated">Résilié</option>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/hr/contracts')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
