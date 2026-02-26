'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, DatePicker, Textarea } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Plus, Trash2, Search, ShoppingCart, Calculator } from 'lucide-react'

const VAT_RATES = [
  { value: '0', label: '0% - Exonéré' },
  { value: '7', label: '7%' },
  { value: '10', label: '10%' },
  { value: '14', label: '14%' },
  { value: '20', label: '20%' },
]

const PAYMENT_TERMS = [
  { value: 'immediate', label: 'Comptant' },
  { value: '15', label: '15 jours' },
  { value: '30', label: '30 jours' },
  { value: '45', label: '45 jours' },
  { value: '60', label: '60 jours' },
  { value: '90', label: '90 jours' },
]

const WAREHOUSES = [
  { value: 'casa', label: 'Casablanca - Principal' },
  { value: 'rabat', label: 'Rabat - Distribution' },
  { value: 'tanger', label: 'Tanger - Logistique' },
]

interface OrderLine {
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

export default function NewPurchaseOrderPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [order, setOrder] = useState({
    number: 'BCF-2024-0001',
    date: new Date().toISOString().split('T')[0],
    expectedDelivery: '',
    supplier: null as any,
    supplierRef: '',
    requestRef: '',
    warehouse: 'casa',
    paymentTerms: '30',
    notes: '',
  })
  
  const [lines, setLines] = useState<OrderLine[]>([
    { id: '1', productCode: '', description: '', quantity: 1, unit: 'PCS', unitPrice: 0, vatRate: 20, discount: 0, total: 0 },
  ])
  
  const updateLine = (id: string, field: keyof OrderLine, value: any) => {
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
      console.log({ order, lines, totals, status })
      router.push('/purchases/orders')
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
          <h1 className="text-2xl font-bold text-gray-900">Nouvelle Commande Fournisseur</h1>
          <p className="text-gray-600 mt-1">Bon de Commande</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Order Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations commande</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="N° BC" value={order.number} onChange={(e) => setOrder({...order, number: e.target.value})} required />
              <DatePicker label="Date" value={order.date} onChange={(e) => setOrder({...order, date: e.target.value})} required />
              <DatePicker label="Livraison prévue" value={order.expectedDelivery} onChange={(e) => setOrder({...order, expectedDelivery: e.target.value})} required />
              <Select label="Entrepôt de livraison" value={order.warehouse} onChange={(e) => setOrder({...order, warehouse: e.target.value})} options={WAREHOUSES} />
              <Input label="Réf fournisseur" value={order.supplierRef} onChange={(e) => setOrder({...order, supplierRef: e.target.value})} placeholder="Optionnel" />
              <Input label="Réf demande d'achat" value={order.requestRef} onChange={(e) => setOrder({...order, requestRef: e.target.value})} placeholder="Optionnel" />
            </div>
          </Card>
          
          {/* Supplier */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Fournisseur</h2>
            {order.supplier ? (
              <div className="border border-gray-200 rounded-lg p-4 flex justify-between items-start">
                <div>
                  <p className="font-semibold">{order.supplier.name}</p>
                  <p className="text-sm text-gray-500">ICE: {order.supplier.ice}</p>
                  <p className="text-sm text-gray-500">RC: {order.supplier.rc}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setOrder({...order, supplier: null})}>Changer</Button>
              </div>
            ) : (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Rechercher un fournisseur..." className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg" />
              </div>
            )}
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Select label="Conditions de paiement" value={order.paymentTerms} onChange={(e) => setOrder({...order, paymentTerms: e.target.value})} options={PAYMENT_TERMS} />
            </div>
          </Card>
          
          {/* Lines */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Lignes de commande</h2>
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
                <div className="flex justify-between"><span className="text-gray-600">TVA récupérable</span><span className="font-medium">{totals.vat.toLocaleString('fr-MA')} MAD</span></div>
                <div className="flex justify-between text-base font-bold pt-2 border-t"><span>Total TTC</span><span className="text-purchases-DEFAULT">{totals.total.toLocaleString('fr-MA')} MAD</span></div>
              </div>
            </div>
          </Card>
          
          {/* Notes */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
            <Textarea value={order.notes} onChange={(e) => setOrder({...order, notes: e.target.value})} placeholder="Instructions, conditions..." rows={2} />
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Résumé</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">N° BC</span><span className="font-medium">{order.number}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Fournisseur</span><span className="font-medium">{order.supplier?.name || '-'}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Livraison</span><span className="font-medium">{order.expectedDelivery || '-'}</span></div>
              <div className="border-t pt-2 mt-2 flex justify-between font-bold"><span>Total TTC</span><span className="text-purchases-DEFAULT">{totals.total.toLocaleString('fr-MA')} MAD</span></div>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Chaîne documentaire</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs">1</span>
                <span>Demande de prix</span>
              </div>
              <div className="flex items-center gap-2 text-purchases-DEFAULT font-medium">
                <span className="w-6 h-6 rounded-full bg-purchases-light border border-purchases-DEFAULT flex items-center justify-center text-xs">2</span>
                <span>BC Fournisseur ✓</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs">3</span>
                <span>Bon de réception</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs">4</span>
                <span>Facture fournisseur</span>
              </div>
            </div>
          </Card>
          
          <Card>
            <div className="space-y-2">
              <Button className="w-full bg-purchases-DEFAULT hover:bg-purchases-dark" onClick={() => handleSubmit('send')} loading={loading}>
                Commander
              </Button>
              <Button variant="outline" className="w-full" onClick={() => handleSubmit('draft')} loading={loading}>
                Enregistrer brouillon
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
