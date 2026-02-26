'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react'

type Leave = {
  id: string; employee_id: string; employee_name: string; type: string
  start_date: string; end_date: string; days: number; reason: string
  status: string; approved_by?: string; approved_at?: string
}

const LEAVE_TYPES = [
  { value: 'annual', label: 'Congé annuel' },
  { value: 'sick', label: 'Maladie' },
  { value: 'maternity', label: 'Maternité' },
  { value: 'paternity', label: 'Paternité' },
  { value: 'exceptional', label: 'Exceptionnel' },
  { value: 'unpaid', label: 'Sans solde' },
]

const STATUS_FLOW: Record<string, { label: string; color: string }> = {
  pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-700' },
  approved: { label: 'Approuvé', color: 'bg-green-100 text-green-700' },
  rejected: { label: 'Refusé', color: 'bg-red-100 text-red-700' },
  requested: { label: 'Demandé', color: 'bg-blue-100 text-blue-700' },
}

export default function LeaveDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [leave, setLeave] = useState<Leave | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/hr/leaves/${id}`)
      .then(r => r.json())
      .then(data => { setLeave(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const updateStatus = async (status: string) => {
    setSaving(true)
    const updated = { ...leave!, status }
    setLeave(updated)
    await fetch(`/api/hr/leaves/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    })
    setSaving(false)
  }

  const handleSubmit = async () => {
    if (!leave) return
    setSaving(true)
    await fetch(`/api/hr/leaves/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leave),
    })
    setSaving(false)
    router.push('/hr/leaves')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cette demande de congé ?')) return
    await fetch(`/api/hr/leaves/${id}`, { method: 'DELETE' })
    router.push('/hr/leaves')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!leave) return <div className="p-8 text-red-500">Congé introuvable.</div>

  const statusInfo = STATUS_FLOW[leave.status] ?? { label: leave.status, color: 'bg-gray-100 text-gray-700' }
  const isEditable = leave.status === 'pending' || leave.status === 'requested'

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/hr/leaves')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-gray-900">Demande de congé</h1>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusInfo.color}`}>{statusInfo.label}</span>
            </div>
            <p className="text-sm text-gray-500">{leave.employee_name}</p>
          </div>
        </div>
        {isEditable && (
          <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
        )}
      </div>

      {/* Workflow actions */}
      {(leave.status === 'pending' || leave.status === 'requested') && (
        <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-600 flex-1">Décision sur cette demande :</p>
          <Button size="sm" onClick={() => updateStatus('approved')} disabled={saving}
            className="bg-green-600 hover:bg-green-700 text-white">
            <CheckCircle className="w-4 h-4 mr-1" /> Approuver
          </Button>
          <Button size="sm" onClick={() => updateStatus('rejected')} disabled={saving}
            className="bg-red-600 hover:bg-red-700 text-white">
            <XCircle className="w-4 h-4 mr-1" /> Refuser
          </Button>
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Type de congé</label>
          <Select value={leave.type} onValueChange={v => setLeave({ ...leave, type: v })} disabled={!isEditable}>
            {LEAVE_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de début</label>
            <Input type="date" value={leave.start_date} disabled={!isEditable}
              onChange={e => setLeave({ ...leave, start_date: e.target.value })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de fin</label>
            <Input type="date" value={leave.end_date} disabled={!isEditable}
              onChange={e => setLeave({ ...leave, end_date: e.target.value })} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Nombre de jours</label>
          <Input type="number" value={leave.days} disabled={!isEditable}
            onChange={e => setLeave({ ...leave, days: parseInt(e.target.value) || 0 })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Motif</label>
          <textarea value={leave.reason ?? ''} disabled={!isEditable}
            onChange={e => setLeave({ ...leave, reason: e.target.value })}
            rows={3} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT/30 resize-none disabled:bg-gray-50 disabled:text-gray-500" />
        </div>

        {leave.approved_by && (
          <div className="pt-2 border-t border-gray-100 text-sm text-gray-500">
            {leave.status === 'approved' ? 'Approuvé' : 'Traité'} par {leave.approved_by}
            {leave.approved_at && ` le ${new Date(leave.approved_at).toLocaleDateString('fr-MA')}`}
          </div>
        )}
      </div>

      {isEditable && (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => router.push('/hr/leaves')}>Annuler</Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </Button>
        </div>
      )}
    </div>
  )
}
