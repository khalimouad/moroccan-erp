'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Download, Upload, AlertTriangle, CheckCircle, ClipboardList } from 'lucide-react'

const WAREHOUSES = [
  { value: 'casa', label: 'Casablanca - Principal' },
  { value: 'rabat', label: 'Rabat - Distribution' },
  { value: 'tanger', label: 'Tanger - Logistique' },
]

interface InventoryLine {
  id: string
  productCode: string
  productName: string
  unit: string
  theoretical: number
  counted: number
  difference: number
  unitCost: number
  valueDifference: number
  location: string
}

export default function NewPhysicalInventoryPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [inventory, setInventory] = useState({
    number: 'INV-2024-0001',
    date: new Date().toISOString().split('T')[0],
    warehouse: 'casa',
    mode: 'full',
    status: 'in_progress',
    notes: '',
  })
  
  const [lines, setLines] = useState<InventoryLine[]>([
    { id: '1', productCode: 'PRD-001', productName: 'Produit Alpha', unit: 'PCS', theoretical: 100, counted: 98, difference: -2, unitCost: 450, valueDifference: -900, location: 'A-01' },
    { id: '2', productCode: 'PRD-002', productName: 'Produit Beta', unit: 'KG', theoretical: 50, counted: 50, difference: 0, unitCost: 120, valueDifference: 0, location: 'A-02' },
    { id: '3', productCode: 'PRD-003', productName: 'Produit Gamma', unit: 'L', theoretical: 25, counted: 27, difference: 2, unitCost: 85, valueDifference: 170, location: 'B-01' },
    { id: '4', productCode: 'PRD-004', productName: 'Produit Delta', unit: 'PCS', theoretical: 200, counted: 195, difference: -5, unitCost: 25, valueDifference: -125, location: 'B-02' },
    { id: '5', productCode: 'PRD-005', productName: 'Produit Epsilon', unit: 'M', theoretical: 150, counted: 150, difference: 0, unitCost: 15, valueDifference: 0, location: 'C-01' },
  ])
  
  const updateLine = (id: string, counted: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const difference = counted - line.theoretical
        return {
          ...line,
          counted,
          difference,
          valueDifference: difference * line.unitCost
        }
      }
      return line
    }))
  }
  
  const summary = {
    totalProducts: lines.length,
    withDifferences: lines.filter(l => l.difference !== 0).length,
    totalValueDifference: lines.reduce((sum, l) => sum + l.valueDifference, 0),
    positiveDifferences: lines.filter(l => l.difference > 0).length,
    negativeDifferences: lines.filter(l => l.difference < 0).length,
  }
  
  const handleExportSheet = () => {
    // Export counting sheet as PDF/Excel
    console.log('Exporting counting sheet...')
  }
  
  const handleImport = () => {
    // Import from CSV
    console.log('Importing...')
  }
  
  const handleSubmit = async (action: 'save' | 'validate') => {
    setLoading(true)
    try {
      console.log({ inventory, lines, action })
      if (action === 'validate') {
        // Automation:
        // 1. Create stock adjustment movements
        // 2. Update product quantities
        // 3. Create journal entries for value differences
        router.push('/inventory/physical')
      }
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
          <h1 className="text-2xl font-bold text-gray-900">Inventaire Physique</h1>
          <p className="text-gray-600 mt-1">Comptage et régularisation</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Inventory Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations inventaire</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input label="N° Inventaire" value={inventory.number} onChange={(e) => setInventory({...inventory, number: e.target.value})} required />
              <DatePicker label="Date" value={inventory.date} onChange={(e) => setInventory({...inventory, date: e.target.value})} required />
              <Select label="Entrepôt" value={inventory.warehouse} onChange={(e) => setInventory({...inventory, warehouse: e.target.value})} options={WAREHOUSES} />
            </div>
            
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Mode de comptage</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input type="radio" name="mode" value="full" checked={inventory.mode === 'full'} onChange={(e) => setInventory({...inventory, mode: e.target.value})} />
                  Complet
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="mode" value="category" checked={inventory.mode === 'category'} onChange={(e) => setInventory({...inventory, mode: e.target.value})} />
                  Par catégorie
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="mode" value="zone" checked={inventory.mode === 'zone'} onChange={(e) => setInventory({...inventory, mode: e.target.value})} />
                  Par zone
                </label>
              </div>
            </div>
          </Card>
          
          {/* Actions */}
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Import/Export</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleExportSheet}>
                  <Download className="w-4 h-4 mr-2" />
                  Exporter feuille
                </Button>
                <Button variant="outline" size="sm" onClick={handleImport}>
                  <Upload className="w-4 h-4 mr-2" />
                  Importer
                </Button>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Exportez la feuille de comptage, effectuez le comptage physique, puis importez les résultats.
            </p>
          </Card>
          
          {/* Counting Table */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Comptage</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
                    <th className="text-left pb-2">Produit</th>
                    <th className="text-left pb-2">Emplacement</th>
                    <th className="text-center pb-2">Théorique</th>
                    <th className="text-center pb-2">Compté</th>
                    <th className="text-center pb-2">Écart</th>
                    <th className="text-right pb-2">PU (CMUP)</th>
                    <th className="text-right pb-2">Écart valeur</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line) => (
                    <tr key={line.id} className={`border-b ${line.difference !== 0 ? 'bg-orange-50' : ''}`}>
                      <td className="py-3">
                        <p className="font-medium">{line.productCode}</p>
                        <p className="text-xs text-gray-500">{line.productName}</p>
                      </td>
                      <td className="py-3 text-sm">{line.location}</td>
                      <td className="py-3 text-center">{line.theoretical} {line.unit}</td>
                      <td className="py-3 text-center">
                        <input
                          type="number"
                          min="0"
                          className="w-20 px-2 py-1 border border-gray-300 rounded text-sm text-center"
                          value={line.counted}
                          onChange={(e) => updateLine(line.id, parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="py-3 text-center">
                        <span className={`font-medium ${line.difference === 0 ? 'text-gray-500' : line.difference > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {line.difference > 0 ? '+' : ''}{line.difference}
                        </span>
                      </td>
                      <td className="py-3 text-right">{line.unitCost.toLocaleString('fr-MA')}</td>
                      <td className="py-3 text-right">
                        <span className={`font-medium ${line.valueDifference === 0 ? 'text-gray-500' : line.valueDifference > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {line.valueDifference > 0 ? '+' : ''}{line.valueDifference.toLocaleString('fr-MA')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Summary */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-4 gap-4 text-center">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Produits</p>
                  <p className="text-xl font-bold">{summary.totalProducts}</p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg">
                  <p className="text-sm text-gray-500">Avec écarts</p>
                  <p className="text-xl font-bold text-orange-600">{summary.withDifferences}</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-500">Écarts positifs</p>
                  <p className="text-xl font-bold text-green-600">{summary.positiveDifferences}</p>
                </div>
                <div className="p-3 bg-red-50 rounded-lg">
                  <p className="text-sm text-gray-500">Écarts négatifs</p>
                  <p className="text-xl font-bold text-red-600">{summary.negativeDifferences}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Value Impact */}
          <Card className={summary.totalValueDifference >= 0 ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
            <h3 className="font-semibold text-gray-900 mb-3">Impact valeur</h3>
            <p className="text-3xl font-bold mb-2" style={{ color: summary.totalValueDifference >= 0 ? '#16a34a' : '#dc2626' }}>
              {summary.totalValueDifference >= 0 ? '+' : ''}{summary.totalValueDifference.toLocaleString('fr-MA')} MAD
            </p>
            <p className="text-sm text-gray-600">
              {summary.totalValueDifference >= 0 ? 'Gain de valeur' : 'Perte de valeur'}
            </p>
          </Card>
          
          <Card>
            <h3 className="font-semibold text-gray-900 mb-3">Sur validation</h3>
            <ul className="text-sm space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Mouvements de régularisation
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Mise à jour des quantités
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Écritures comptables
              </li>
            </ul>
          </Card>
          
          <Card>
            <div className="space-y-2">
              <Button variant="outline" className="w-full" onClick={() => handleSubmit('save')}>
                Sauvegarder
              </Button>
              <Button className="w-full bg-inventory-DEFAULT hover:bg-inventory-dark" onClick={() => handleSubmit('validate')} loading={loading}>
                <ClipboardList className="w-4 h-4 mr-2" />
                Valider l'inventaire
              </Button>
            </div>
            <p className="text-xs text-center text-gray-500 mt-3">
              Attention: La validation est irréversible
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
