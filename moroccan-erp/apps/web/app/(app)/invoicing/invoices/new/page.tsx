'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Textarea, DatePicker, Checkbox } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Plus, Trash2, Search, FileText, Calculator } from 'lucide-react'

// VAT rates for Morocco
const VAT_RATES = [
  { value: '0', label: '0% - Exonéré' },
  { value: '7', label: '7% - Super réduit' },
  { value: '10', label: '10% - Réduit' },
  { value: '14', label: '14% - Réduit' },
  { value: '20', label: '20% - Normal' },
]

const PAYMENT_TERMS = [
  { value: 'immediate', label: 'Comptant' },
  { value: '15', label: '15 jours' },
  { value: '30', label: '30 jours' },
  { value: '30end', label: '30 jours fin de mois' },
  { value: '45', label: '45 jours' },
  { value: '60', label: '60 jours' },
  { value: '60end', label: '60 jours fin de mois' },
  { value: '90', label: '90 jours' },
]

const PAYMENT_METHODS = [
  { value: 'cash', label: 'Espèces' },
  { value: 'check', label: 'Chèque' },
  { value: 'transfer', label: 'Virement' },
  { value: 'lcn', label: 'LCN (Lettre de change)' },
  { value: 'card', label: 'Carte bancaire' },
]

interface InvoiceLine {
  id: string
  productId: string
  productCode: string
  productName: string
  description: string
  quantity: number
  unit: string
  unitPrice: number
  vatRate: number
  discount: number
  total: number
}

export default function NewInvoicePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  // Form state
  const [invoice, setInvoice] = useState({
    number: 'FAC-2024-0001',
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    customer: null as any,
    customerRef: '',
    deliveryRef: '',
    paymentTerms: '30',
    paymentMethod: 'transfer',
    notes: '',
    internalNotes: '',
    footer: '',
  })
  
  const [lines, setLines] = useState<InvoiceLine[]>([
    {
      id: '1',
      productId: '',
      productCode: '',
      productName: '',
      description: '',
      quantity: 1,
      unit: 'PCS',
      unitPrice: 0,
      vatRate: 20,
      discount: 0,
      total: 0,
    },
  ])
  
  // Customer search state
  const [customerSearch, setCustomerSearch] = useState('')
  const [showCustomerSearch, setShowCustomerSearch] = useState(false)
  
  // Calculate line total
  const calculateLineTotal = (line: InvoiceLine) => {
    const subtotal = line.quantity * line.unitPrice
    const discountAmount = subtotal * (line.discount / 100)
    return subtotal - discountAmount
  }
  
  // Update line
  const updateLine = (id: string, field: keyof InvoiceLine, value: any) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const updated = { ...line, [field]: value }
        updated.total = calculateLineTotal(updated)
        return updated
      }
      return line
    }))
  }
  
  // Add new line
  const addLine = () => {
    setLines([...lines, {
      id: Date.now().toString(),
      productId: '',
      productCode: '',
      productName: '',
      description: '',
      quantity: 1,
      unit: 'PCS',
      unitPrice: 0,
      vatRate: 20,
      discount: 0,
      total: 0,
    }])
  }
  
  // Remove line
  const removeLine = (id: string) => {
    if (lines.length > 1) {
      setLines(lines.filter(line => line.id !== id))
    }
  }
  
  // Calculate totals
  const totals = lines.reduce((acc, line) => {
    const lineTotal = line.total
    const lineVat = lineTotal * (line.vatRate / 100)
    return {
      subtotal: acc.subtotal + lineTotal,
      vat: acc.vat + lineVat,
      total: acc.total + lineTotal + lineVat,
    }
  }, { subtotal: 0, vat: 0, total: 0 })
  
  // Handle customer selection
  const selectCustomer = (customer: any) => {
    setInvoice({ ...invoice, customer })
    setShowCustomerSearch(false)
    // Set payment terms from customer if available
    if (customer.paymentTerms) {
      setInvoice(prev => ({ ...prev, paymentTerms: customer.paymentTerms }))
    }
  }
  
  // Calculate due date based on payment terms
  const calculateDueDate = () => {
    const invoiceDate = new Date(invoice.date)
    const days = parseInt(invoice.paymentTerms)
    if (!isNaN(days)) {
      invoiceDate.setDate(invoiceDate.getDate() + days)
      return invoiceDate.toISOString().split('T')[0]
    }
    return ''
  }
  
  // Submit form
  const handleSubmit = async (status: 'draft' | 'send' | 'validate') => {
    setLoading(true)
    try {
      // TODO: Submit to Supabase
      console.log({ invoice, lines, totals, status })
      router.push('/invoicing/invoices')
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouvelle Facture</h1>
          <p className="text-gray-600 mt-1">Créer une facture client</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => router.back()}>
            Annuler
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Invoice Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations Facture</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="N° Facture"
                value={invoice.number}
                onChange={(e) => setInvoice({ ...invoice, number: e.target.value })}
                required
              />
              <DatePicker
                label="Date"
                value={invoice.date}
                onChange={(e) => setInvoice({ ...invoice, date: e.target.value })}
                required
              />
              <Select
                label="Conditions de paiement"
                value={invoice.paymentTerms}
                onChange={(e) => setInvoice({ ...invoice, paymentTerms: e.target.value })}
                options={PAYMENT_TERMS}
              />
              <DatePicker
                label="Date d'échéance"
                value={invoice.dueDate || calculateDueDate()}
                onChange={(e) => setInvoice({ ...invoice, dueDate: e.target.value })}
              />
              <Select
                label="Mode de paiement"
                value={invoice.paymentMethod}
                onChange={(e) => setInvoice({ ...invoice, paymentMethod: e.target.value })}
                options={PAYMENT_METHODS}
              />
              <Input
                label="Référence client"
                value={invoice.customerRef}
                onChange={(e) => setInvoice({ ...invoice, customerRef: e.target.value })}
                placeholder="Optionnel"
              />
            </div>
          </Card>
          
          {/* Customer Selection */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Client</h2>
            
            {invoice.customer ? (
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-gray-900">{invoice.customer.name}</p>
                    <p className="text-sm text-gray-500">ICE: {invoice.customer.ice}</p>
                    <p className="text-sm text-gray-500">RC: {invoice.customer.rc || '-'}</p>
                    <p className="text-sm text-gray-500">IF: {invoice.customer.if || '-'}</p>
                    {invoice.customer.address && (
                      <p className="text-sm text-gray-500 mt-1">{invoice.customer.address}</p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setInvoice({ ...invoice, customer: null })}
                  >
                    Changer
                  </Button>
                </div>
              </div>
            ) : (
              <div className="relative">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un client par nom, ICE, RC..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    onFocus={() => setShowCustomerSearch(true)}
                  />
                </div>
                
                {/* Search Results Dropdown */}
                {showCustomerSearch && customerSearch && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-auto">
                    {/* Mock search results */}
                    {[
                      { id: '1', name: 'Alpha Trading SARL', ice: '001234567890123', rc: '12345', if: '12345678', address: 'Casablanca' },
                      { id: '2', name: 'Beta Services', ice: '002345678901234', rc: '23456', if: '23456789', address: 'Rabat' },
                    ].filter(c => c.name.toLowerCase().includes(customerSearch.toLowerCase()) || c.ice.includes(customerSearch))
                      .map(customer => (
                        <button
                          key={customer.id}
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-0"
                          onClick={() => selectCustomer(customer)}
                        >
                          <p className="font-medium text-gray-900">{customer.name}</p>
                          <p className="text-sm text-gray-500">ICE: {customer.ice} • {customer.address}</p>
                        </button>
                      ))}
                    <button
                      className="w-full px-4 py-3 text-left text-primary-600 hover:bg-primary-50"
                      onClick={() => {
                        // Open new customer modal
                        setShowCustomerSearch(false)
                      }}
                    >
                      + Créer un nouveau client
                    </button>
                  </div>
                )}
              </div>
            )}
          </Card>
          
          {/* Invoice Lines */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Lignes de facture</h2>
              <Button variant="outline" size="sm" onClick={addLine}>
                <Plus className="w-4 h-4 mr-1" />
                Ajouter une ligne
              </Button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left text-xs font-medium text-gray-500 uppercase pb-2 w-32">Code</th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase pb-2">Désignation</th>
                    <th className="text-center text-xs font-medium text-gray-500 uppercase pb-2 w-20">Qté</th>
                    <th className="text-center text-xs font-medium text-gray-500 uppercase pb-2 w-16">Unité</th>
                    <th className="text-right text-xs font-medium text-gray-500 uppercase pb-2 w-28">PU HT</th>
                    <th className="text-center text-xs font-medium text-gray-500 uppercase pb-2 w-20">TVA</th>
                    <th className="text-right text-xs font-medium text-gray-500 uppercase pb-2 w-20">Rem %</th>
                    <th className="text-right text-xs font-medium text-gray-500 uppercase pb-2 w-28">Total HT</th>
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line, index) => (
                    <tr key={line.id} className="border-b border-gray-100">
                      <td className="py-2 pr-2">
                        <input
                          type="text"
                          placeholder="Code"
                          className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
                          value={line.productCode}
                          onChange={(e) => updateLine(line.id, 'productCode', e.target.value)}
                        />
                      </td>
                      <td className="py-2 pr-2">
                        <input
                          type="text"
                          placeholder="Description"
                          className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
                          value={line.description}
                          onChange={(e) => updateLine(line.id, 'description', e.target.value)}
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm text-center"
                          value={line.quantity}
                          onChange={(e) => updateLine(line.id, 'quantity', parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="py-2 px-1">
                        <select
                          className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
                          value={line.unit}
                          onChange={(e) => updateLine(line.id, 'unit', e.target.value)}
                        >
                          <option value="PCS">PCS</option>
                          <option value="KG">KG</option>
                          <option value="M">M</option>
                          <option value="L">L</option>
                          <option value="M2">M²</option>
                          <option value="H">H</option>
                        </select>
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm text-right"
                          value={line.unitPrice}
                          onChange={(e) => updateLine(line.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="py-2 px-1">
                        <select
                          className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
                          value={line.vatRate}
                          onChange={(e) => updateLine(line.id, 'vatRate', parseInt(e.target.value))}
                        >
                          {VAT_RATES.map(rate => (
                            <option key={rate.value} value={rate.value}>{rate.value}%</option>
                          ))}
                        </select>
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm text-right"
                          value={line.discount}
                          onChange={(e) => updateLine(line.id, 'discount', parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="py-2 pl-2">
                        <div className="text-right font-medium text-sm">
                          {line.total.toLocaleString('fr-MA', { minimumFractionDigits: 2 })}
                        </div>
                      </td>
                      <td className="py-2 pl-2">
                        <button
                          className="p-1 text-gray-400 hover:text-red-500"
                          onClick={() => removeLine(line.id)}
                          disabled={lines.length === 1}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Totals */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-end">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total HT</span>
                    <span className="font-medium">{totals.subtotal.toLocaleString('fr-MA', { minimumFractionDigits: 2 })} MAD</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">TVA</span>
                    <span className="font-medium">{totals.vat.toLocaleString('fr-MA', { minimumFractionDigits: 2 })} MAD</span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-200">
                    <span>Total TTC</span>
                    <span className="text-primary-600">{totals.total.toLocaleString('fr-MA', { minimumFractionDigits: 2 })} MAD</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Notes */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
            <div className="space-y-4">
              <Textarea
                label="Notes (apparaissent sur la facture)"
                value={invoice.notes}
                onChange={(e) => setInvoice({ ...invoice, notes: e.target.value })}
                placeholder="Conditions spéciales, remarques..."
                rows={2}
              />
              <Textarea
                label="Notes internes (ne apparaissent pas)"
                value={invoice.internalNotes}
                onChange={(e) => setInvoice({ ...invoice, internalNotes: e.target.value })}
                placeholder="Notes internes..."
                rows={2}
              />
              <Textarea
                label="Pied de page"
                value={invoice.footer}
                onChange={(e) => setInvoice({ ...invoice, footer: e.target.value })}
                placeholder="Coordonnées bancaires, mentions légales..."
                rows={2}
              />
            </div>
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Invoice Preview */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Aperçu</h2>
            <div className="bg-gray-50 rounded-lg p-4 text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">N° Facture</span>
                <span className="font-medium">{invoice.number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date</span>
                <span className="font-medium">{invoice.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Client</span>
                <span className="font-medium">{invoice.customer?.name || '-'}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex justify-between text-base font-bold">
                  <span>Total TTC</span>
                  <span className="text-primary-600">{totals.total.toLocaleString('fr-MA', { minimumFractionDigits: 2 })} MAD</span>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Moroccan Legal Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations légales</h2>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600">La facture inclura automatiquement:</p>
              <ul className="space-y-1 text-gray-500">
                <li>• ICE de votre entreprise</li>
                <li>• RC (Registre de Commerce)</li>
                <li>• IF (Identifiant Fiscal)</li>
                <li>• Patente</li>
                <li>• QR Code pour facturation électronique</li>
              </ul>
            </div>
          </Card>
          
          {/* Actions */}
          <Card>
            <div className="space-y-3">
              <Checkbox
                label="Envoyer par email après validation"
                id="send-email"
              />
              <div className="space-y-2">
                <Button
                  className="w-full"
                  onClick={() => handleSubmit('draft')}
                  loading={loading}
                >
                  Enregistrer brouillon
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => handleSubmit('validate')}
                  loading={loading}
                >
                  Valider
                </Button>
                <Button
                  variant="primary"
                  className="w-full bg-primary-500 hover:bg-primary-600"
                  onClick={() => handleSubmit('send')}
                  loading={loading}
                >
                  Valider et envoyer
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
