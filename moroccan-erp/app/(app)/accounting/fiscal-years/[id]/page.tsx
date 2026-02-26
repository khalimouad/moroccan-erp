'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, AlertTriangle } from 'lucide-react'

type FiscalYear = {
  id: string; year: number; start_date: string; end_date: string
  status: string; opening_balance: number
}

export default function FiscalYearDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [fy, setFy] = useState<FiscalYear | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/accounting/fiscal-years/${id}`)
      .then(r => r.json())
      .then(data => { setFy(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!fy) return
    if (fy.status === 'closed' && !confirm('Vous êtes sur le point de clôturer cet exercice. Cette opération est IRRÉVERSIBLE. Continuer ?')) return
    setSaving(true)
    await fetch(`/api/accounting/fiscal-years/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fy),
    })
    setSaving(false)
    router.push('/accounting/fiscal-years')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cet exercice fiscal ? Cette action est irréversible.')) return
    await fetch(`/api/accounting/fiscal-years/${id}`, { method: 'DELETE' })
    router.push('/accounting/fiscal-years')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!fy) return <div className="p-8 text-red-500">Exercice introuvable.</div>

  const isClosed = fy.status === 'closed'

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/accounting/fiscal-years')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Exercice {fy.year}</h1>
            <p className="text-sm text-gray-500">{fy.start_date} → {fy.end_date}</p>
          </div>
        </div>
        {!isClosed && (
          <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
        )}
      </div>

      {isClosed && (
        <div className="bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-600">
          Cet exercice est clôturé — il est en lecture seule.
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de début</label>
            <Input type="date" value={fy.start_date} disabled={isClosed}
              onChange={e => setFy({ ...fy, start_date: e.target.value })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de fin</label>
            <Input type="date" value={fy.end_date} disabled={isClosed}
              onChange={e => setFy({ ...fy, end_date: e.target.value })} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Balance d'ouverture (MAD)</label>
          <Input type="number" value={fy.opening_balance} disabled={isClosed}
            onChange={e => setFy({ ...fy, opening_balance: parseFloat(e.target.value) })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Statut</label>
          <Select value={fy.status} onValueChange={v => setFy({ ...fy, status: v })} disabled={isClosed}>
            <option value="open">Ouvert</option>
            <option value="closed">Clôturé</option>
          </Select>
          {fy.status === 'closed' && !isClosed && (
            <div className="flex items-start gap-2 mt-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <p className="text-xs text-amber-700">La clôture d'un exercice est irréversible. Toutes les écritures seront verrouillées.</p>
            </div>
          )}
        </div>
      </div>

      {!isClosed && (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => router.push('/accounting/fiscal-years')}>Annuler</Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </Button>
        </div>
      )}
    </div>
  )
}
