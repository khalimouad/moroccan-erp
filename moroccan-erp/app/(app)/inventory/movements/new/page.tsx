'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Textarea, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Plus, Trash2, ArrowRightLeft, Package, AlertTriangle } from 'lucide-react'

const MOVEMENT_TYPES = [
  { value: 'IN', label: 'Entrée (Réception)', color: 'green' },
  { value: 'OUT', label: 'Sortie (Livraison)', color: 'red' },
  { value: 'TRANSFER', label: 'Transfert', color: 'blue' },
  { value: 'ADJUSTMENT', label: 'Régularisation', color: 'yellow' },
]

const IN_REASONS = [
  { value: 'purchase', label: 'Réception fournisseur' },
  { value: 'return', label: 'Retour client' },
  { value: 'inventory', label: 'Inventaire physique' },
  { value: 'production', label: 'Production' },
  { value: 'other', label: 'Autre' },
]

const OUT_REASONS = [
  { value: 'sale', label: 'Livraison client' },
  { value: 'return', label: 'Retour fournisseur' },
  { value: 'loss', label: 'Perte/Casse' },
  { value: 'inventory', label: 'Inventaire physique' },
  { value: 'consumption', label: 'Consommation interne' },
  { value: 'other', label: 'Autre' },
]

const WAREHOUSES = [
  { value: 'casa', label: 'Casablanca - Principal' },
  { value: 'rabat', label: 'Rabat - Distribution' },
  { value: 'tanger', label: 'Tanger - Logistique' },
]

interface MovementLine {
  id: string
  productId: string
  productCode: string
  productName: string
  currentStock: number
  quantity: number
  unit: string
  unitCost: number
  location: string
  reason: string
}

export default function NewMovementPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [movement, setMovement] = useState({
    number: 'MVT-2024-0001',
    date: new Date().toISOString().split('T')[0],
    type: 'IN',
    reason: 'purchase',
    sourceWarehouse: 'casa',
    destWarehouse: '',
    reference: '',
    notes: '',
  })
  
  const [lines, setLines] = useState<MovementLine[]>([
    {
      id: '1',
      productId: '',
      productCode: '',
      productName: '',
      currentStock: 100,
      quantity: 0,
      unit: 'PCS',
      unitCost: 0,
      location: 'A-01',
      reason: '',
    },
  ])
  
  const updateLine = (id: string, field: keyof MovementLine, value: any) => {
    setLines(lines.map(l => l.id === id ? { ...l, [field]: value } : l))
  }
  
  const addLine = () => {
    setLines([...lines, {
      id: Date.now().toString(),
      productId: '',
      productCode: '',
      productName: '',
      currentStock: 0,
      quantity: 0,
      unit: 'PCS',
      unitCost: 0,
      location: '',
      reason: '',
    }])
  }
  
  const removeLine = (id: string) => {
    if (lines.length > 1) setLines(lines.filter(l => l.id !== id))
  }
  
  const totalValue = lines.reduce((sum, l) => sum + (l.quantity * l.unitCost), 0)
  const totalQty = lines.reduce((sum, l) => sum + l.quantity, 0)
  
  const getReasonOptions = () => {
    if (movement.type === 'IN') return IN_REASONS
    if (movement.type === 'OUT') return OUT_REASONS
    return [{ value: 'adjustment', label: 'Ajustement inventaire' }]
  }
  
  const handleSubmit = async () => {
    setLoading(true)
    try {
      console.log({ movement, lines })
      // Automation based on type:
      // IN: Increase stock, update CMUP
      // OUT: Decrease stock
      // TRANSFER: Move between warehouses
      // ADJUSTMENT: Set to specified quantity
      router.push('/inventory/movements')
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
          <h1 className="text-2xl font-bold text-gray-900">Nouveau Mouvement de Stock</h1>
          <p className="text-gray-600 mt-1">Entrée, Sortie, Transfert ou Régularisation</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Movement Type Selection */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Type de mouvement</h2>
            <div className="grid grid-cols-4 gap-3">
              {MOVEMENT_TYPES.map(type => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setMovement({ ...movement, type: type.value })}
                  className={`p-4 rounded-lg border-2 text-center transition-all ${
                    movement.type === type.value
                      ? type.color === 'green' ? 'border-green-500 bg-green-50 text-green-700'
                      : type.color === 'red' ? 'border-red-500 bg-red-50 text-red-700'
                      : type.color === 'blue' ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-yellow-500 bg-yellow-50 text-yellow-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <ArrowRightLeft className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">{type.label}</span>
                </button>
              ))}
            </div>
          </Card>
          
          {/* Movement Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Input label="N° Mouvement" value={movement.number} onChange={(e) => setMovement({...movement, number: e.target.value})} required />
              <DatePicker label="Date" value={movement.date} onChange={(e) => setMovement({...movement, date: e.target.value})} required />
              <Select label="Motif" value={movement.reason} onChange={(e) => setMovement({...movement, reason: e.target.value})} options={getReasonOptions()} />
              <Input label="Référence" value={movement.reference} onChange={(e) => setMovement({...movement, reference: e.target.value})} placeholder="BL, BR, etc." />
            </div>
            
            {/* Warehouse Selection */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(movement.type === 'IN' || movement.type === 'ADJUSTMENT') && (
                <Select
                  label="Entrepôt destination"
                  value={movement.sourceWarehouse}
                  onChange={(e) => setMovement({...movement, sourceWarehouse: e.target.value})}
                  options={WAREHOUSES}
                  required
                />
              )}
              {movement.type === 'OUT' && (
                <Select
                  label="Entrepôt source"
                  value={movement.sourceWarehouse}
                  onChange={(e) => setMovement({...movement, sourceWarehouse: e.target.value})}
                  options={WAREHOUSES}
                  required
                />
              )}
              {movement.type === 'TRANSFER' && (
                <>
                  <Select
                    label="Entrepôt source"
                    value={movement.sourceWarehouse}
                    onChange={(e) => setMovement({...movement, sourceWarehouse: e.target.value})}
                    options={WAREHOUSES}
                    required
                  />
                  <Select
                    label="Entrepôt destination"
                    value={movement.destWarehouse}
                    onChange={(e) => setMovement({...movement, destWarehouse: e.target.value})}
                    options={WAREHOUSES.filter(w => w.value !== movement.sourceWarehouse)}
                    required
                  />
                </>
              )}
            </div>
          </Card>
          
          {/* Movement Lines */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Produits</h2>
              <Button variant="outline" size="sm" onClick={addLine}>
                <Plus className="w-4 h-4 mr-1" /> Ajouter
              </Button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
                    <th className="text-left pb-2">Produit</th>
                    <th className="text-center pb-2">Stock actuel</th>
                    <th className="text-center pb-2">{movement.type === 'OUT' ? 'À sortir' : movement.type === 'IN' ? 'À entrer' : 'Quantité'}</th>
                    <th className="text-center pb-2">Unité</th>
                    <th className="text-right pb-2">Coût unitaire</th>
                    <th className="text-right pb-2">Valeur</th>
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line) => (
                    <tr key={line.id} className="border-b border-gray-100">
                      <td className="py-2 pr-2">
                        <div className="flex items-center gap-2">
                          <Package className="w-4 h-4 text-gray-400" />
                          <input
                            type="text"
                            className="flex-1 px-2 py-1.5 border border-gray-300 rounded text-sm"
                            placeholder="Code produit"
                            value={line.productCode}
                            onChange={(e) => updateLine(line.id, 'productCode', e.target.value)}
                          />
                        </div>
                      </td>
                      <td className="py-2 text-center text-sm">
                        <span className={line.currentStock <= 0 ? 'text-red-600 font-medium' : 'text-gray-600'}>
                          {line.currentStock}
                        </span>
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          min="0"
                          className="w-20 px-2 py-1.5 border border-gray-300 rounded text-sm text-center mx-auto"
                          value={line.quantity || ''}
                          onChange={(e) => updateLine(line.id, 'quantity', parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="py-2 text-center">
                        <select
                          className="px-2 py-1.5 border border-gray-300 rounded text-sm"
                          value={line.unit}
                          onChange={(e) => updateLine(line.id, 'unit', e.target.value)}
                        >
                          <option value="PCS">PCS</option>
                          <option value="KG">KG</option>
                          <option value="M">M</option>
                          <option value="L">L</option>
                        </select>
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          className="w-24 px-2 py-1.5 border border-gray-300 rounded text-sm text-right"
                          value={line.unitCost || ''}
                          onChange={(e) => updateLine(line.id, 'unitCost', parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="py-2 text-right font-medium text-sm">
                        {(line.quantity * line.unitCost).toLocaleString('fr-MA')}
                      </td>
                      <td className="py-2 pl-2">
                        <button className="text-gray-400 hover:text-red-500" onClick={() => removeLine(line.id)}>
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Warning for negative stock */}
            {movement.type === 'OUT' && lines.some(l => l.quantity > l.currentStock) && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="text-sm text-red-700">
                  Attention: Certains produits ont une quantité à sortir supérieure au stock disponible.
                </span>
              </div>
            )}
            
            {/* Totals */}
            <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end">
              <div className="flex gap-8 text-sm">
                <div className="text-right">
                  <p className="text-gray-500">Total quantité</p>
                  <p className="font-bold text-lg">{totalQty}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-500">Valeur totale</p>
                  <p className="font-bold text-lg text-inventory-DEFAULT">{totalValue.toLocaleString('fr-MA')} MAD</p>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Notes */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
            <Textarea
              value={movement.notes}
              onChange={(e) => setMovement({...movement, notes: e.target.value})}
              placeholder="Commentaires, observations..."
              rows={2}
            />
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Impact sur le stock</h2>
            <div className="space-y-3 text-sm">
              {movement.type === 'IN' && (
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-800">Entrée</p>
                  <ul className="mt-2 text-green-700 space-y-1">
                    <li>• Augmente le stock</li>
                    <li>• Met à jour le CMUP</li>
                    <li>• Crée l'historique</li>
                  </ul>
                </div>
              )}
              {movement.type === 'OUT' && (
                <div className="p-3 bg-red-50 rounded-lg">
                  <p className="font-medium text-red-800">Sortie</p>
                  <ul className="mt-2 text-red-700 space-y-1">
                    <li>• Diminue le stock</li>
                    <li>• Calcule le coût (CMUP)</li>
                    <li>• Crée l'historique</li>
                  </ul>
                </div>
              )}
              {movement.type === 'TRANSFER' && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-800">Transfert</p>
                  <ul className="mt-2 text-blue-700 space-y-1">
                    <li>• Sort du source</li>
                    <li>• Entre dans le destinataire</li>
                    <li>• Conserve le CMUP</li>
                  </ul>
                </div>
              )}
              {movement.type === 'ADJUSTMENT' && (
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="font-medium text-yellow-800">Régularisation</p>
                  <ul className="mt-2 text-yellow-700 space-y-1">
                    <li>• Ajuste au stock physique</li>
                    <li>• Calcule écart valeur</li>
                    <li>• Génère écriture comptable</li>
                  </ul>
                </div>
              )}
            </div>
          </Card>
          
          <Card>
            <Button className="w-full bg-inventory-DEFAULT hover:bg-inventory-dark" onClick={handleSubmit} loading={loading}>
              Valider le mouvement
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
