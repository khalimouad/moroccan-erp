'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, Receipt } from 'lucide-react'

type Payment = {
  id: string; invoice_id: string; customer: string; amount: number
  method: string; bank_account: string; payment_date: string
  reference: string; notes: string
}

const METHOD_LABELS: Record<string, { label: string; color: string }> = {
  virement: { label: 'Virement bancaire', color: 'bg-blue-100 text-blue-700' },
  cheque: { label: 'Chèque', color: 'bg-purple-100 text-purple-700' },
  especes: { label: 'Espèces', color: 'bg-green-100 text-green-700' },
  traite: { label: 'Traite', color: 'bg-amber-100 text-amber-700' },
}

export default function PaymentDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [payment, setPayment] = useState<Payment | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/invoicing/payments/${id}`)
      .then(r => r.json())
      .then(data => { setPayment(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!payment) return
    setSaving(true)
    await fetch(`/api/invoicing/payments/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payment),
    })
    setSaving(false)
    router.push('/invoicing/payments')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce règlement ?')) return
    await fetch(`/api/invoicing/payments/${id}`, { method: 'DELETE' })
    router.push('/invoicing/payments')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!payment) return <div className="p-8 text-red-500">Règlement introuvable.</div>

  const methodInfo = METHOD_LABELS[payment.method] ?? { label: payment.method, color: 'bg-gray-100 text-gray-700' }

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/invoicing/payments')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Règlement #{payment.id}</h1>
            <p className="text-sm text-gray-500">{payment.customer}</p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      {/* Receipt summary */}
      <div className="bg-invoicing-light border border-invoicing-DEFAULT/20 rounded-lg p-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">Montant encaissé</p>
          <p className="text-2xl font-bold text-invoicing-DEFAULT">{payment.amount.toLocaleString('fr-MA')} MAD</p>
          <p className="text-xs text-gray-500 mt-0.5">Facture : <span className="font-medium">{payment.invoice_id}</span></p>
        </div>
        <Receipt className="w-8 h-8 text-invoicing-DEFAULT/40" />
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Mode de règlement</label>
          <Select value={payment.method} onValueChange={v => setPayment({ ...payment, method: v })}>
            {Object.entries(METHOD_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Date de règlement</label>
          <Input type="date" value={payment.payment_date}
            onChange={e => setPayment({ ...payment, payment_date: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Compte bancaire / Caisse</label>
          <Input value={payment.bank_account ?? ''} onChange={e => setPayment({ ...payment, bank_account: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Référence</label>
          <Input value={payment.reference ?? ''} placeholder="N° chèque, référence virement..."
            onChange={e => setPayment({ ...payment, reference: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea value={payment.notes ?? ''} onChange={e => setPayment({ ...payment, notes: e.target.value })}
            rows={3} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-invoicing-DEFAULT/30 resize-none" />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/invoicing/payments')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
