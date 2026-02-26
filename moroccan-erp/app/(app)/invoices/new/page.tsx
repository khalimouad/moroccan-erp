'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, Plus, Trash2 } from 'lucide-react'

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

interface InvoiceLineForm {
  id: string
  product_id: string
  product_name: string
  description: string
  quantity: number
  unit_price: number
  vat_rate: number
}

export default function NewInvoicePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  
  const [formData, setFormData] = useState({
    invoice_number: '',
    customer_id: '',
    customer_name: '',
    invoice_date: new Date().toISOString().split('T')[0],
    due_date: '',
    status: 'draft' as const,
    payment_status: 'unpaid' as const,
    notes: '',
  })

  const [lines, setLines] = useState<InvoiceLineForm[]>([
    {
      id: '1',
      product_id: '',
      product_name: '',
      description: '',
      quantity: 1,
      unit_price: 0,
      vat_rate: 20,
    }
  ])

  const calculateLineTotals = (line: InvoiceLineForm) => {
    const total_ht = line.quantity * line.unit_price
    const total_vat = total_ht * (line.vat_rate / 100)
    const total_ttc = total_ht + total_vat
    return { total_ht, total_vat, total_ttc }
  }

  const calculateInvoiceTotals = () => {
    let total_ht = 0
    let total_vat = 0
    let total_ttc = 0
    
    lines.forEach(line => {
      const lineTotals = calculateLineTotals(line)
      total_ht += lineTotals.total_ht
      total_vat += lineTotals.total_vat
      total_ttc += lineTotals.total_ttc
    })
    
    return { total_ht, total_vat, total_ttc }
  }

  const addLine = () => {
    setLines([...lines, {
      id: String(Date.now()),
      product_id: '',
      product_name: '',
      description: '',
      quantity: 1,
      unit_price: 0,
      vat_rate: 20,
    }])
  }

  const removeLine = (id: string) => {
    if (lines.length > 1) {
      setLines(lines.filter(l => l.id !== id))
    }
  }

  const updateLine = (id: string, field: keyof InvoiceLineForm, value: any) => {
    setLines(lines.map(l => l.id === id ? { ...l, [field]: value } : l))
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!formData.invoice_number.trim()) {
      errors.invoice_number = 'Le numéro de facture est requis'
    }
    
    if (!formData.customer_name.trim()) {
      errors.customer_name = 'Le nom du client est requis'
    }
    
    if (!formData.invoice_date) {
      errors.invoice_date = 'La date de facture est requise'
    }
    
    if (!formData.due_date) {
      errors.due_date = 'La date d\'échéance est requise'
    }
    
    if (formData.due_date && formData.invoice_date && formData.due_date < formData.invoice_date) {
      errors.due_date = 'La date d\'échéance doit être après la date de facture'
    }
    
    lines.forEach((line, index) => {
      if (!line.product_name.trim()) {
        errors[`line_${index}_product`] = 'Le nom du produit est requis'
      }
      if (line.quantity <= 0) {
        errors[`line_${index}_quantity`] = 'La quantité doit être positive'
      }
      if (line.unit_price < 0) {
        errors[`line_${index}_price`] = 'Le prix doit être positif'
      }
    })
    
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
      const totals = calculateInvoiceTotals()
      
      const invoiceLines = lines.map(line => {
        const lineTotals = calculateLineTotals(line)
        return {
          product_id: line.product_id || 'PROD-' + Date.now(),
          product_name: line.product_name,
          description: line.description || null,
          quantity: line.quantity,
          unit_price: line.unit_price,
          vat_rate: line.vat_rate,
          total_ht: lineTotals.total_ht,
          total_vat: lineTotals.total_vat,
          total_ttc: lineTotals.total_ttc,
        }
      })
      
      const payload = {
        invoice_number: formData.invoice_number,
        customer_id: formData.customer_id || 'CUST-' + Date.now(),
        customer_name: formData.customer_name,
        invoice_date: formData.invoice_date,
        due_date: formData.due_date,
        total_ht: totals.total_ht,
        total_vat: totals.total_vat,
        total_ttc: totals.total_ttc,
        status: formData.status,
        payment_status: formData.payment_status,
        notes: formData.notes || null,
        lines: invoiceLines,
      }
      
      const response = await fetch('/api/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to create invoice')
      }
      
      const data = await response.json()
      router.push(`/invoices/${data.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create invoice')
      setLoading(false)
    }
  }

  const totals = calculateInvoiceTotals()

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/invoices')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Nouvelle facture</h1>
          <p className="text-sm text-gray-500">Créer une nouvelle facture de vente</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700" role="alert">
          {error}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Numéro de facture *</label>
            <Input 
              type="text" 
              value={formData.invoice_number} 
              onChange={e => setFormData({ ...formData, invoice_number: e.target.value })}
              placeholder="Ex: FAC-2024-001"
            />
            {validationErrors.invoice_number && (
              <p className="text-xs text-red-600" role="alert">{validationErrors.invoice_number}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Client *</label>
            <Input 
              type="text" 
              value={formData.customer_name} 
              onChange={e => setFormData({ ...formData, customer_name: e.target.value })}
              placeholder="Nom du client"
            />
            {validationErrors.customer_name && (
              <p className="text-xs text-red-600" role="alert">{validationErrors.customer_name}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de facture *</label>
            <Input 
              type="date" 
              value={formData.invoice_date} 
              onChange={e => setFormData({ ...formData, invoice_date: e.target.value })}
            />
            {validationErrors.invoice_date && (
              <p className="text-xs text-red-600" role="alert">{validationErrors.invoice_date}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date d'échéance *</label>
            <Input 
              type="date" 
              value={formData.due_date} 
              onChange={e => setFormData({ ...formData, due_date: e.target.value })}
            />
            {validationErrors.due_date && (
              <p className="text-xs text-red-600" role="alert">{validationErrors.due_date}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Statut</label>
            <Select 
              value={formData.status} 
              onChange={(e) => setFormData({ ...formData, status: e.target.value as typeof formData.status })}
              options={STATUS_OPTIONS}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Statut de paiement</label>
            <Select 
              value={formData.payment_status} 
              onChange={(e) => setFormData({ ...formData, payment_status: e.target.value as typeof formData.payment_status })}
              options={PAYMENT_STATUS_OPTIONS}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea 
            value={formData.notes} 
            onChange={e => setFormData({ ...formData, notes: e.target.value })}
            rows={3} 
            placeholder="Notes optionnelles..."
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/30 resize-none" 
          />
        </div>
      </div>

      {/* Invoice Lines */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900">Lignes de facture</h2>
          <button 
            onClick={addLine}
            className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            <Plus className="w-3.5 h-3.5" />Ajouter une ligne
          </button>
        </div>
        <div className="p-4 space-y-3">
          {lines.map((line, index) => (
            <div key={line.id} className="border border-gray-200 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500">Ligne {index + 1}</span>
                {lines.length > 1 && (
                  <button 
                    onClick={() => removeLine(line.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700">Produit *</label>
                  <Input 
                    type="text" 
                    value={line.product_name} 
                    onChange={e => updateLine(line.id, 'product_name', e.target.value)}
                    placeholder="Nom du produit"
                    className="text-sm py-1.5"
                  />
                  {validationErrors[`line_${index}_product`] && (
                    <p className="text-xs text-red-600" role="alert">{validationErrors[`line_${index}_product`]}</p>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700">Description</label>
                  <Input 
                    type="text" 
                    value={line.description} 
                    onChange={e => updateLine(line.id, 'description', e.target.value)}
                    placeholder="Description optionnelle"
                    className="text-sm py-1.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700">Quantité *</label>
                  <Input 
                    type="number" 
                    value={String(line.quantity)} 
                    onChange={e => updateLine(line.id, 'quantity', parseFloat(e.target.value) || 0)}
                    min="0"
                    step="1"
                    className="text-sm py-1.5"
                  />
                  {validationErrors[`line_${index}_quantity`] && (
                    <p className="text-xs text-red-600" role="alert">{validationErrors[`line_${index}_quantity`]}</p>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700">Prix unitaire *</label>
                  <Input 
                    type="number" 
                    value={String(line.unit_price)} 
                    onChange={e => updateLine(line.id, 'unit_price', parseFloat(e.target.value) || 0)}
                    min="0"
                    step="0.01"
                    className="text-sm py-1.5"
                  />
                  {validationErrors[`line_${index}_price`] && (
                    <p className="text-xs text-red-600" role="alert">{validationErrors[`line_${index}_price`]}</p>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700">TVA %</label>
                  <Input 
                    type="number" 
                    value={String(line.vat_rate)} 
                    onChange={e => updateLine(line.id, 'vat_rate', parseFloat(e.target.value) || 0)}
                    min="0"
                    step="1"
                    className="text-sm py-1.5"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700">Total TTC</label>
                  <div className="text-sm font-medium text-gray-900 px-3 py-1.5 bg-gray-50 rounded-lg border border-gray-200">
                    {calculateLineTotals(line).total_ttc.toFixed(2)} DH
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Totals */}
        <div className="border-t border-gray-200 bg-gray-50 px-5 py-4">
          <div className="flex justify-end space-y-2">
            <div className="w-80 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total HT:</span>
                <span className="font-medium text-gray-900">{totals.total_ht.toFixed(2)} DH</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total TVA:</span>
                <span className="font-medium text-gray-900">{totals.total_vat.toFixed(2)} DH</span>
              </div>
              <div className="flex justify-between text-base font-semibold border-t border-gray-300 pt-2">
                <span className="text-gray-900">Total TTC:</span>
                <span className="text-gray-900">{totals.total_ttc.toFixed(2)} DH</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/invoices')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Création...' : 'Créer'}
        </Button>
      </div>
    </div>
  )
}
