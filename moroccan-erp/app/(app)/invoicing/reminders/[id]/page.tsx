'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, Send } from 'lucide-react'

type Reminder = {
  id: string; invoice_id: string; customer: string; amount_due: number
  level: number; sent_at: string | null; channel: string; status: string; message: string
}

export default function ReminderDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [reminder, setReminder] = useState<Reminder | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    fetch(`/api/invoicing/reminders/${id}`)
      .then(r => r.json())
      .then(data => { setReminder(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!reminder) return
    setSaving(true)
    await fetch(`/api/invoicing/reminders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reminder),
    })
    setSaving(false)
    router.push('/invoicing/reminders')
  }

  const handleSend = async () => {
    if (!reminder) return
    if (!confirm(`Envoyer ce rappel par ${reminder.channel} au client ${reminder.customer} ?`)) return
    setSending(true)
    await fetch(`/api/invoicing/reminders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...reminder, status: 'sent', sent_at: new Date().toISOString() }),
    })
    setSending(false)
    router.push('/invoicing/reminders')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce rappel ?')) return
    await fetch(`/api/invoicing/reminders/${id}`, { method: 'DELETE' })
    router.push('/invoicing/reminders')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!reminder) return <div className="p-8 text-red-500">Rappel introuvable.</div>

  const isSent = reminder.status === 'sent'

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/invoicing/reminders')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Rappel client</h1>
            <p className="text-sm text-gray-500">{reminder.customer} · {reminder.invoice_id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!isSent && (
            <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
          )}
          {!isSent && (
            <Button size="sm" onClick={handleSend} disabled={sending}>
              <Send className="w-4 h-4 mr-1" />
              {sending ? 'Envoi...' : 'Envoyer'}
            </Button>
          )}
        </div>
      </div>

      {isSent && (
        <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2 text-sm text-green-700">
          Rappel envoyé le {reminder.sent_at ? new Date(reminder.sent_at).toLocaleDateString('fr-MA') : '—'} — en lecture seule.
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Niveau de relance</label>
            <Select value={String(reminder.level)} onValueChange={v => setReminder({ ...reminder, level: parseInt(v) })} disabled={isSent}>
              <option value="1">Niveau 1 — Premier rappel</option>
              <option value="2">Niveau 2 — Deuxième rappel</option>
              <option value="3">Niveau 3 — Mise en demeure</option>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Canal</label>
            <Select value={reminder.channel} onValueChange={v => setReminder({ ...reminder, channel: v })} disabled={isSent}>
              <option value="email">Email</option>
              <option value="sms">SMS</option>
              <option value="courrier">Courrier</option>
            </Select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Montant dû (MAD)</label>
          <Input type="number" value={reminder.amount_due} disabled className="bg-gray-50 text-gray-500 font-medium" />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Message</label>
          <textarea
            value={reminder.message ?? ''}
            onChange={e => setReminder({ ...reminder, message: e.target.value })}
            disabled={isSent}
            rows={6}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-invoicing-DEFAULT/30 resize-none disabled:bg-gray-50 disabled:text-gray-500"
          />
        </div>
      </div>

      {!isSent && (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => router.push('/invoicing/reminders')}>Annuler</Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer le brouillon'}
          </Button>
        </div>
      )}
    </div>
  )
}
