import { Card } from '@/components/dashboard'
import { ChevronRight, Search, Filter, Package, AlertTriangle, TrendingDown, CheckCircle } from 'lucide-react'
import Link from 'next/link'

const stockItems = [
  { ref: 'PRD-001', name: 'Acier inoxydable 304 - 1mm', category: 'Matières premières', currentStock: 1250, minStock: 200, maxStock: 2000, unit: 'KG', status: 'normal' },
  { ref: 'PRD-002', name: 'Carton ondulé 50x30x20', category: 'Emballages', currentStock: 85, minStock: 500, maxStock: 3000, unit: 'PCS', status: 'rupture' },
  { ref: 'PRD-003', name: 'Produit fini Alpha-X200', category: 'Produits finis', currentStock: 342, minStock: 50, maxStock: 400, unit: 'PCS', status: 'surstock' },
  { ref: 'PRD-004', name: 'Huile hydraulique ISO 46', category: 'Consommables', currentStock: 450, minStock: 100, maxStock: 600, unit: 'L', status: 'normal' },
  { ref: 'PRD-005', name: 'Vis M6x20 inox (boîte 100)', category: 'Pièces de rechange', currentStock: 12, minStock: 20, maxStock: 100, unit: 'BTE', status: 'rupture' },
  { ref: 'PRD-006', name: 'Câble électrique 2.5mm²', category: 'Consommables', currentStock: 2800, minStock: 500, maxStock: 2000, unit: 'M', status: 'surstock' },
  { ref: 'PRD-007', name: 'Filtre à air ref FA-2024', category: 'Pièces de rechange', currentStock: 35, minStock: 10, maxStock: 50, unit: 'PCS', status: 'normal' },
  { ref: 'PRD-008', name: 'Tube PVC 50mm x 2m', category: 'Matières premières', currentStock: 180, minStock: 50, maxStock: 300, unit: 'PCS', status: 'normal' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  normal: { label: 'Normal', color: 'bg-green-100 text-green-800' },
  rupture: { label: 'Rupture', color: 'bg-red-100 text-red-800' },
  surstock: { label: 'Surstock', color: 'bg-orange-100 text-orange-800' },
}

export default function StockPage() {
  const ruptureCount = stockItems.filter(s => s.status === 'rupture').length
  const surstockCount = stockItems.filter(s => s.status === 'surstock').length
  const normalCount = stockItems.filter(s => s.status === 'normal').length

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/inventory" className="hover:text-gray-700">Stock</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">État du stock</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">État du stock</h1>
          <p className="text-gray-600 mt-1">Vue d&apos;ensemble du stock actuel par produit</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-inventory-light rounded-xl">
            <Package className="w-6 h-6 text-inventory-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total produits</p>
            <p className="text-2xl font-bold text-gray-900">{stockItems.length}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Stock normal</p>
            <p className="text-2xl font-bold text-gray-900">{normalCount}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <TrendingDown className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Ruptures</p>
            <p className="text-2xl font-bold text-red-600">{ruptureCount}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-orange-50 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Surstock</p>
            <p className="text-2xl font-bold text-orange-600">{surstockCount}</p>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par référence ou produit..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT">
              <option value="">Toutes catégories</option>
              <option value="matieres">Matières premières</option>
              <option value="produits">Produits finis</option>
              <option value="consommables">Consommables</option>
              <option value="emballages">Emballages</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT">
              <option value="">Tous statuts</option>
              <option value="normal">Normal</option>
              <option value="rupture">Rupture</option>
              <option value="surstock">Surstock</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Stock Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Référence</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Produit</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Catégorie</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Stock actuel</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Seuil mini</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Seuil maxi</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {stockItems.map((item) => (
                <tr key={item.ref} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm font-medium text-inventory-DEFAULT">{item.ref}</span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{item.category}</td>
                  <td className={`px-6 py-4 text-right font-bold ${
                    item.status === 'rupture' ? 'text-red-600' : item.status === 'surstock' ? 'text-orange-600' : 'text-gray-900'
                  }`}>
                    {item.currentStock.toLocaleString('fr-MA')} {item.unit}
                  </td>
                  <td className="px-6 py-4 text-right text-gray-600">{item.minStock.toLocaleString('fr-MA')} {item.unit}</td>
                  <td className="px-6 py-4 text-right text-gray-600">{item.maxStock.toLocaleString('fr-MA')} {item.unit}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[item.status].color}`}>
                      {statusConfig[item.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/inventory/products/${item.ref}`} className="text-inventory-DEFAULT hover:underline text-sm font-medium">
                      Détails
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
