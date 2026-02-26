'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

type Journal = { id: string; code: string; name: string; type: string; active: boolean }

const JOURNAL_TYPES = [
  { value: 'general', label: 'Journal général' },
  { value: 'sales', label: 'Journal des ventes' },
  { value: 'purchases', label: 'Journal des achats' },
  { value: 'bank', label: 'Journal de banque' },
  { value: 'cash', label: 'Journal de caisse' },
  { value: 'od', label: 'Opérations diverses' },
]

export default function JournalDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [journal, setJournal] = useState<Journal | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/accounting/journals/${id}`)
      .then(r => r.json())
      .then(data => { setJournal(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!journal) return
    setSaving(true)
    await fetch(`/api/accounting/journals/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(journal),
    })
    setSaving(false)
    router.push('/accounting/journals')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce journal ? Cette action est irréversible.')) return
    await fetch(`/api/accounting/journals/${id}`, { method: 'DELETE' })
    router.push('/accounting/journals')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!journal) return <div className="p-8 text-red-500">Journal introuvable.</div>

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/accounting/journals')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Journal {journal.code}</h1>
            <p className="text-sm text-gray-500">{journal.name}</p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Code journal</label>
          <Input value={journal.code} disabled className="font-mono bg-gray-50 text-gray-500 uppercase" />
          <p className="text-xs text-gray-400">Le code journal ne peut pas être modifié.</p>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Libellé</label>
          <Input value={journal.name} onChange={e => setJournal({ ...journal, name: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Type</label>
          <Select value={journal.type} onValueChange={v => setJournal({ ...journal, type: v })}>
            {JOURNAL_TYPES.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </Select>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="active"
            checked={journal.active}
            onChange={e => setJournal({ ...journal, active: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300"
          />
          <label htmlFor="active" className="text-sm text-gray-700">Journal actif</label>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/accounting/journals')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
