'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'
import type { Payroll } from '@/types/entities'

const STATUS_OPTIONS = [
  { value: 'draft', label: 'Brouillon' },
  { value: 'validated', label: 'Validée' },
  { value: 'paid', label: 'Payée' },
]

const STATUS_COLORS: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-700',
  validated: 'bg-blue-100 text-blue-700',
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

export default function PayrollDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [payroll, setPayroll] = useState<Payroll | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/hr/payroll/${id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch payroll')
        return r.json()
      })
      .then(data => {
        setPayroll(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  const handleSubmit = async () => {
    if (!payroll) return
    setSaving(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/hr/payroll/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payroll),
      })
      
      if (!response.ok) throw new Error('Failed to save payroll')
      
      setSaving(false)
      router.push('/hr/payroll')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save')
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cette paie ?')) return
    
    try {
      const response = await fetch(`/api/hr/payroll/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete payroll')
      router.push('/hr/payroll')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete')
    }
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (error && !payroll) return <div className="p-8 text-red-500">Erreur: {error}</div>
  if (!payroll) return <div className="p-8 text-red-500">Paie introuvable.</div>

  const statusInfo = STATUS_OPTIONS.find(s => s.value === payroll.status)
  const statusColor = STATUS_COLORS[payroll.status] ?? 'bg-gray-100 text-gray-700'
  const monthInfo = MONTHS.find(m => m.value === payroll.period_month)

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/hr/payroll')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-gray-900">Paie</h1>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor}`}>
                {statusInfo?.label ?? payroll.status}
              </span>
            </div>
            <p className="text-sm text-gray-500">{monthInfo?.label} {payroll.period_year}</p>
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
              value={payroll.period_month.toString()} 
              onChange={(e) => setPayroll({ ...payroll, period_month: parseInt(e.target.value) })}
              options={MONTHS.map(m => ({ value: m.value.toString(), label: m.label }))}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Année</label>
            <Input 
              type="number" 
              value={payroll.period_year} 
              onChange={e => setPayroll({ ...payroll, period_year: parseInt(e.target.value) })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Date d'exécution</label>
          <Input 
            type="date" 
            value={payroll.run_date} 
            onChange={e => setPayroll({ ...payroll, run_date: e.target.value })} 
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Nombre d'employés</label>
          <Input 
            type="number" 
            value={payroll.total_employees} 
            onChange={e => setPayroll({ ...payroll, total_employees: parseInt(e.target.value) })} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Total brut (MAD)</label>
            <Input 
              type="number" 
              step="0.01"
              value={payroll.total_gross} 
              onChange={e => setPayroll({ ...payroll, total_gross: parseFloat(e.target.value) })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Total net (MAD)</label>
            <Input 
              type="number" 
              step="0.01"
              value={payroll.total_net} 
              onChange={e => setPayroll({ ...payroll, total_net: parseFloat(e.target.value) })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Statut</label>
          <Select 
            value={payroll.status} 
            onChange={(e) => setPayroll({ ...payroll, status: e.target.value as Payroll['status'] })}
            options={STATUS_OPTIONS}
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <Input 
            type="text" 
            value={payroll.notes ?? ''} 
            onChange={e => setPayroll({ ...payroll, notes: e.target.value || null })}
            placeholder="Notes additionnelles"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/hr/payroll')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
