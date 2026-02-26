'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

type Employee = { id: string; employee_number: string; first_name: string; last_name: string }

export default function NewContractPage() {
  const router = useRouter()
  const [employees, setEmployees] = useState<Employee[]>([])
  const [contract, setContract] = useState({
    employee_id: '', type: 'CDI', start_date: '', end_date: '', gross_salary: 0,
    trial_period_months: 3, conditions: '',
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/employees')
      .then(r => r.json())
      .then(data => setEmployees(data.data ?? []))
  }, [])

  const handleSubmit = async () => {
    if (!contract.employee_id || !contract.start_date) return
    setSaving(true)
    await fetch('/api/hr/contracts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...contract, status: 'active' }),
    })
    setSaving(false)
    router.push('/hr/contracts')
  }

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/hr/contracts')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Nouveau contrat</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Employé <span className="text-red-500">*</span></label>
          <Select value={contract.employee_id} onValueChange={v => setContract({ ...contract, employee_id: v })}>
            <option value="">Sélectionner un employé...</option>
            {employees.map(e => (
              <option key={e.id} value={e.id}>{e.first_name} {e.last_name} ({e.employee_number})</option>
            ))}
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Type de contrat</label>
          <Select value={contract.type} onValueChange={v => setContract({ ...contract, type: v, end_date: v === 'CDI' ? '' : contract.end_date })}>
            <option value="CDI">CDI — Contrat à durée indéterminée</option>
            <option value="CDD">CDD — Contrat à durée déterminée</option>
            <option value="Stage">Stage</option>
            <option value="Interim">Intérim</option>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de début <span className="text-red-500">*</span></label>
            <Input type="date" value={contract.start_date}
              onChange={e => setContract({ ...contract, start_date: e.target.value })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de fin</label>
            <Input type="date" value={contract.end_date}
              onChange={e => setContract({ ...contract, end_date: e.target.value })}
              disabled={contract.type === 'CDI'} placeholder={contract.type === 'CDI' ? 'Non applicable' : ''} />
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
          <textarea value={contract.conditions} onChange={e => setContract({ ...contract, conditions: e.target.value })}
            rows={3} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT/30 resize-none" />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/hr/contracts')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving || !contract.employee_id || !contract.start_date}>
          {saving ? 'Création...' : 'Créer le contrat'}
        </Button>
      </div>
    </div>
  )
}
