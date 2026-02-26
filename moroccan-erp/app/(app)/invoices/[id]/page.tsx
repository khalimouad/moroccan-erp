'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'
import type { Invoice } from '@/types/entities'

const STATUS_OPTIONS = [
  { value: 'draft', label: 'Brouillon' },
  { value: 'sent', label: 'Envoyée' },
  { value: 'paid', label: 'Payée' },
  { value: 'cancelled', label: 'Annulée' },
  { value: 'overdue', label: 'En retard' },
]

const PAYMENT_STATUS_OPTIONS = [
  { value: 'unpaid', label: 'Non payée' },
  { value: 'partial', label: 'Partiellement payée' },
  { value: 'paid', label: 'Payée' },
]

const STATUS_COLORS: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-700',
  sent: 'bg-blue-100 text-blue-700',
  paid: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
  overdue: 'bg-orange-100 text-orange-700',
}

export default function InvoiceDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [invoice, setInvoice] = useState<Invoice | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/invoices/${id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch invoice')
        return r.json()
      })
      .then(data => {
        setInvoice(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  const handleSubmit = async () => {
    if (!invoice) return
    setSaving(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/invoices/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invoice),
      })
      
      if (!response.ok) throw new Error('Failed to save invoice')
      
      setSaving(false)
      router.push('/invoices')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save')
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cette facture ?')) return
    
    try {
      const response = await fetch(`/api/invoices/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete invoice')
      router.push('/invoices')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete')
    }
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (error && !invoice) return <div className="p-8 text-red-500">Erreur: {error}</div>
  if (!invoice) return <div className="p-8 text-red-500">Facture introuvable.</div>

  const statusInfo = STATUS_OPTIONS.find(s => s.value === invoice.status)
  const statusColor = STATUS_COLORS[invoice.status] ?? 'bg-gray-100 text-gray-700'

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/invoices')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-gray-900">{invoice.invoice_number}</h1>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor}`}>
                {statusInfo?.label ?? invoice.status}
              </span>
            </div>
            <p className="text-sm text-gray-500">{invoice.customer_name}</p>
          </div>
        </div>
        <Button variant="danger" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700" role="alert">
          {error}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Numéro de facture</label>
            <Input 
              value={invoice.invoice_number} 
              onChange={e => setInvoice({ ...invoice, invoice_number: e.target.value })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Client</label>
            <Input 
              value={invoice.customer_name} 
              disabled
              className="bg-gray-50"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de facture</label>
            <Input 
              type="date" 
              value={invoice.invoice_date} 
              onChange={e => setInvoice({ ...invoice, invoice_date: e.target.value })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date d'échéance</label>
            <Input 
              type="date" 
              value={invoice.due_date} 
              onChange={e => setInvoice({ ...invoice, due_date: e.target.value })} 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Statut</label>
            <Select 
              value={invoice.status} 
              onChange={(e) => setInvoice({ ...invoice, status: e.target.value as Invoice['status'] })}
              options={STATUS_OPTIONS}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Statut de paiement</label>
            <Select 
              value={invoice.payment_status} 
              onChange={(e) => setInvoice({ ...invoice, payment_status: e.target.value as Invoice['payment_status'] })}
              options={PAYMENT_STATUS_OPTIONS}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea 
            value={invoice.notes ?? ''} 
            onChange={e => setInvoice({ ...invoice, notes: e.target.value || null })}
            rows={3} 
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/30 resize-none" 
          />
        </div>
      </div>

      {/* Invoice Lines Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-900">Lignes de facture</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Produit</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Description</th>
                <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Quantité</th>
                <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Prix unitaire</th>
                <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">TVA %</th>
                <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Total HT</th>
                <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Total TVA</th>
                <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Total TTC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {invoice.lines.map((line) => (
                <tr key={line.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900">{line.product_name}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{line.description || '—'}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 text-right">{line.quantity}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 text-right">{line.unit_price.toFixed(2)} DH</td>
                  <td className="px-4 py-3 text-sm text-gray-900 text-right">{line.vat_rate}%</td>
                  <td className="px-4 py-3 text-sm text-gray-900 text-right">{line.total_ht.toFixed(2)} DH</td>
                  <td className="px-4 py-3 text-sm text-gray-900 text-right">{line.total_vat.toFixed(2)} DH</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">{line.total_ttc.toFixed(2)} DH</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 border-t border-gray-200">
              <tr>
                <td colSpan={5} className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">Total</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">{invoice.total_ht.toFixed(2)} DH</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">{invoice.total_vat.toFixed(2)} DH</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">{invoice.total_ttc.toFixed(2)} DH</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/invoices')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
