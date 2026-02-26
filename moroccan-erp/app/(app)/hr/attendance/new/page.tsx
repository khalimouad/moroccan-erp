'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'
import type { Attendance } from '@/types/entities'

const STATUS_OPTIONS = [
  { value: 'present', label: 'Présent' },
  { value: 'absent', label: 'Absent' },
  { value: 'late', label: 'En retard' },
  { value: 'half_day', label: 'Demi-journée' },
]

export default function NewAttendancePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  
  const [formData, setFormData] = useState({
    employee_id: '',
    employee_name: '',
    date: new Date().toISOString().split('T')[0],
    check_in: '08:00',
    check_out: '17:00',
    status: 'present' as Attendance['status'],
    notes: '',
  })

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!formData.employee_id.trim()) {
      errors.employee_id = 'L\'ID de l\'employé est requis'
    }
    
    if (!formData.employee_name.trim()) {
      errors.employee_name = 'Le nom de l\'employé est requis'
    }
    
    if (!formData.date) {
      errors.date = 'La date est requise'
    }
    
    if (!formData.check_in) {
      errors.check_in = 'L\'heure d\'arrivée est requise'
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
        check_out: formData.check_out || null,
        notes: formData.notes || null,
      }
      
      const response = await fetch('/api/hr/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to create attendance')
      }
      
      const data = await response.json()
      router.push(`/hr/attendance/${data.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create attendance')
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/hr/attendance')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Nouvelle présence</h1>
          <p className="text-sm text-gray-500">Enregistrer une présence</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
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
            placeholder="Ex: Ahmed Benali"
          />
          {validationErrors.employee_name && (
            <p className="text-xs text-red-600">{validationErrors.employee_name}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Date *</label>
          <Input 
            type="date" 
            value={formData.date} 
            onChange={e => setFormData({ ...formData, date: e.target.value })} 
          />
          {validationErrors.date && (
            <p className="text-xs text-red-600">{validationErrors.date}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Heure d'arrivée *</label>
            <Input 
              type="time" 
              value={formData.check_in} 
              onChange={e => setFormData({ ...formData, check_in: e.target.value })} 
            />
            {validationErrors.check_in && (
              <p className="text-xs text-red-600">{validationErrors.check_in}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Heure de départ</label>
            <Input 
              type="time" 
              value={formData.check_out} 
              onChange={e => setFormData({ ...formData, check_out: e.target.value })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Statut *</label>
          <Select 
            value={formData.status} 
            onChange={(e) => setFormData({ ...formData, status: e.target.value as Attendance['status'] })}
            options={STATUS_OPTIONS}
          />
          {validationErrors.status && (
            <p className="text-xs text-red-600">{validationErrors.status}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea 
            value={formData.notes} 
            onChange={e => setFormData({ ...formData, notes: e.target.value })}
            rows={3} 
            placeholder="Notes optionnelles..."
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT/30 resize-none" 
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/hr/attendance')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Création...' : 'Créer'}
        </Button>
      </div>
    </div>
  )
}
