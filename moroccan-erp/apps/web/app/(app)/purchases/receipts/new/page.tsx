'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, DatePicker, Textarea } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Plus, Trash2, Search, CheckCircle, AlertTriangle } from 'lucide-react'

const WAREHOUSES = [
  { value: 'casa', label: 'Casablanca - Principal' },
  { value: 'rabat', label: 'Rabat - Distribution' },
  { value: 'tanger', label: 'Tanger - Logistique' },
]

interface ReceptionLine {
  id: string
  productId: string
  productCode: string
  productName: string
  ordered: number
  received: number
  difference: number
  unitPrice: number
  unit: string
  qualityOk: boolean
  notes: string
}

export default function NewReceptionPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [reception, setReception] = useState({
    number: 'BR-2024-0001',
    date: new Date().toISOString().split('T')[0],
    purchaseOrder: null as any,
    supplier: null as any,
    warehouse: 'casa',
    supplierBl: '',
    notes: '',
    discrepancyAction: 'accept' as 'accept' | 'reject' | 'partial',
  })
  
  // Mock lines from purchase order
  const [lines, setLines] = useState<ReceptionLine[]>([
    { id: '1', productId: '1', productCode: 'PRD-001', productName: 'Produit Alpha', ordered: 100, received: 100, difference: 0, unitPrice: 450, unit: 'PCS', qualityOk: true, notes: '' },
    { id: '2', productId: '2', productCode: 'PRD-002', productName: 'Produit Beta', ordered: 50, received: 48, difference: -2, unitPrice: 120, unit: 'KG', qualityOk: true, notes: '' },
    { id: '3', productId: '3', productCode: 'PRD-003', productName: 'Produit Gamma', ordered: 25, received: 25, difference: 0, unitPrice: 85, unit: 'L', qualityOk: true, notes: '' },
  ])
  
  const updateLine = (id: string, field: keyof ReceptionLine, value: any) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const updated = { ...line, [field]: value }
        updated.difference = updated.received - updated.ordered
        return updated
      }
      return line
    }))
  }
  
  const hasDiscrepancies = lines.some(l => l.difference !== 0 || !l.qualityOk)
  
  const totalReceived = lines.reduce((sum, l) => sum + (l.received * l.unitPrice), 0)
  
  const handleSubmit = async () => {
    setLoading(true)
    try {
      console.log({ reception, lines })
      // Automation:
      // 1. Create stock movement (ENTRÉE)
      // 2. Update product quantities
      // 3. Recalculate CMUP
      router.push('/purchases/receipts')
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
          <h1 className="text-2xl font-bold text-gray-900">Nouvelle Réception</h1>
          <p className="text-gray-600 mt-1">Bon de Réception</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Reception Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations réception</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="N° BR" value={reception.number} onChange={(e) => setReception({...reception, number: e.target.value})} required />
              <DatePicker label="Date" value={reception.date} onChange={(e) => setReception({...reception, date: e.target.value})} required />
              <Input label="BC Référence" value={reception.purchaseOrder?.number || 'BCF-2024-0032'} disabled />
              <Input label="Fournisseur" value={reception.supplier?.name || 'Fournisseur Alpha'} disabled />
              <Input label="N° BL Fournisseur" value={reception.supplierBl} onChange={(e) => setReception({...reception, supplierBl: e.target.value})} placeholder="Optionnel" />
              <Select label="Entrepôt" value={reception.warehouse} onChange={(e) => setReception({...reception, warehouse: e.target.value})} options={WAREHOUSES} />
            </div>
          </Card>
          
          {/* Reception Lines */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Articles à réceptionner</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
                    <th className="text-left pb-2">Produit</th>
                    <th className="text-center pb-2">Commandé</th>
                    <th className="text-center pb-2">Reçu</th>
                    <th className="text-center pb-2">Écart</th>
                    <th className="text-center pb-2">Qualité</th>
                    <th className="text-right pb-2">PU HT</th>
                    <th className="text-right pb-2">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line) => (
                    <tr key={line.id} className={`border-b ${line.difference !== 0 || !line.qualityOk ? 'bg-orange-50' : ''}`}>
                      <td className="py-3">
                        <div>
                          <p className="font-medium text-gray-900">{line.productCode}</p>
                          <p className="text-sm text-gray-500">{line.productName}</p>
                        </div>
                      </td>
                      <td className="py-3 text-center">{line.ordered} {line.unit}</td>
                      <td className="py-3 px-2">
                        <input
                          type="number"
                          min="0"
                          className="w-20 px-2 py-1.5 border border-gray-300 rounded text-sm text-center mx-auto"
                          value={line.received}
                          onChange={(e) => updateLine(line.id, 'received', parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="py-3 text-center">
                        <span className={`font-medium ${line.difference === 0 ? 'text-gray-500' : line.difference > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {line.difference > 0 ? '+' : ''}{line.difference}
                        </span>
                      </td>
                      <td className="py-3 text-center">
                        <button
                          className={`p-1 rounded ${line.qualityOk ? 'text-green-600' : 'text-red-600'}`}
                          onClick={() => updateLine(line.id, 'qualityOk', !line.qualityOk)}
                        >
                          {line.qualityOk ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                        </button>
                      </td>
                      <td className="py-3 text-right">{line.unitPrice.toLocaleString('fr-MA')} MAD</td>
                      <td className="py-3 text-right font-medium">{(line.received * line.unitPrice).toLocaleString('fr-MA')} MAD</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Discrepancy Warning */}
            {hasDiscrepancies && (
              <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <h3 className="font-medium text-orange-900 mb-2">⚠ Écarts détectés</h3>
                <p className="text-sm text-orange-700 mb-3">
                  Certains articles présentent des différences entre la commande et la réception.
                </p>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="discrepancy" value="accept" checked={reception.discrepancyAction === 'accept'} onChange={() => setReception({...reception, discrepancyAction: 'accept'})} />
                    Accepter tout (créer un avoir fournisseur)
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="discrepancy" value="reject" checked={reception.discrepancyAction === 'reject'} onChange={() => setReception({...reception, discrepancyAction: 'reject'})} />
                    Refuser les non conformes (retour)
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="discrepancy" value="partial" checked={reception.discrepancyAction === 'partial'} onChange={() => setReception({...reception, discrepancyAction: 'partial'})} />
                    Accepter avec réserves
                  </label>
                </div>
              </div>
            )}
            
            {/* Total */}
            <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end">
              <div className="text-right">
                <p className="text-sm text-gray-500">Total réceptionné</p>
                <p className="text-2xl font-bold text-purchases-DEFAULT">{totalReceived.toLocaleString('fr-MA')} MAD</p>
              </div>
            </div>
          </Card>
          
          {/* Notes */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Commentaires</h2>
            <Textarea
              value={reception.notes}
              onChange={(e) => setReception({...reception, notes: e.target.value})}
              placeholder="Observations sur la réception..."
              rows={3}
            />
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Automatisation</h2>
            <p className="text-sm text-gray-600 mb-3">Sur validation, le système va:</p>
            <ul className="text-sm space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Créer un mouvement d'entrée stock
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Mettre à jour les quantités produits
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Recalculer le CMUP
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Lier à la commande fournisseur
              </li>
            </ul>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Chaîne documentaire</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs">1</span>
                <span>Demande de prix</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs">2</span>
                <span>BC Fournisseur</span>
              </div>
              <div className="flex items-center gap-2 text-purchases-DEFAULT font-medium">
                <span className="w-6 h-6 rounded-full bg-purchases-light border border-purchases-DEFAULT flex items-center justify-center text-xs">3</span>
                <span>Réception ✓</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs">4</span>
                <span>Facture fournisseur</span>
              </div>
            </div>
          </Card>
          
          <Card>
            <Button className="w-full bg-purchases-DEFAULT hover:bg-purchases-dark" onClick={handleSubmit} loading={loading}>
              Valider la réception
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
