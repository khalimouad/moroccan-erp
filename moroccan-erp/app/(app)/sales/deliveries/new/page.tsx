'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, DatePicker, Textarea, Checkbox } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Plus, Trash2, Search, Truck, Check } from 'lucide-react'

const WAREHOUSES = [
  { value: 'casa', label: 'Casablanca - Principal' },
  { value: 'rabat', label: 'Rabat - Distribution' },
  { value: 'tanger', label: 'Tanger - Logistique' },
]

interface DeliveryLine {
  id: string
  productId: string
  productCode: string
  productName: string
  ordered: number
  delivered: number
  remaining: number
  unit: string
  location: string
}

export default function NewDeliveryPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [delivery, setDelivery] = useState({
    number: 'BL-2024-0001',
    date: new Date().toISOString().split('T')[0],
    salesOrder: null as any,
    customer: null as any,
    warehouse: 'casa',
    
    // Delivery address (can differ from billing)
    deliveryName: '',
    deliveryAddress: '',
    deliveryCity: '',
    deliveryPhone: '',
    
    // Transport
    carrier: '',
    trackingNumber: '',
    
    // Customer signature
    recipientName: '',
    recipientCin: '',
    
    notes: '',
    partialDelivery: false,
  })
  
  // Mock lines from sales order
  const [lines, setLines] = useState<DeliveryLine[]>([
    { id: '1', productId: '1', productCode: 'PRD-001', productName: 'Produit Alpha', ordered: 100, delivered: 100, remaining: 0, unit: 'PCS', location: 'A-01' },
    { id: '2', productId: '2', productCode: 'PRD-002', productName: 'Produit Beta', ordered: 50, delivered: 50, remaining: 0, unit: 'KG', location: 'A-02' },
    { id: '3', productId: '3', productCode: 'PRD-003', productName: 'Produit Gamma', ordered: 25, delivered: 25, remaining: 0, unit: 'L', location: 'B-01' },
  ])
  
  const updateLine = (id: string, field: keyof DeliveryLine, value: any) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const updated = { ...line, [field]: value }
        updated.remaining = line.ordered - updated.delivered
        return updated
      }
      return line
    }))
  }
  
  const totalDelivered = lines.reduce((sum, l) => sum + l.delivered, 0)
  const totalOrdered = lines.reduce((sum, l) => sum + l.ordered, 0)
  const isComplete = totalDelivered === totalOrdered
  
  const handleSubmit = async () => {
    setLoading(true)
    try {
      console.log({ delivery, lines })
      // Automation:
      // 1. Create stock movement (SORTIE)
      // 2. Decrease product quantities
      // 3. Update order status
      // 4. Allow invoice creation
      router.push('/sales/deliveries')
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
          <h1 className="text-2xl font-bold text-gray-900">Nouveau Bon de Livraison</h1>
          <p className="text-gray-600 mt-1">Bon de Livraison Client</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations livraison</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="N° BL" value={delivery.number} onChange={(e) => setDelivery({...delivery, number: e.target.value})} required />
              <DatePicker label="Date" value={delivery.date} onChange={(e) => setDelivery({...delivery, date: e.target.value})} required />
              <Input label="BC Référence" value={delivery.salesOrder?.number || 'BC-2024-0048'} disabled />
              <Select label="Entrepôt source" value={delivery.warehouse} onChange={(e) => setDelivery({...delivery, warehouse: e.target.value})} options={WAREHOUSES} />
            </div>
          </Card>
          
          {/* Customer & Delivery Address */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Adresse de livraison</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Client" value={delivery.customer?.name || 'Client XYZ SARL'} disabled className="sm:col-span-2" />
              <Input label="Nom destinataire" value={delivery.deliveryName} onChange={(e) => setDelivery({...delivery, deliveryName: e.target.value})} placeholder="Si différent du client" />
              <Input label="Téléphone" value={delivery.deliveryPhone} onChange={(e) => setDelivery({...delivery, deliveryPhone: e.target.value})} placeholder="+212 6 XX XX XX XX" />
              <div className="sm:col-span-2">
                <Input label="Adresse de livraison" value={delivery.deliveryAddress} onChange={(e) => setDelivery({...delivery, deliveryAddress: e.target.value})} placeholder="Adresse complète" />
              </div>
              <Input label="Ville" value={delivery.deliveryCity} onChange={(e) => setDelivery({...delivery, deliveryCity: e.target.value})} />
            </div>
          </Card>
          
          {/* Delivery Lines */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Articles à livrer</h2>
              <Checkbox
                label="Livraison partielle"
                checked={delivery.partialDelivery}
                onChange={(e) => setDelivery({...delivery, partialDelivery: e.target.checked})}
              />
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
                    <th className="text-left pb-2">Produit</th>
                    <th className="text-center pb-2">Commandé</th>
                    <th className="text-center pb-2">À livrer</th>
                    <th className="text-center pb-2">Reste</th>
                    <th className="text-center pb-2">Emplacement</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line) => (
                    <tr key={line.id} className="border-b border-gray-100">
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
                          max={line.ordered}
                          className="w-20 px-2 py-1.5 border border-gray-300 rounded text-sm text-center"
                          value={line.delivered}
                          onChange={(e) => updateLine(line.id, 'delivered', Math.min(parseInt(e.target.value) || 0, line.ordered))}
                        />
                      </td>
                      <td className="py-3 text-center">
                        <span className={line.remaining > 0 ? 'text-orange-600 font-medium' : 'text-gray-500'}>
                          {line.remaining}
                        </span>
                      </td>
                      <td className="py-3 text-center text-sm text-gray-500">{line.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Summary */}
            <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">
                  Total: {totalDelivered} / {totalOrdered} articles
                </span>
                {isComplete ? (
                  <span className="flex items-center gap-1 text-green-600 text-sm font-medium">
                    <Check className="w-4 h-4" /> Livraison complète
                  </span>
                ) : (
                  <span className="text-orange-600 text-sm font-medium">
                    Livraison partielle
                  </span>
                )}
              </div>
            </div>
          </Card>
          
          {/* Transport */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Transporteur</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Transporteur"
                value={delivery.carrier}
                onChange={(e) => setDelivery({...delivery, carrier: e.target.value})}
                options={[
                  { value: '', label: 'Sélectionner' },
                  { value: 'amana', label: 'Amana Express' },
                  { value: 'chrono', label: 'Chrono Diali' },
                  { value: 'own', label: 'Transport propre' },
                  { value: 'customer', label: 'Enlèvement client' },
                ]}
              />
              <Input
                label="N° de suivi"
                value={delivery.trackingNumber}
                onChange={(e) => setDelivery({...delivery, trackingNumber: e.target.value})}
                placeholder="Optionnel"
              />
            </div>
          </Card>
          
          {/* Customer Signature */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Réception client</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Nom du réceptionnaire"
                value={delivery.recipientName}
                onChange={(e) => setDelivery({...delivery, recipientName: e.target.value})}
                placeholder="Personne qui réceptionne"
              />
              <Input
                label="CIN réceptionnaire"
                value={delivery.recipientCin}
                onChange={(e) => setDelivery({...delivery, recipientCin: e.target.value})}
                placeholder="AB123456"
              />
            </div>
            <p className="mt-3 text-sm text-gray-500">
              Ces informations seront imprimées sur le bon de livraison pour signature.
            </p>
          </Card>
          
          {/* Notes */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
            <Textarea
              value={delivery.notes}
              onChange={(e) => setDelivery({...delivery, notes: e.target.value})}
              placeholder="Instructions de livraison, remarques..."
              rows={2}
            />
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Automatisation</h2>
            <p className="text-sm text-gray-600 mb-3">Sur validation:</p>
            <ul className="text-sm space-y-2">
              <li className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-sales-DEFAULT" />
                Mouvement de stock (SORTIE)
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                Décrémenter le stock
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                Mettre à jour la commande
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                Permettre la facturation
              </li>
            </ul>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Chaîne documentaire</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs">1</span>
                <span>Devis ✓</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs">2</span>
                <span>Commande ✓</span>
              </div>
              <div className="flex items-center gap-2 text-sales-DEFAULT font-medium">
                <span className="w-6 h-6 rounded-full bg-sales-light border border-sales-DEFAULT flex items-center justify-center text-xs">3</span>
                <span>Bon de livraison ✓</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs">4</span>
                <span>Facture</span>
              </div>
            </div>
          </Card>
          
          <Card>
            <Button className="w-full bg-sales-DEFAULT hover:bg-sales-dark" onClick={handleSubmit} loading={loading}>
              Valider la livraison
            </Button>
            <p className="mt-2 text-xs text-center text-gray-500">
              Le stock sera automatiquement mis à jour
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
