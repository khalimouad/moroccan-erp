'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, DatePicker, Textarea } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Search, CheckCircle, FileText, TrendingDown } from 'lucide-react'

const VAT_RATES = [
  { value: '0', label: '0% - Exonéré' },
  { value: '7', label: '7%' },
  { value: '10', label: '10%' },
  { value: '14', label: '14%' },
  { value: '20', label: '20%' },
]

interface CreditLine {
  id: string
  invoiceNumber: string
  invoiceDate: string
  originalAmount: number
  creditedQty: number
  originalQty: number
  unitPrice: number
  vatRate: number
  total: number
}

export default function NewCreditNotePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [credit, setCredit] = useState({
    number: 'AV-2024-0001',
    date: new Date().toISOString().split('T')[0],
    originalInvoice: '',
    customer: null as any,
    reason: 'return',
    notes: '',
  })
  
  const [lines, setLines] = useState<CreditLine[]>([
    { id: '1', invoiceNumber: 'FAC-2024-0156', invoiceDate: '15/02/2024', originalAmount: 57000, originalQty: 100, creditedQty: 10, unitPrice: 450, vatRate: 20, total: 4500 },
  ])
  
  const updateLine = (id: string, field: keyof CreditLine, value: any) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const updated = { ...line, [field]: value }
        updated.total = updated.creditedQty * updated.unitPrice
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
  
  const handleSubmit = async (status: 'draft' | 'validate') => {
    setLoading(true)
    try {
      console.log({ credit, lines, totals, status })
      router.push('/invoicing/credit-notes')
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
          <h1 className="text-2xl font-bold text-gray-900">Nouvel Avoir</h1>
          <p className="text-gray-600 mt-1">Note de crédit client</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Credit Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations avoir</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="N° Avoir" value={credit.number} onChange={(e) => setCredit({...credit, number: e.target.value})} required />
              <DatePicker label="Date" value={credit.date} onChange={(e) => setCredit({...credit, date: e.target.value})} required />
              <Input label="Facture originale" value={credit.originalInvoice} onChange={(e) => setCredit({...credit, originalInvoice: e.target.value})} placeholder="FAC-2024-XXXX" />
              <Select
                label="Motif"
                value={credit.reason}
                onChange={(e) => setCredit({...credit, reason: e.target.value})}
                options={[
                  { value: 'return', label: 'Retour marchandise' },
                  { value: 'discount', label: 'Remise commerciale' },
                  { value: 'error', label: 'Erreur de facturation' },
                  { value: 'other', label: 'Autre' },
                ]}
              />
            </div>
          </Card>
          
          {/* Customer */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Client</h2>
            {credit.customer ? (
              <div className="border border-gray-200 rounded-lg p-4 flex justify-between items-start">
                <div>
                  <p className="font-semibold">{credit.customer.name}</p>
                  <p className="text-sm text-gray-500">ICE: {credit.customer.ice}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setCredit({...credit, customer: null})}>Changer</Button>
              </div>
            ) : (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Rechercher un client..." className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg" />
              </div>
            )}
          </Card>
          
          {/* Lines */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Lignes à créditer</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
                    <th className="text-left pb-2">Facture</th>
                    <th className="text-left pb-2">Produit</th>
                    <th className="text-center pb-2">Qté originale</th>
                    <th className="text-center pb-2">Qté créditée</th>
                    <th className="text-right pb-2">PU HT</th>
                    <th className="text-center pb-2">TVA</th>
                    <th className="text-right pb-2">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line) => (
                    <tr key={line.id} className="border-b border-gray-100">
                      <td className="py-2 pr-2 text-sm">{line.invoiceNumber}</td>
                      <td className="py-2 pr-2">
                        <input type="text" className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm" placeholder="Description" />
                      </td>
                      <td className="py-2 text-center text-gray-600">{line.originalQty}</td>
                      <td className="py-2 px-1">
                        <input type="number" min="0" max={line.originalQty} className="w-16 px-2 py-1.5 border border-gray-300 rounded text-sm text-center" value={line.creditedQty} onChange={(e) => updateLine(line.id, 'creditedQty', parseInt(e.target.value) || 0)} />
                      </td>
                      <td className="py-2 px-1">
                        <input type="number" step="0.01" className="w-24 px-2 py-1.5 border border-gray-300 rounded text-sm text-right" value={line.unitPrice} onChange={(e) => updateLine(line.id, 'unitPrice', parseFloat(e.target.value) || 0)} />
                      </td>
                      <td className="py-2 px-1">
                        <select className="px-2 py-1.5 border border-gray-300 rounded text-sm" value={line.vatRate} onChange={(e) => updateLine(line.id, 'vatRate', parseInt(e.target.value))}>
                          {VAT_RATES.map(r => <option key={r.value} value={r.value}>{r.value}%</option>)}
                        </select>
                      </td>
                      <td className="py-2 pl-2 text-right font-medium">{line.total.toLocaleString('fr-MA')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Totals */}
            <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end">
              <div className="w-64 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Total HT</span><span className="font-medium">{totals.subtotal.toLocaleString('fr-MA')} MAD</span></div>
                <div className="flex justify-between"><span className="text-gray-600">TVA</span><span className="font-medium">{totals.vat.toLocaleString('fr-MA')} MAD</span></div>
                <div className="flex justify-between text-base font-bold pt-2 border-t"><span>Total TTC</span><span className="text-red-600">-{totals.total.toLocaleString('fr-MA')} MAD</span></div>
              </div>
            </div>
          </Card>
          
          {/* Notes */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
            <Textarea value={credit.notes} onChange={(e) => setCredit({...credit, notes: e.target.value})} placeholder="Motif de l'avoir..." rows={2} />
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-red-50 border-red-200">
            <h3 className="font-semibold text-red-900 mb-2">Avoir Client</h3>
            <p className="text-sm text-red-700 mb-4">
              Cet avoir réduira le montant dû par le client ou créera un crédit.
            </p>
            <div className="text-center">
              <TrendingDown className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-red-700">-{totals.total.toLocaleString('fr-MA')} MAD</p>
            </div>
          </Card>
          
          <Card>
            <h3 className="font-semibold text-gray-900 mb-3">Sur validation</h3>
            <ul className="text-sm space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Écriture comptable (VTE)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                TVA ajustée
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Crédit client mis à jour
              </li>
            </ul>
          </Card>
          
          <Card>
            <div className="space-y-2">
              <Button className="w-full" onClick={() => handleSubmit('validate')} loading={loading}>
                Valider l'avoir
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
