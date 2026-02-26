'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'
import type { Attendance } from '@/types/entities'

const STATUS_OPTIONS = [
  { value: 'present', label: 'Présent' },
  { value: 'absent', label: 'Absent' },
  { value: 'late', label: 'En retard' },
  { value: 'half_day', label: 'Demi-journée' },
]

const STATUS_COLORS: Record<string, string> = {
  present: 'bg-green-100 text-green-700',
  absent: 'bg-red-100 text-red-700',
  late: 'bg-yellow-100 text-yellow-700',
  half_day: 'bg-blue-100 text-blue-700',
}

export default function AttendanceDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [attendance, setAttendance] = useState<Attendance | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/hr/attendance/${id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch attendance')
        return r.json()
      })
      .then(data => {
        setAttendance(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  const handleSubmit = async () => {
    if (!attendance) return
    setSaving(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/hr/attendance/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attendance),
      })
      
      if (!response.ok) throw new Error('Failed to save attendance')
      
      setSaving(false)
      router.push('/hr/attendance')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save')
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cet enregistrement de présence ?')) return
    
    try {
      const response = await fetch(`/api/hr/attendance/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete attendance')
      router.push('/hr/attendance')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete')
    }
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (error && !attendance) return <div className="p-8 text-red-500">Erreur: {error}</div>
  if (!attendance) return <div className="p-8 text-red-500">Enregistrement introuvable.</div>

  const statusInfo = STATUS_OPTIONS.find(s => s.value === attendance.status)
  const statusColor = STATUS_COLORS[attendance.status] ?? 'bg-gray-100 text-gray-700'

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/hr/attendance')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-gray-900">Présence</h1>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor}`}>
                {statusInfo?.label ?? attendance.status}
              </span>
            </div>
            <p className="text-sm text-gray-500">{attendance.employee_name}</p>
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
          <label className="text-sm font-medium text-gray-700">Date</label>
          <Input 
            type="date" 
            value={attendance.date} 
            onChange={e => setAttendance({ ...attendance, date: e.target.value })} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Heure d'arrivée</label>
            <Input 
              type="time" 
              value={attendance.check_in} 
              onChange={e => setAttendance({ ...attendance, check_in: e.target.value })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Heure de départ</label>
            <Input 
              type="time" 
              value={attendance.check_out ?? ''} 
              onChange={e => setAttendance({ ...attendance, check_out: e.target.value || null })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Statut</label>
          <Select 
            value={attendance.status} 
            onChange={(e) => setAttendance({ ...attendance, status: e.target.value as Attendance['status'] })}
            options={STATUS_OPTIONS}
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea 
            value={attendance.notes ?? ''} 
            onChange={e => setAttendance({ ...attendance, notes: e.target.value || null })}
            rows={3} 
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT/30 resize-none" 
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/hr/attendance')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
