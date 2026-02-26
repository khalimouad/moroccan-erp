import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Warehouse, MapPin, Users, Package } from 'lucide-react'
import Link from 'next/link'

const warehouses = [
  { code: 'ENT-001', name: 'Entrepôt principal Casablanca', address: 'Zone Industrielle Ain Sebaa, Casablanca', capacity: 5000, currentStock: 3842, manager: 'Hassan Moussaoui' },
  { code: 'ENT-002', name: 'Dépôt Rabat', address: 'Route de Salé, Rabat', capacity: 2000, currentStock: 1456, manager: 'Rachid Bouazza' },
  { code: 'ENT-003', name: 'Entrepôt Marrakech', address: 'Zone Industrielle Sidi Ghanem, Marrakech', capacity: 3000, currentStock: 2218, manager: 'Samir Ait Benhaddou' },
  { code: 'ENT-004', name: 'Dépôt Tanger', address: 'Port de Tanger Med, Tanger', capacity: 8000, currentStock: 6124, manager: 'Omar Filali' },
  { code: 'ENT-005', name: 'Entrepôt Fès', address: 'Zone Industrielle Sidi Brahim, Fès', capacity: 1500, currentStock: 987, manager: 'Khalid Zerhouni' },
]

export default function WarehousesPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/inventory" className="hover:text-gray-700">Stock</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Entrepôts</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Entrepôts</h1>
          <p className="text-gray-600 mt-1">Gestion des entrepôts et dépôts de stockage</p>
        </div>
        <Link
          href="/inventory/warehouses/new"
          className="inline-flex items-center gap-2 bg-inventory-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-inventory-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvel entrepôt
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-inventory-light rounded-xl">
            <Warehouse className="w-6 h-6 text-inventory-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total entrepôts</p>
            <p className="text-2xl font-bold text-gray-900">5</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Package className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Capacité totale</p>
            <p className="text-2xl font-bold text-gray-900">19 500</p>
            <p className="text-xs text-gray-400">unités</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <Package className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Stock actuel</p>
            <p className="text-2xl font-bold text-gray-900">14 627</p>
            <p className="text-xs text-gray-400">unités</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purple-50 rounded-xl">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Taux occupation</p>
            <p className="text-2xl font-bold text-gray-900">75%</p>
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
              placeholder="Rechercher un entrepôt..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT"
            />
          </div>
        </div>
      </Card>

      {/* Warehouses Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Code</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Nom</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Adresse</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Capacité</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Stock actuel</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Occupation</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Responsable</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {warehouses.map((w) => {
                const occupancy = Math.round((w.currentStock / w.capacity) * 100)
                return (
                  <tr key={w.code} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm font-medium text-inventory-DEFAULT">{w.code}</span>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">{w.name}</td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1 text-gray-600 text-sm">
                        <MapPin className="w-3 h-3 flex-shrink-0" />
                        {w.address}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-gray-700">{w.capacity.toLocaleString('fr-MA')}</td>
                    <td className="px-6 py-4 text-right text-gray-700">{w.currentStock.toLocaleString('fr-MA')}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${occupancy > 90 ? 'bg-red-500' : occupancy > 70 ? 'bg-yellow-500' : 'bg-green-500'}`}
                            style={{ width: `${occupancy}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-600 w-10 text-right">{occupancy}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{w.manager}</td>
                    <td className="px-6 py-4 text-center">
                      <Link href={`/inventory/warehouses/${w.code}`} className="text-inventory-DEFAULT hover:underline text-sm font-medium">
                        Détails
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
