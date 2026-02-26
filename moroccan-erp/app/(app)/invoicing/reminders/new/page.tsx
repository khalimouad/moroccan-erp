'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, Send } from 'lucide-react'

type OverdueInvoice = { id: string; number: string; customer: string; amount_due: number; days_overdue: number }

const TEMPLATES: Record<string, string> = {
  level1: `Madame, Monsieur,

Nous nous permettons de vous rappeler que votre facture {invoice} d'un montant de {amount} MAD est arrivée à échéance.

Nous vous saurions gré de bien vouloir procéder au règlement dans les meilleurs délais.

Cordialement,
La Direction Administrative`,
  level2: `Madame, Monsieur,

Malgré notre précédent rappel, votre facture {invoice} d'un montant de {amount} MAD reste impayée.

Nous vous demandons de régulariser cette situation sous 48 heures.

Cordialement,
La Direction Administrative`,
  level3: `Madame, Monsieur,

En l'absence de règlement de votre facture {invoice} ({amount} MAD), nous nous voyons dans l'obligation de mettre en demeure votre société de procéder au paiement immédiat.

À défaut, nous serons contraints d'engager les procédures légales en vigueur.

Veuillez agréer nos salutations distinguées,
La Direction Administrative`,
}

export default function NewReminderPage() {
  const router = useRouter()
  const [overdueInvoices, setOverdueInvoices] = useState<OverdueInvoice[]>([])
  const [reminder, setReminder] = useState({
    invoice_id: '', customer: '', amount_due: 0, level: 1, channel: 'email', message: '',
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/invoicing/invoices?status=overdue')
      .then(r => r.json())
      .then(data => setOverdueInvoices(data.data ?? []))
      .catch(() => {
        setOverdueInvoices([
          { id: '1', number: 'INV-2024-005', customer: 'Atlas Construction SA', amount_due: 87500, days_overdue: 25 },
          { id: '2', number: 'INV-2024-007', customer: 'Maghreb Distribution', amount_due: 34200, days_overdue: 12 },
        ])
      })
  }, [])

  const handleInvoiceSelect = (invoiceId: string) => {
    const inv = overdueInvoices.find(i => i.id === invoiceId)
    if (!inv) return
    const template = reminder.level === 1 ? 'level1' : reminder.level === 2 ? 'level2' : 'level3'
    const msg = TEMPLATES[template]
      .replace('{invoice}', inv.number)
      .replace('{amount}', inv.amount_due.toLocaleString('fr-MA'))
    setReminder({ ...reminder, invoice_id: invoiceId, customer: inv.customer, amount_due: inv.amount_due, message: msg })
  }

  const handleLevelChange = (level: number) => {
    const template = level === 1 ? 'level1' : level === 2 ? 'level2' : 'level3'
    const inv = overdueInvoices.find(i => i.id === reminder.invoice_id)
    const msg = inv
      ? TEMPLATES[template].replace('{invoice}', inv.number).replace('{amount}', inv.amount_due.toLocaleString('fr-MA'))
      : TEMPLATES[template].replace('{invoice}', '—').replace('{amount}', '—')
    setReminder({ ...reminder, level, message: msg })
  }

  const handleSubmit = async (send = false) => {
    if (!reminder.invoice_id) return
    setSaving(true)
    await fetch('/api/invoicing/reminders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...reminder,
        status: send ? 'sent' : 'draft',
        sent_at: send ? new Date().toISOString() : null,
      }),
    })
    setSaving(false)
    router.push('/invoicing/reminders')
  }

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/invoicing/reminders')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Nouvelle relance client</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Facture en retard <span className="text-red-500">*</span></label>
          <Select value={reminder.invoice_id} onValueChange={handleInvoiceSelect}>
            <option value="">Sélectionner une facture...</option>
            {overdueInvoices.map(inv => (
              <option key={inv.id} value={inv.id}>
                {inv.number} — {inv.customer} — {inv.amount_due.toLocaleString('fr-MA')} MAD ({inv.days_overdue}j)
              </option>
            ))}
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Niveau de relance</label>
            <Select value={String(reminder.level)} onValueChange={v => handleLevelChange(parseInt(v))}>
              <option value="1">Niveau 1 — Premier rappel</option>
              <option value="2">Niveau 2 — Deuxième rappel</option>
              <option value="3">Niveau 3 — Mise en demeure</option>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Canal d'envoi</label>
            <Select value={reminder.channel} onValueChange={v => setReminder({ ...reminder, channel: v })}>
              <option value="email">Email</option>
              <option value="sms">SMS</option>
              <option value="courrier">Courrier recommandé</option>
            </Select>
          </div>
        </div>

        {reminder.customer && (
          <div className="bg-gray-50 rounded-lg px-4 py-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Client</span>
              <span className="font-medium text-gray-900">{reminder.customer}</span>
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-gray-500">Montant dû</span>
              <span className="font-semibold text-red-600">{reminder.amount_due.toLocaleString('fr-MA')} MAD</span>
            </div>
          </div>
        )}

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Message</label>
            <span className="text-xs text-gray-400">Modèle pré-rempli — personnalisable</span>
          </div>
          <textarea
            value={reminder.message}
            onChange={e => setReminder({ ...reminder, message: e.target.value })}
            rows={8}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-invoicing-DEFAULT/30 resize-none font-mono"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/invoicing/reminders')}>Annuler</Button>
        <Button variant="outline" onClick={() => handleSubmit(false)} disabled={saving || !reminder.invoice_id}>
          Enregistrer brouillon
        </Button>
        <Button onClick={() => handleSubmit(true)} disabled={saving || !reminder.invoice_id}>
          <Send className="w-4 h-4 mr-2" />
          {saving ? 'Envoi...' : 'Envoyer maintenant'}
        </Button>
      </div>
    </div>
  )
}
