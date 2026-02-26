import { Card } from '@/components/dashboard'
import { Package, Warehouse, TrendingUp, TrendingDown, AlertTriangle, Plus, ArrowRightLeft } from 'lucide-react'
import Link from 'next/link'

export default function InventoryOverview() {
  const stats = [
    { label: 'Produits', value: '1,234', change: '+15', trend: 'up', icon: Package },
    { label: 'Entrepôts', value: '3', change: '0', trend: 'neutral', icon: Warehouse },
    { label: 'Valeur du stock', value: '2.5M MAD', change: '+8%', trend: 'up', icon: TrendingUp },
    { label: 'Alertes stock', value: '12', change: '+3', trend: 'up', icon: AlertTriangle },
  ]

  const lowStockProducts = [
    { sku: 'PRD-001', name: 'Produit A', warehouse: 'Casablanca', current: 5, min: 20, unit: 'PCS' },
    { sku: 'PRD-002', name: 'Produit B', warehouse: 'Rabat', current: 12, min: 25, unit: 'KG' },
    { sku: 'PRD-003', name: 'Produit C', warehouse: 'Casablanca', current: 8, min: 15, unit: 'L' },
    { sku: 'PRD-004', name: 'Produit D', warehouse: 'Marrakech', current: 3, min: 10, unit: 'PCS' },
  ]

  const recentMovements = [
    { type: 'in', product: 'Produit A', quantity: 100, warehouse: 'Casablanca', date: '18/02/2024 14:30', ref: 'PO-2024-0045' },
    { type: 'out', product: 'Produit B', quantity: 50, warehouse: 'Casablanca', date: '18/02/2024 11:15', ref: 'SO-2024-0048' },
    { type: 'transfer', product: 'Produit C', quantity: 25, warehouse: 'Rabat → Casa', date: '17/02/2024 16:45', ref: 'TR-2024-0012' },
    { type: 'in', product: 'Produit D', quantity: 200, warehouse: 'Marrakech', date: '17/02/2024 09:00', ref: 'PO-2024-0044' },
  ]

  const warehouseStats = [
    { name: 'Casablanca', products: 856, value: '1.2M MAD', capacity: 75 },
    { name: 'Rabat', products: 523, value: '850K MAD', capacity: 62 },
    { name: 'Marrakech', products: 312, value: '450K MAD', capacity: 48 },
  ]

  const movementColors: Record<string, string> = {
    in: 'text-green-600 bg-green-100',
    out: 'text-red-600 bg-red-100',
    transfer: 'text-blue-600 bg-blue-100',
  }

  const movementLabels: Record<string, string> = {
    in: 'Entrée',
    out: 'Sortie',
    transfer: 'Transfert',
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Stock</h1>
          <p className="text-gray-600 mt-1">Gestion des stocks et entrepôts</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/inventory/movements/new"
            className="inline-flex items-center gap-2 border border-inventory-DEFAULT text-inventory-DEFAULT px-4 py-2 rounded-lg font-medium hover:bg-inventory-light transition-colors"
          >
            <ArrowRightLeft className="w-4 h-4" />
            Mouvement
          </Link>
          <Link
            href="/inventory/products/new"
            className="inline-flex items-center gap-2 bg-inventory-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-inventory-dark transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nouveau produit
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-inventory-light rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-inventory-DEFAULT" />
                </div>
                <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-gray-500'}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-3">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </Card>
          )
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Low Stock Alert */}
        <Card className="border-orange-200 bg-orange-50">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-semibold text-orange-900">Stock faible</h3>
          </div>
          <div className="space-y-3">
            {lowStockProducts.map((product) => (
              <div key={product.sku} className="flex items-center justify-between p-3 bg-white rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.sku} • {product.warehouse}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-orange-600">{product.current} {product.unit}</p>
                  <p className="text-xs text-gray-500">Min: {product.min}</p>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/inventory/stock?alert=true"
            className="block mt-4 text-center text-sm text-orange-600 hover:text-orange-700 font-medium"
          >
            Voir toutes les alertes →
          </Link>
        </Card>

        {/* Recent Movements */}
        <Card className="lg:col-span-2 !p-0 overflow-hidden">
          <div className="flex justify-between items-center p-6 pb-4">
            <h3 className="text-lg font-semibold text-gray-900">Mouvements récents</h3>
            <Link href="/inventory/movements" className="text-sm text-inventory-DEFAULT hover:text-inventory-dark font-medium">
              Voir tout →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Produit</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Qté</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Entrepôt</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Réf.</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentMovements.map((mov, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${movementColors[mov.type]}`}>
                        {movementLabels[mov.type]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{mov.product}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{mov.quantity}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{mov.warehouse}</td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-inventory-DEFAULT font-medium">{mov.ref}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{mov.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Warehouses */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Entrepôts</h3>
          <Link href="/inventory/warehouses" className="text-sm text-inventory-DEFAULT hover:text-inventory-dark font-medium">
            Gérer →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {warehouseStats.map((wh) => (
            <div key={wh.name} className="p-4 border border-gray-200 rounded-lg hover:border-inventory-DEFAULT hover:bg-inventory-light/30 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{wh.name}</h4>
                <span className="text-sm text-gray-500">{wh.products} produits</span>
              </div>
              <p className="text-lg font-bold text-gray-900 mb-2">{wh.value}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-inventory-DEFAULT rounded-full transition-all"
                    style={{ width: `${wh.capacity}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500">{wh.capacity}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          <Link href="/inventory/products" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-inventory-light transition-colors group">
            <Package className="w-5 h-5 text-gray-500 group-hover:text-inventory-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Produits</span>
          </Link>
          <Link href="/inventory/categories" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-inventory-light transition-colors group">
            <Package className="w-5 h-5 text-gray-500 group-hover:text-inventory-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Catégories</span>
          </Link>
          <Link href="/inventory/warehouses" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-inventory-light transition-colors group">
            <Warehouse className="w-5 h-5 text-gray-500 group-hover:text-inventory-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Entrepôts</span>
          </Link>
          <Link href="/inventory/movements" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-inventory-light transition-colors group">
            <ArrowRightLeft className="w-5 h-5 text-gray-500 group-hover:text-inventory-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Mouvements</span>
          </Link>
          <Link href="/inventory/stock" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-inventory-light transition-colors group">
            <TrendingUp className="w-5 h-5 text-gray-500 group-hover:text-inventory-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">État stock</span>
          </Link>
          <Link href="/inventory/physical" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-inventory-light transition-colors group">
            <Package className="w-5 h-5 text-gray-500 group-hover:text-inventory-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Inventaire</span>
          </Link>
        </div>
      </Card>
    </div>
  )
}
