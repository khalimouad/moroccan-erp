'use client'

import { useState } from 'react'
import { Button, Select, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Download, Printer, AlertTriangle, Package, TrendingDown, TrendingUp, BarChart3 } from 'lucide-react'

export default function StockStatusPage() {
  const [filters, setFilters] = useState({
    warehouse: 'all',
    category: 'all',
    stockLevel: 'all',
  })
  
  // Mock stock data
  const stockItems = [
    { code: 'PRD-001', name: 'Produit Alpha', category: 'Produits finis', warehouse: 'Casablanca', qty: 100, min: 20, max: 200, cmup: 450, value: 45000, status: 'normal', lastMovement: '18/02/2024' },
    { code: 'PRD-002', name: 'Produit Beta', category: 'Matières premières', warehouse: 'Casablanca', qty: 15, min: 30, max: 100, cmup: 120, value: 1800, status: 'low', lastMovement: '17/02/2024' },
    { code: 'PRD-003', name: 'Produit Gamma', category: 'Produits finis', warehouse: 'Rabat', qty: 0, min: 10, max: 50, cmup: 85, value: 0, status: 'out', lastMovement: '15/02/2024' },
    { code: 'PRD-004', name: 'Produit Delta', category: 'Fournitures', warehouse: 'Casablanca', qty: 195, min: 50, max: 200, cmup: 25, value: 4875, status: 'normal', lastMovement: '18/02/2024' },
    { code: 'PRD-005', name: 'Produit Epsilon', category: 'Emballages', warehouse: 'Tanger', qty: 150, min: 100, max: 500, cmup: 15, value: 2250, status: 'normal', lastMovement: '16/02/2024' },
    { code: 'PRD-006', name: 'Produit Zeta', category: 'Matières premières', warehouse: 'Casablanca', qty: 5, min: 20, max: 80, cmup: 320, value: 1600, status: 'critical', lastMovement: '14/02/2024' },
    { code: 'PRD-007', name: 'Produit Eta', category: 'Produits finis', warehouse: 'Rabat', qty: 85, min: 30, max: 150, cmup: 180, value: 15300, status: 'normal', lastMovement: '18/02/2024' },
    { code: 'PRD-008', name: 'Produit Theta', category: 'Fournitures', warehouse: 'Casablanca', qty: 0, min: 15, max: 60, cmup: 45, value: 0, status: 'out', lastMovement: '10/02/2024' },
  ]
  
  const summary = {
    totalItems: stockItems.length,
    totalValue: stockItems.reduce((sum, i) => sum + i.value, 0),
    normal: stockItems.filter(i => i.status === 'normal').length,
    low: stockItems.filter(i => i.status === 'low' || i.status === 'critical').length,
    outOfStock: stockItems.filter(i => i.status === 'out').length,
  }
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'normal': return <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">Normal</span>
      case 'low': return <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded-full">Stock bas</span>
      case 'critical': return <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded-full">Critique</span>
      case 'out': return <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">Rupture</span>
      default: return null
    }
  }
  
  const formatAmount = (amount: number) => amount.toLocaleString('fr-MA')
  
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">État du Stock</h1>
          <p className="text-gray-600 mt-1">Valeur et statut des produits</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Printer className="w-4 h-4 mr-2" />Imprimer</Button>
          <Button variant="outline"><Download className="w-4 h-4 mr-2" />Exporter</Button>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-blue-800">Total produits</span>
          </div>
          <p className="text-2xl font-bold text-blue-700">{summary.totalItems}</p>
        </Card>
        
        <Card className="bg-green-50 border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="text-sm text-green-800">Valeur totale</span>
          </div>
          <p className="text-2xl font-bold text-green-700">{formatAmount(summary.totalValue)} MAD</p>
        </Card>
        
        <Card className="bg-green-100 border-green-300">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-5 h-5 text-green-700">✓</span>
            <span className="text-sm text-green-900">Stock normal</span>
          </div>
          <p className="text-2xl font-bold text-green-800">{summary.normal}</p>
        </Card>
        
        <Card className="bg-orange-50 border-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-orange-600" />
            <span className="text-sm text-orange-800">Stock bas</span>
          </div>
          <p className="text-2xl font-bold text-orange-700">{summary.low}</p>
        </Card>
        
        <Card className="bg-red-50 border-red-200">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span className="text-sm text-red-800">Rupture</span>
          </div>
          <p className="text-2xl font-bold text-red-700">{summary.outOfStock}</p>
        </Card>
      </div>
      
      {/* Filters */}
      <Card className="!p-4">
        <div className="flex gap-4">
          <Select
            label="Entrepôt"
            value={filters.warehouse}
            onChange={(e) => setFilters({...filters, warehouse: e.target.value})}
            options={[
              { value: 'all', label: 'Tous les entrepôts' },
              { value: 'casa', label: 'Casablanca' },
              { value: 'rabat', label: 'Rabat' },
              { value: 'tanger', label: 'Tanger' },
            ]}
          />
          <Select
            label="Catégorie"
            value={filters.category}
            onChange={(e) => setFilters({...filters, category: e.target.value})}
            options={[
              { value: 'all', label: 'Toutes les catégories' },
              { value: 'finished', label: 'Produits finis' },
              { value: 'raw', label: 'Matières premières' },
              { value: 'supplies', label: 'Fournitures' },
            ]}
          />
          <Select
            label="Niveau de stock"
            value={filters.stockLevel}
            onChange={(e) => setFilters({...filters, stockLevel: e.target.value})}
            options={[
              { value: 'all', label: 'Tous' },
              { value: 'normal', label: 'Normal' },
              { value: 'low', label: 'Stock bas' },
              { value: 'out', label: 'Rupture' },
            ]}
          />
        </div>
      </Card>
      
      {/* Stock Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Produit</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Catégorie</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Entrepôt</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Quantité</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Min/Max</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">CMUP</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Valeur</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stockItems.map((item, index) => (
                <tr key={index} className={`hover:bg-gray-50 ${item.status === 'out' ? 'bg-red-50' : item.status === 'critical' ? 'bg-orange-50' : ''}`}>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{item.code}</p>
                    <p className="text-xs text-gray-500">{item.name}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.warehouse}</td>
                  <td className="px-6 py-4 text-center font-medium">{item.qty}</td>
                  <td className="px-6 py-4 text-center text-sm text-gray-500">{item.min} / {item.max}</td>
                  <td className="px-6 py-4 text-right">{formatAmount(item.cmup)}</td>
                  <td className="px-6 py-4 text-right font-medium">{formatAmount(item.value)}</td>
                  <td className="px-6 py-4 text-center">{getStatusBadge(item.status)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-100 font-bold">
              <tr>
                <td className="px-6 py-4" colSpan={6}>Total</td>
                <td className="px-6 py-4 text-right">{formatAmount(summary.totalValue)} MAD</td>
                <td className="px-6 py-4"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
      
      {/* Alerts */}
      {(summary.low > 0 || summary.outOfStock > 0) && (
        <Card className="border-red-200 bg-red-50">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <div>
              <h3 className="font-semibold text-red-900">Alertes stock</h3>
              <p className="text-sm text-red-700 mt-1">
                {summary.outOfStock > 0 && `${summary.outOfStock} produit(s) en rupture de stock. `}
                {summary.low > 0 && `${summary.low} produit(s) avec stock bas.`}
              </p>
              <Button variant="outline" size="sm" className="mt-3 border-red-300 text-red-700">
                Voir les alertes
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
