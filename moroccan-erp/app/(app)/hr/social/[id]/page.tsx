'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'
import type { SocialDeclaration } from '@/types/entities'

const STATUS_OPTIONS = [
  { value: 'draft', label: 'Brouillon' },
  { value: 'submitted', label: 'Soumise' },
  { value: 'paid', label: 'Payée' },
]

const TYPE_OPTIONS = [
  { value: 'amo', label: 'AMO' },
  { value: 'cimr', label: 'CIMR' },
  { value: 'mutuelle', label: 'Mutuelle' },
]

const STATUS_COLORS: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-700',
  submitted: 'bg-blue-100 text-blue-700',
  paid: 'bg-green-100 text-green-700',
}

const MONTHS = [
  { value: 1, label: 'Janvier' },
  { value: 2, label: 'Février' },
  { value: 3, label: 'Mars' },
  { value: 4, label: 'Avril' },
  { value: 5, label: 'Mai' },
  { value: 6, label: 'Juin' },
  { value: 7, label: 'Juillet' },
  { value: 8, label: 'Août' },
  { value: 9, label: 'Septembre' },
  { value: 10, label: 'Octobre' },
  { value: 11, label: 'Novembre' },
  { value: 12, label: 'Décembre' },
]

export default function SocialDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [social, setSocial] = useState<SocialDeclaration | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/hr/social/${id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch social declaration')
        return r.json()
      })
      .then(data => {
        setSocial(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  const handleSubmit = async () => {
    if (!social) return
    setSaving(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/hr/social/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(social),
      })
      
      if (!response.ok) throw new Error('Failed to save social declaration')
      
      setSaving(false)
      router.push('/hr/social')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save')
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cette déclaration sociale ?')) return
    
    try {
      const response = await fetch(`/api/hr/social/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete social declaration')
      router.push('/hr/social')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete')
    }
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (error && !social) return <div className="p-8 text-red-500">Erreur: {error}</div>
  if (!social) return <div className="p-8 text-red-500">Déclaration introuvable.</div>

  const statusInfo = STATUS_OPTIONS.find(s => s.value === social.status)
  const statusColor = STATUS_COLORS[social.status] ?? 'bg-gray-100 text-gray-700'
  const monthInfo = MONTHS.find(m => m.value === social.period_month)
  const typeInfo = TYPE_OPTIONS.find(t => t.value === social.type)

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/hr/social')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-gray-900">Déclaration sociale</h1>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor}`}>
                {statusInfo?.label ?? social.status}
              </span>
            </div>
            <p className="text-sm text-gray-500">{typeInfo?.label} • {monthInfo?.label} {social.period_year}</p>
          </div>
        </div>
        <Button variant="danger" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Type</label>
          <Select 
            value={social.type} 
            onChange={(e) => setSocial({ ...social, type: e.target.value as SocialDeclaration['type'] })}
            options={TYPE_OPTIONS}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Mois</label>
            <Select 
              value={social.period_month.toString()} 
              onChange={(e) => setSocial({ ...social, period_month: parseInt(e.target.value) })}
              options={MONTHS.map(m => ({ value: m.value.toString(), label: m.label }))}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Année</label>
            <Input 
              type="number" 
              value={social.period_year} 
              onChange={e => setSocial({ ...social, period_year: parseInt(e.target.value) })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Date de déclaration</label>
          <Input 
            type="date" 
            value={social.declaration_date} 
            onChange={e => setSocial({ ...social, declaration_date: e.target.value })} 
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Montant total (MAD)</label>
          <Input 
            type="number" 
            step="0.01"
            value={social.total_amount} 
            onChange={e => setSocial({ ...social, total_amount: parseFloat(e.target.value) })} 
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Statut</label>
          <Select 
            value={social.status} 
            onChange={(e) => setSocial({ ...social, status: e.target.value as SocialDeclaration['status'] })}
            options={STATUS_OPTIONS}
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Date de paiement</label>
          <Input 
            type="date" 
            value={social.payment_date ?? ''} 
            onChange={e => setSocial({ ...social, payment_date: e.target.value || null })} 
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Référence</label>
          <Input 
            type="text" 
            value={social.reference ?? ''} 
            onChange={e => setSocial({ ...social, reference: e.target.value || null })}
            placeholder="Référence de paiement"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/hr/social')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
