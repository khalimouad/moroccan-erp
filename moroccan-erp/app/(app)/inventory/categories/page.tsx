import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Tag, Layers, Package } from 'lucide-react'
import Link from 'next/link'

const categories = [
  { code: 'CAT-001', name: 'Matières premières', products: 48, subcategories: 6, description: 'Matériaux de base pour production' },
  { code: 'CAT-002', name: 'Produits finis', products: 124, subcategories: 8, description: 'Articles prêts à la vente' },
  { code: 'CAT-003', name: 'Consommables', products: 35, subcategories: 4, description: 'Articles de consommation courante' },
  { code: 'CAT-004', name: 'Équipements', products: 22, subcategories: 3, description: 'Machines et outillages' },
  { code: 'CAT-005', name: 'Emballages', products: 18, subcategories: 2, description: 'Cartons, sachets, étiquettes' },
  { code: 'CAT-006', name: 'Pièces de rechange', products: 67, subcategories: 5, description: 'Pièces détachées et maintenance' },
]

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/inventory" className="hover:text-gray-700">Stock</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Catégories</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Catégories de produits</h1>
          <p className="text-gray-600 mt-1">Organisation et classification des produits</p>
        </div>
        <Link
          href="/inventory/categories/new"
          className="inline-flex items-center gap-2 bg-inventory-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-inventory-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvelle catégorie
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-inventory-light rounded-xl">
            <Tag className="w-6 h-6 text-inventory-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Catégories</p>
            <p className="text-2xl font-bold text-gray-900">6</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Layers className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Sous-catégories</p>
            <p className="text-2xl font-bold text-gray-900">28</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <Package className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total produits</p>
            <p className="text-2xl font-bold text-gray-900">314</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purple-50 rounded-xl">
            <Package className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Catégorie principale</p>
            <p className="text-lg font-bold text-gray-900">Produits finis</p>
          </div>
        </Card>
      </div>

      {/* Search */}
      <Card className="!p-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une catégorie..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT"
            />
          </div>
        </div>
      </Card>

      {/* Categories Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Code</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Nom</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Produits</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Sous-catégories</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {categories.map((cat) => (
                <tr key={cat.code} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm font-medium text-inventory-DEFAULT">{cat.code}</span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{cat.name}</td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{cat.description}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1 bg-inventory-light text-inventory-DEFAULT px-2 py-1 rounded-full text-sm font-medium">
                      <Package className="w-3 h-3" />
                      {cat.products}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700">{cat.subcategories}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <Link href={`/inventory/categories/${cat.code}`} className="text-inventory-DEFAULT hover:underline text-sm font-medium">
                        Modifier
                      </Link>
                      <Link href={`/inventory/products?category=${cat.code}`} className="text-gray-500 hover:underline text-sm">
                        Produits
                      </Link>
                    </div>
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
