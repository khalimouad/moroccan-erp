'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Textarea, DatePicker, Checkbox } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Plus, Trash2, Search, FileText, Calculator } from 'lucide-react'

const VAT_RATES = [
  { value: '0', label: '0% - Exonéré' },
  { value: '7', label: '7% - Super réduit' },
  { value: '10', label: '10% - Réduit' },
  { value: '14', label: '14% - Réduit' },
  { value: '20', label: '20% - Normal' },
]

const VALIDITY_PERIODS = [
  { value: '7', label: '7 jours' },
  { value: '14', label: '14 jours' },
  { value: '30', label: '30 jours' },
  { value: '60', label: '60 jours' },
  { value: '90', label: '90 jours' },
]

interface QuoteLine {
  id: string
  productCode: string
  description: string
  quantity: number
  unit: string
  unitPrice: number
  vatRate: number
  discount: number
  total: number
}

export default function NewQuotePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [quote, setQuote] = useState({
    number: 'DEV-2024-0001',
    date: new Date().toISOString().split('T')[0],
    validityDays: '30',
    validUntil: '',
    customer: null as any,
    customerRef: '',
    notes: '',
    terms: 'Devis valable 30 jours. Livraison sous 48h après confirmation.',
  })
  
  const [lines, setLines] = useState<QuoteLine[]>([
    { id: '1', productCode: '', description: '', quantity: 1, unit: 'PCS', unitPrice: 0, vatRate: 20, discount: 0, total: 0 },
  ])
  
  // Calculate valid until date
  const calculateValidUntil = () => {
    const date = new Date(quote.date)
    date.setDate(date.getDate() + parseInt(quote.validityDays))
    return date.toISOString().split('T')[0]
  }
  
  const updateLine = (id: string, field: keyof QuoteLine, value: any) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const updated = { ...line, [field]: value }
        const subtotal = updated.quantity * updated.unitPrice
        updated.total = subtotal * (1 - updated.discount / 100)
        return updated
      }
      return line
    }))
  }
  
  const addLine = () => {
    setLines([...lines, { id: Date.now().toString(), productCode: '', description: '', quantity: 1, unit: 'PCS', unitPrice: 0, vatRate: 20, discount: 0, total: 0 }])
  }
  
  const removeLine = (id: string) => {
    if (lines.length > 1) setLines(lines.filter(l => l.id !== id))
  }
  
  const totals = lines.reduce((acc, line) => ({
    subtotal: acc.subtotal + line.total,
    vat: acc.vat + (line.total * line.vatRate / 100),
    total: acc.total + line.total * (1 + line.vatRate / 100),
  }), { subtotal: 0, vat: 0, total: 0 })
  
  const handleSubmit = async (status: 'draft' | 'send') => {
    setLoading(true)
    try {
      console.log({ quote, lines, totals, status })
      router.push('/sales/quotations')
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
          <h1 className="text-2xl font-bold text-gray-900">Nouveau Devis</h1>
          <p className="text-gray-600 mt-1">Créer un devis client</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Quote Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations devis</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="N° Devis" value={quote.number} onChange={(e) => setQuote({...quote, number: e.target.value})} required />
              <DatePicker label="Date" value={quote.date} onChange={(e) => setQuote({...quote, date: e.target.value})} required />
              <Select label="Validité" value={quote.validityDays} onChange={(e) => setQuote({...quote, validityDays: e.target.value})} options={VALIDITY_PERIODS} />
              <DatePicker label="Valide jusqu'au" value={quote.validUntil || calculateValidUntil()} disabled />
            </div>
          </Card>
          
          {/* Customer */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Client</h2>
            {quote.customer ? (
              <div className="border border-gray-200 rounded-lg p-4 flex justify-between items-start">
                <div>
                  <p className="font-semibold">{quote.customer.name}</p>
                  <p className="text-sm text-gray-500">ICE: {quote.customer.ice}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setQuote({...quote, customer: null})}>Changer</Button>
              </div>
            ) : (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Rechercher un client..." className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg" />
              </div>
            )}
            <div className="mt-4">
              <Input label="Référence client" value={quote.customerRef} onChange={(e) => setQuote({...quote, customerRef: e.target.value})} placeholder="Optionnel" />
            </div>
          </Card>
          
          {/* Lines */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Lignes du devis</h2>
              <Button variant="outline" size="sm" onClick={addLine}><Plus className="w-4 h-4 mr-1" /> Ajouter</Button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
                    <th className="text-left pb-2">Code</th>
                    <th className="text-left pb-2">Désignation</th>
                    <th className="text-center pb-2">Qté</th>
                    <th className="text-center pb-2">Unité</th>
                    <th className="text-right pb-2">PU HT</th>
                    <th className="text-center pb-2">TVA</th>
                    <th className="text-right pb-2">Rem %</th>
                    <th className="text-right pb-2">Total</th>
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line) => (
                    <tr key={line.id} className="border-b border-gray-100">
                      <td className="py-2 pr-2">
                        <input type="text" className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm" value={line.productCode} onChange={(e) => updateLine(line.id, 'productCode', e.target.value)} />
                      </td>
                      <td className="py-2 pr-2">
                        <input type="text" className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm" value={line.description} onChange={(e) => updateLine(line.id, 'description', e.target.value)} placeholder="Description" />
                      </td>
                      <td className="py-2 px-1">
                        <input type="number" min="0" className="w-16 px-2 py-1.5 border border-gray-300 rounded text-sm text-center" value={line.quantity} onChange={(e) => updateLine(line.id, 'quantity', parseFloat(e.target.value) || 0)} />
                      </td>
                      <td className="py-2 px-1">
                        <select className="px-2 py-1.5 border border-gray-300 rounded text-sm" value={line.unit} onChange={(e) => updateLine(line.id, 'unit', e.target.value)}>
                          <option value="PCS">PCS</option>
                          <option value="KG">KG</option>
                          <option value="M">M</option>
                          <option value="L">L</option>
                          <option value="H">H</option>
                        </select>
                      </td>
                      <td className="py-2 px-1">
                        <input type="number" min="0" step="0.01" className="w-24 px-2 py-1.5 border border-gray-300 rounded text-sm text-right" value={line.unitPrice} onChange={(e) => updateLine(line.id, 'unitPrice', parseFloat(e.target.value) || 0)} />
                      </td>
                      <td className="py-2 px-1">
                        <select className="px-2 py-1.5 border border-gray-300 rounded text-sm" value={line.vatRate} onChange={(e) => updateLine(line.id, 'vatRate', parseInt(e.target.value))}>
                          {VAT_RATES.map(r => <option key={r.value} value={r.value}>{r.value}%</option>)}
                        </select>
                      </td>
                      <td className="py-2 px-1">
                        <input type="number" min="0" max="100" className="w-16 px-2 py-1.5 border border-gray-300 rounded text-sm text-right" value={line.discount} onChange={(e) => updateLine(line.id, 'discount', parseFloat(e.target.value) || 0)} />
                      </td>
                      <td className="py-2 pl-2 text-right font-medium text-sm">{line.total.toLocaleString('fr-MA')}</td>
                      <td className="py-2 pl-2">
                        <button className="text-gray-400 hover:text-red-500" onClick={() => removeLine(line.id)}><Trash2 className="w-4 h-4" /></button>
                      </td>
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
                <div className="flex justify-between text-base font-bold pt-2 border-t"><span>Total TTC</span><span className="text-primary-600">{totals.total.toLocaleString('fr-MA')} MAD</span></div>
              </div>
            </div>
          </Card>
          
          {/* Notes */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Conditions</h2>
            <div className="space-y-4">
              <Textarea label="Notes" value={quote.notes} onChange={(e) => setQuote({...quote, notes: e.target.value})} placeholder="Notes affichées sur le devis..." rows={2} />
              <Textarea label="Conditions" value={quote.terms} onChange={(e) => setQuote({...quote, terms: e.target.value})} placeholder="Conditions de vente..." rows={2} />
            </div>
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Aperçu</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">N° Devis</span><span className="font-medium">{quote.number}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Validité</span><span className="font-medium">{quote.validityDays} jours</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Client</span><span className="font-medium">{quote.customer?.name || '-'}</span></div>
              <div className="border-t pt-2 mt-2 flex justify-between font-bold"><span>Total TTC</span><span className="text-primary-600">{totals.total.toLocaleString('fr-MA')} MAD</span></div>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Conversion</h2>
            <p className="text-sm text-gray-600 mb-3">Une fois le devis accepté, vous pourrez le convertir en:</p>
            <ul className="text-sm space-y-1 text-gray-500">
              <li>• Bon de commande (BC)</li>
              <li>• Facture directe</li>
            </ul>
          </Card>
          
          <Card>
            <div className="space-y-2">
              <Checkbox label="Envoyer par email après création" />
              <Button className="w-full" variant="outline" onClick={() => handleSubmit('draft')} loading={loading}>Enregistrer brouillon</Button>
              <Button className="w-full bg-primary-500 hover:bg-primary-600" onClick={() => handleSubmit('send')} loading={loading}>Créer et envoyer</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
