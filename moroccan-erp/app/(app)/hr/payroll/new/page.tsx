'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'
import type { Payroll } from '@/types/entities'

const STATUS_OPTIONS = [
  { value: 'draft', label: 'Brouillon' },
  { value: 'validated', label: 'Validée' },
  { value: 'paid', label: 'Payée' },
]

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

export default function NewPayrollPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  
  const currentDate = new Date()
  const [formData, setFormData] = useState({
    period_month: currentDate.getMonth() + 1,
    period_year: currentDate.getFullYear(),
    run_date: new Date().toISOString().split('T')[0],
    total_gross: 0,
    total_net: 0,
    total_employees: 0,
    status: 'draft' as Payroll['status'],
    notes: '',
  })

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!formData.period_month || formData.period_month < 1 || formData.period_month > 12) {
      errors.period_month = 'Le mois est requis (1-12)'
    }
    
    if (!formData.period_year || formData.period_year < 2000) {
      errors.period_year = 'L\'année est requise'
    }
    
    if (!formData.run_date) {
      errors.run_date = 'La date d\'exécution est requise'
    }
    
    if (formData.total_employees < 0) {
      errors.total_employees = 'Le nombre d\'employés doit être positif'
    }
    
    if (formData.total_gross < 0) {
      errors.total_gross = 'Le total brut doit être positif'
    }
    
    if (formData.total_net < 0) {
      errors.total_net = 'Le total net doit être positif'
    }
    
    if (!formData.status) {
      errors.status = 'Le statut est requis'
    }
    
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async () => {
    if (!validateForm()) {
      setError('Veuillez corriger les erreurs dans le formulaire')
      return
    }
    
    setLoading(true)
    setError(null)
    
    try {
      const payload = {
        ...formData,
        notes: formData.notes || null,
      }
      
      const response = await fetch('/api/hr/payroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to create payroll')
      }
      
      const data = await response.json()
      router.push(`/hr/payroll/${data.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create payroll')
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/hr/payroll')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Nouvelle paie</h1>
          <p className="text-sm text-gray-500">Créer une paie</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Mois *</label>
            <Select 
              value={formData.period_month.toString()} 
              onChange={(e) => setFormData({ ...formData, period_month: parseInt(e.target.value) })}
              options={MONTHS.map(m => ({ value: m.value.toString(), label: m.label }))}
            />
            {validationErrors.period_month && (
              <p className="text-xs text-red-600">{validationErrors.period_month}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Année *</label>
            <Input 
              type="number" 
              value={formData.period_year} 
              onChange={e => setFormData({ ...formData, period_year: parseInt(e.target.value) })}
              placeholder="Ex: 2024"
            />
            {validationErrors.period_year && (
              <p className="text-xs text-red-600">{validationErrors.period_year}</p>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Date d'exécution *</label>
          <Input 
            type="date" 
            value={formData.run_date} 
            onChange={e => setFormData({ ...formData, run_date: e.target.value })} 
          />
          {validationErrors.run_date && (
            <p className="text-xs text-red-600">{validationErrors.run_date}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Nombre d'employés *</label>
          <Input 
            type="number" 
            value={formData.total_employees} 
            onChange={e => setFormData({ ...formData, total_employees: parseInt(e.target.value) || 0 })}
            placeholder="Ex: 10"
          />
          {validationErrors.total_employees && (
            <p className="text-xs text-red-600">{validationErrors.total_employees}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Total brut (MAD) *</label>
            <Input 
              type="number" 
              step="0.01"
              value={formData.total_gross} 
              onChange={e => setFormData({ ...formData, total_gross: parseFloat(e.target.value) || 0 })}
              placeholder="Ex: 50000.00"
            />
            {validationErrors.total_gross && (
              <p className="text-xs text-red-600">{validationErrors.total_gross}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Total net (MAD) *</label>
            <Input 
              type="number" 
              step="0.01"
              value={formData.total_net} 
              onChange={e => setFormData({ ...formData, total_net: parseFloat(e.target.value) || 0 })}
              placeholder="Ex: 40000.00"
            />
            {validationErrors.total_net && (
              <p className="text-xs text-red-600">{validationErrors.total_net}</p>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Statut *</label>
          <Select 
            value={formData.status} 
            onChange={(e) => setFormData({ ...formData, status: e.target.value as Payroll['status'] })}
            options={STATUS_OPTIONS}
          />
          {validationErrors.status && (
            <p className="text-xs text-red-600">{validationErrors.status}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <Input 
            type="text" 
            value={formData.notes} 
            onChange={e => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Notes additionnelles"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/hr/payroll')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Création...' : 'Créer'}
        </Button>
      </div>
    </div>
  )
}
