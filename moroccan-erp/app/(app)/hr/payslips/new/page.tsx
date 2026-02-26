'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

const STATUS_OPTIONS = [
  { value: 'generated', label: 'Généré' },
  { value: 'validated', label: 'Validé' },
  { value: 'paid', label: 'Payé' },
]

export default function NewPayslipPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  
  const currentDate = new Date()
  const currentPeriod = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`
  
  const [formData, setFormData] = useState({
    employee_id: '',
    employee_name: '',
    department: '',
    period: currentPeriod,
    gross: 0,
    cnss: 0,
    amo: 0,
    ir: 0,
    net: 0,
    status: 'generated' as 'generated' | 'validated' | 'paid',
  })

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!formData.employee_id?.trim()) {
      errors.employee_id = 'L\'ID de l\'employé est requis'
    }
    
    if (!formData.employee_name?.trim()) {
      errors.employee_name = 'Le nom de l\'employé est requis'
    }
    
    if (!formData.department?.trim()) {
      errors.department = 'Le département est requis'
    }
    
    if (!formData.period) {
      errors.period = 'La période est requise'
    }
    
    if (formData.gross < 0) {
      errors.gross = 'Le salaire brut doit être positif'
    }
    
    if (formData.cnss < 0) {
      errors.cnss = 'La cotisation CNSS doit être positive'
    }
    
    if (formData.amo < 0) {
      errors.amo = 'La cotisation AMO doit être positive'
    }
    
    if (formData.ir < 0) {
      errors.ir = 'L\'IR doit être positif'
    }
    
    if (formData.net < 0) {
      errors.net = 'Le salaire net doit être positif'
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
      const response = await fetch('/api/hr/payslips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to create payslip')
      }
      
      const data = await response.json()
      router.push(`/hr/payslips/${data.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create payslip')
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/hr/payslips')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Nouveau bulletin de paie</h1>
          <p className="text-sm text-gray-500">Créer un bulletin de paie</p>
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
            <label className="text-sm font-medium text-gray-700">ID Employé *</label>
            <Input 
              type="text" 
              value={formData.employee_id} 
              onChange={e => setFormData({ ...formData, employee_id: e.target.value })}
              placeholder="Ex: EMP001"
            />
            {validationErrors.employee_id && (
              <p className="text-xs text-red-600">{validationErrors.employee_id}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Nom de l'employé *</label>
            <Input 
              type="text" 
              value={formData.employee_name} 
              onChange={e => setFormData({ ...formData, employee_name: e.target.value })}
              placeholder="Ex: Alami Mohammed"
            />
            {validationErrors.employee_name && (
              <p className="text-xs text-red-600">{validationErrors.employee_name}</p>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Département *</label>
          <Input 
            type="text" 
            value={formData.department} 
            onChange={e => setFormData({ ...formData, department: e.target.value })}
            placeholder="Ex: Direction"
          />
          {validationErrors.department && (
            <p className="text-xs text-red-600">{validationErrors.department}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Période *</label>
          <Input 
            type="month" 
            value={formData.period} 
            onChange={e => setFormData({ ...formData, period: e.target.value })} 
          />
          {validationErrors.period && (
            <p className="text-xs text-red-600">{validationErrors.period}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Salaire brut (MAD) *</label>
          <Input 
            type="number" 
            step="0.01"
            value={formData.gross} 
            onChange={e => setFormData({ ...formData, gross: parseFloat(e.target.value) || 0 })}
            placeholder="Ex: 26500.00"
          />
          {validationErrors.gross && (
            <p className="text-xs text-red-600">{validationErrors.gross}</p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">CNSS (MAD) *</label>
            <Input 
              type="number" 
              step="0.01"
              value={formData.cnss} 
              onChange={e => setFormData({ ...formData, cnss: parseFloat(e.target.value) || 0 })}
              placeholder="Ex: 404.40"
            />
            {validationErrors.cnss && (
              <p className="text-xs text-red-600">{validationErrors.cnss}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">AMO (MAD) *</label>
            <Input 
              type="number" 
              step="0.01"
              value={formData.amo} 
              onChange={e => setFormData({ ...formData, amo: parseFloat(e.target.value) || 0 })}
              placeholder="Ex: 265.00"
            />
            {validationErrors.amo && (
              <p className="text-xs text-red-600">{validationErrors.amo}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">IR (MAD) *</label>
            <Input 
              type="number" 
              step="0.01"
              value={formData.ir} 
              onChange={e => setFormData({ ...formData, ir: parseFloat(e.target.value) || 0 })}
              placeholder="Ex: 3200.00"
            />
            {validationErrors.ir && (
              <p className="text-xs text-red-600">{validationErrors.ir}</p>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Salaire net (MAD) *</label>
          <Input 
            type="number" 
            step="0.01"
            value={formData.net} 
            onChange={e => setFormData({ ...formData, net: parseFloat(e.target.value) || 0 })}
            placeholder="Ex: 22630.00"
          />
          {validationErrors.net && (
            <p className="text-xs text-red-600">{validationErrors.net}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Statut *</label>
          <Select 
            value={formData.status} 
            onChange={(e) => setFormData({ ...formData, status: e.target.value as typeof formData.status })}
            options={STATUS_OPTIONS}
          />
          {validationErrors.status && (
            <p className="text-xs text-red-600">{validationErrors.status}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/hr/payslips')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Création...' : 'Créer'}
        </Button>
      </div>
    </div>
  )
}
