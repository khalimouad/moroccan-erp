'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'
import type { CNSSDeclaration } from '@/types/entities'

const STATUS_OPTIONS = [
  { value: 'draft', label: 'Brouillon' },
  { value: 'submitted', label: 'Soumise' },
  { value: 'paid', label: 'Payée' },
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

export default function CNSSDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [cnss, setCnss] = useState<CNSSDeclaration | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/hr/cnss/${id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch CNSS declaration')
        return r.json()
      })
      .then(data => {
        setCnss(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  const handleSubmit = async () => {
    if (!cnss) return
    setSaving(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/hr/cnss/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cnss),
      })
      
      if (!response.ok) throw new Error('Failed to save CNSS declaration')
      
      setSaving(false)
      router.push('/hr/cnss')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save')
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cette déclaration CNSS ?')) return
    
    try {
      const response = await fetch(`/api/hr/cnss/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete CNSS declaration')
      router.push('/hr/cnss')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete')
    }
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (error && !cnss) return <div className="p-8 text-red-500">Erreur: {error}</div>
  if (!cnss) return <div className="p-8 text-red-500">Déclaration introuvable.</div>

  const statusInfo = STATUS_OPTIONS.find(s => s.value === cnss.status)
  const statusColor = STATUS_COLORS[cnss.status] ?? 'bg-gray-100 text-gray-700'
  const monthInfo = MONTHS.find(m => m.value === cnss.period_month)

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/hr/cnss')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-gray-900">Déclaration CNSS</h1>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor}`}>
                {statusInfo?.label ?? cnss.status}
              </span>
            </div>
            <p className="text-sm text-gray-500">{monthInfo?.label} {cnss.period_year}</p>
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
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Mois</label>
            <Select 
              value={cnss.period_month.toString()} 
              onChange={(e) => setCnss({ ...cnss, period_month: parseInt(e.target.value) })}
              options={MONTHS.map(m => ({ value: m.value.toString(), label: m.label }))}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Année</label>
            <Input 
              type="number" 
              value={cnss.period_year} 
              onChange={e => setCnss({ ...cnss, period_year: parseInt(e.target.value) })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Date de déclaration</label>
          <Input 
            type="date" 
            value={cnss.declaration_date} 
            onChange={e => setCnss({ ...cnss, declaration_date: e.target.value })} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Nombre d'employés</label>
            <Input 
              type="number" 
              value={cnss.total_employees} 
              onChange={e => setCnss({ ...cnss, total_employees: parseInt(e.target.value) })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Salaire total (MAD)</label>
            <Input 
              type="number" 
              step="0.01"
              value={cnss.total_salary} 
              onChange={e => setCnss({ ...cnss, total_salary: parseFloat(e.target.value) })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Montant CNSS (MAD)</label>
          <Input 
            type="number" 
            step="0.01"
            value={cnss.cnss_amount} 
            onChange={e => setCnss({ ...cnss, cnss_amount: parseFloat(e.target.value) })} 
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Statut</label>
          <Select 
            value={cnss.status} 
            onChange={(e) => setCnss({ ...cnss, status: e.target.value as CNSSDeclaration['status'] })}
            options={STATUS_OPTIONS}
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Date de paiement</label>
          <Input 
            type="date" 
            value={cnss.payment_date ?? ''} 
            onChange={e => setCnss({ ...cnss, payment_date: e.target.value || null })} 
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Référence</label>
          <Input 
            type="text" 
            value={cnss.reference ?? ''} 
            onChange={e => setCnss({ ...cnss, reference: e.target.value || null })}
            placeholder="Référence de paiement"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/hr/cnss')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
