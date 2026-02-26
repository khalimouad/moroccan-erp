'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, DatePicker, Textarea } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Search, FileText, AlertTriangle, CheckCircle, Link2 } from 'lucide-react'

const VAT_RATES = [
  { value: '0', label: '0% - Exonéré' },
  { value: '7', label: '7%' },
  { value: '10', label: '10%' },
  { value: '14', label: '14%' },
  { value: '20', label: '20%' },
]

interface InvoiceLine {
  id: string
  productCode: string
  description: string
  ordered: number
  received: number
  invoiced: number
  difference: number
  unitPrice: number
  vatRate: number
  total: number
}

export default function NewSupplierInvoicePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [invoice, setInvoice] = useState({
    number: 'FAC-FRS-2024-0001',
    supplierInvoiceNumber: '',
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    supplier: null as any,
    purchaseOrder: '',
    receptionNote: '',
    notes: '',
  })
  
  // Mock lines from reception
  const [lines, setLines] = useState<InvoiceLine[]>([
    { id: '1', productCode: 'PRD-001', description: 'Produit Alpha', ordered: 100, received: 100, invoiced: 100, difference: 0, unitPrice: 450, vatRate: 20, total: 45000 },
    { id: '2', productCode: 'PRD-002', description: 'Produit Beta', ordered: 50, received: 48, invoiced: 48, difference: 0, unitPrice: 120, vatRate: 20, total: 5760 },
  ])
  
  const updateLine = (id: string, field: keyof InvoiceLine, value: any) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const updated = { ...line, [field]: value }
        updated.difference = updated.invoiced - updated.received
        updated.total = updated.invoiced * updated.unitPrice
        return updated
      }
      return line
    }))
  }
  
  const totals = lines.reduce((acc, line) => ({
    subtotal: acc.subtotal + line.total,
    vat: acc.vat + (line.total * line.vatRate / 100),
    total: acc.total + line.total * (1 + line.vatRate / 100),
  }), { subtotal: 0, vat: 0, total: 0 })
  
  // Three-way match check
  const purchaseOrderAmount = 54000
  const matchStatus = Math.abs(totals.total - purchaseOrderAmount) < 0.01 ? 'matched' : 'discrepancy'
  
  const handleSubmit = async (status: 'draft' | 'validate') => {
    setLoading(true)
    try {
      console.log({ invoice, lines, totals, status })
      // Automation:
      // 1. Create journal entry (ACH)
      // 2. Record VAT deductible
      // 3. Update supplier balance
      router.push('/purchases/invoices')
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouvelle Facture Fournisseur</h1>
          <p className="text-gray-600 mt-1">Rapprochement commande/réception/facture</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Invoice Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations facture</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="N° Facture interne" value={invoice.number} onChange={(e) => setInvoice({...invoice, number: e.target.value})} required />
              <Input label="N° Facture fournisseur" value={invoice.supplierInvoiceNumber} onChange={(e) => setInvoice({...invoice, supplierInvoiceNumber: e.target.value})} required placeholder="FAC-2024-0123" />
              <DatePicker label="Date facture" value={invoice.date} onChange={(e) => setInvoice({...invoice, date: e.target.value})} required />
              <DatePicker label="Date d'échéance" value={invoice.dueDate} onChange={(e) => setInvoice({...invoice, dueDate: e.target.value})} required />
            </div>
          </Card>
          
          {/* Supplier */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Fournisseur</h2>
            {invoice.supplier ? (
              <div className="border border-gray-200 rounded-lg p-4 flex justify-between items-start">
                <div>
                  <p className="font-semibold">{invoice.supplier.name}</p>
                  <p className="text-sm text-gray-500">ICE: {invoice.supplier.ice}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setInvoice({...invoice, supplier: null})}>Changer</Button>
              </div>
            ) : (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Rechercher un fournisseur..." className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg" />
              </div>
            )}
          </Card>
          
          {/* Three-way Match */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Documents liés</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">BC Fournisseur</label>
                <div className="flex items-center gap-2">
                  <Link2 className="w-4 h-4 text-gray-400" />
                  <input type="text" value="BCF-2024-0032" className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50" readOnly />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Bon de réception</label>
                <div className="flex items-center gap-2">
                  <Link2 className="w-4 h-4 text-gray-400" />
                  <input type="text" value="BR-2024-0001" className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50" readOnly />
                </div>
              </div>
            </div>
            
            {/* Match Status */}
            {matchStatus === 'matched' ? (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm text-green-700 font-medium">3-way match réussi ✓</span>
              </div>
            ) : (
              <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span className="text-sm text-orange-700 font-medium">
                  Écart détecté: Facture {(totals.total - purchaseOrderAmount).toLocaleString('fr-MA')} MAD différent du BC
                </span>
              </div>
            )}
          </Card>
          
          {/* Invoice Lines */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Lignes facture</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
                    <th className="text-left pb-2">Produit</th>
                    <th className="text-center pb-2">BC</th>
                    <th className="text-center pb-2">BR</th>
                    <th className="text-center pb-2">Facturé</th>
                    <th className="text-center pb-2">Écart</th>
                    <th className="text-right pb-2">PU HT</th>
                    <th className="text-center pb-2">TVA</th>
                    <th className="text-right pb-2">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line) => (
                    <tr key={line.id} className="border-b border-gray-100">
                      <td className="py-3">
                        <p className="font-medium">{line.productCode}</p>
                        <p className="text-xs text-gray-500">{line.description}</p>
                      </td>
                      <td className="py-3 text-center text-gray-600">{line.ordered}</td>
                      <td className="py-3 text-center text-gray-600">{line.received}</td>
                      <td className="py-3 text-center">
                        <input
                          type="number"
                          min="0"
                          className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center"
                          value={line.invoiced}
                          onChange={(e) => updateLine(line.id, 'invoiced', parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="py-3 text-center">
                        <span className={`font-medium ${line.difference === 0 ? 'text-gray-500' : 'text-orange-600'}`}>
                          {line.difference > 0 ? '+' : ''}{line.difference}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <input
                          type="number"
                          step="0.01"
                          className="w-24 px-2 py-1 border border-gray-300 rounded text-sm text-right"
                          value={line.unitPrice}
                          onChange={(e) => updateLine(line.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="py-3 text-center">
                        <select className="px-2 py-1 border border-gray-300 rounded text-sm" value={line.vatRate} onChange={(e) => updateLine(line.id, 'vatRate', parseInt(e.target.value))}>
                          {VAT_RATES.map(r => <option key={r.value} value={r.value}>{r.value}%</option>)}
                        </select>
                      </td>
                      <td className="py-3 text-right font-medium">{line.total.toLocaleString('fr-MA')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Totals */}
            <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end">
              <div className="w-64 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Total HT</span><span className="font-medium">{totals.subtotal.toLocaleString('fr-MA')} MAD</span></div>
                <div className="flex justify-between"><span className="text-gray-600">TVA récupérable</span><span className="font-medium">{totals.vat.toLocaleString('fr-MA')} MAD</span></div>
                <div className="flex justify-between text-base font-bold pt-2 border-t"><span>Total TTC</span><span className="text-purchases-DEFAULT">{totals.total.toLocaleString('fr-MA')} MAD</span></div>
              </div>
            </div>
          </Card>
          
          {/* Notes */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
            <Textarea value={invoice.notes} onChange={(e) => setInvoice({...invoice, notes: e.target.value})} placeholder="Commentaires..." rows={2} />
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Rapprochement</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Montant BC</span>
                <span className="font-medium">{purchaseOrderAmount.toLocaleString('fr-MA')} MAD</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Montant BR</span>
                <span className="font-medium">50,760 MAD</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Montant Facture</span>
                <span className="font-medium">{totals.total.toLocaleString('fr-MA')} MAD</span>
              </div>
              <div className="border-t pt-2 flex justify-between">
                <span>Écart</span>
                <span className={Math.abs(totals.total - purchaseOrderAmount) < 0.01 ? 'text-green-600 font-medium' : 'text-orange-600 font-bold'}>
                  {(totals.total - purchaseOrderAmount).toLocaleString('fr-MA')} MAD
                </span>
              </div>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Automatisation</h2>
            <ul className="text-sm space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Écriture comptable (ACH)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                TVA récupérable
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Dette fournisseur
              </li>
            </ul>
          </Card>
          
          <Card>
            <div className="space-y-2">
              <Button className="w-full bg-purchases-DEFAULT hover:bg-purchases-dark" onClick={() => handleSubmit('validate')} loading={loading}>
                Valider la facture
              </Button>
              <Button variant="outline" className="w-full" onClick={() => handleSubmit('draft')}>
                Enregistrer brouillon
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
