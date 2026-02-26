import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, MoreVertical, Package, AlertTriangle } from 'lucide-react'
import Link from 'next/link'

const products = [
  { sku: 'PRD-001', barcode: '6123456789012', name: 'Produit Alpha', category: 'Catégorie A', unit: 'PCS', stock: 156, minStock: 20, price: 450, status: 'active' },
  { sku: 'PRD-002', barcode: '6123456789013', name: 'Produit Beta', category: 'Catégorie B', unit: 'KG', stock: 12, minStock: 25, price: 120, status: 'low_stock' },
  { sku: 'PRD-003', barcode: '6123456789014', name: 'Produit Gamma', category: 'Catégorie A', unit: 'L', stock: 89, minStock: 15, price: 85, status: 'active' },
  { sku: 'PRD-004', barcode: '6123456789015', name: 'Produit Delta', category: 'Catégorie C', unit: 'PCS', stock: 3, minStock: 10, price: 250, status: 'low_stock' },
  { sku: 'PRD-005', barcode: '6123456789016', name: 'Produit Epsilon', category: 'Catégorie B', unit: 'M', stock: 234, minStock: 50, price: 75, status: 'active' },
  { sku: 'PRD-006', barcode: '6123456789017', name: 'Produit Zeta', category: 'Catégorie A', unit: 'PCS', stock: 0, minStock: 30, price: 320, status: 'out_of_stock' },
]

const categories = ['Catégorie A', 'Catégorie B', 'Catégorie C']

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/inventory" className="hover:text-gray-700">Stock</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Produits</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Produits</h1>
          <p className="text-gray-600 mt-1">Gestion des fiches produits</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/inventory/categories"
            className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50"
          >
            Catégories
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

      {/* Filters */}
      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par SKU, nom, code-barres..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT">
              <option value="">Toutes les catégories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT">
              <option value="">Tous les statuts</option>
              <option value="active">En stock</option>
              <option value="low_stock">Stock faible</option>
              <option value="out_of_stock">Rupture</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Plus
            </button>
          </div>
        </div>
      </Card>

      {/* Products Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Produit</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Catégorie</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Unité</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Stock</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Prix vente</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {products.map((product) => (
                <tr key={product.sku} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-inventory-light rounded-lg flex items-center justify-center">
                        <Package className="w-5 h-5 text-inventory-DEFAULT" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-xs text-gray-500">SKU: {product.sku} • {product.barcode}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">{product.unit}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span className={`text-sm font-medium ${product.stock <= product.minStock ? 'text-orange-600' : 'text-gray-900'}`}>
                        {product.stock}
                      </span>
                      {product.stock <= product.minStock && product.stock > 0 && (
                        <AlertTriangle className="w-4 h-4 text-orange-500" />
                      )}
                    </div>
                    <p className="text-xs text-gray-400">Min: {product.minStock}</p>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-gray-900">
                    {product.price.toLocaleString('fr-MA')} MAD
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      product.status === 'active' ? 'bg-green-100 text-green-800' :
                      product.status === 'low_stock' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {product.status === 'active' ? 'En stock' :
                       product.status === 'low_stock' ? 'Stock faible' :
                       'Rupture'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">Affichage de 1 à 6 sur 1,234 produits</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50" disabled>
              Précédent
            </button>
            <button className="px-3 py-1.5 bg-inventory-DEFAULT text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">3</button>
            <span className="text-gray-400">...</span>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">206</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              Suivant
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
