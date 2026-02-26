import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, ClipboardCheck, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import Link from 'next/link'

const physicalInventories = [
  { id: 'INV-2025-003', date: '20/02/2025', warehouse: 'ENT-001 Casablanca', countedItems: 248, discrepancies: 12, status: 'in_progress' },
  { id: 'INV-2025-002', date: '15/01/2025', warehouse: 'ENT-002 Rabat', countedItems: 156, discrepancies: 3, status: 'validated' },
  { id: 'INV-2025-001', date: '05/01/2025', warehouse: 'ENT-003 Marrakech', countedItems: 198, discrepancies: 7, status: 'completed' },
  { id: 'INV-2024-008', date: '20/12/2024', warehouse: 'ENT-004 Tanger', countedItems: 312, discrepancies: 18, status: 'validated' },
  { id: 'INV-2024-007', date: '01/12/2024', warehouse: 'ENT-005 Fès', countedItems: 124, discrepancies: 2, status: 'validated' },
  { id: 'INV-2024-006', date: '01/07/2024', warehouse: 'ENT-001 Casablanca', countedItems: 265, discrepancies: 9, status: 'validated' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  in_progress: { label: 'En cours', color: 'bg-blue-100 text-blue-800' },
  completed: { label: 'Terminé', color: 'bg-yellow-100 text-yellow-800' },
  validated: { label: 'Validé', color: 'bg-green-100 text-green-800' },
}

export default function PhysicalInventoryPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/inventory" className="hover:text-gray-700">Stock</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Inventaires physiques</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Inventaires physiques</h1>
          <p className="text-gray-600 mt-1">Comptage et validation du stock physique</p>
        </div>
        <Link
          href="/inventory/physical/new"
          className="inline-flex items-center gap-2 bg-inventory-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-inventory-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvel inventaire
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-inventory-light rounded-xl">
            <ClipboardCheck className="w-6 h-6 text-inventory-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Inventaires 2025</p>
            <p className="text-2xl font-bold text-gray-900">3</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Clock className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En cours</p>
            <p className="text-2xl font-bold text-gray-900">1</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Validés</p>
            <p className="text-2xl font-bold text-gray-900">4</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total écarts</p>
            <p className="text-2xl font-bold text-gray-900">51</p>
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
              placeholder="Rechercher par N° inventaire ou entrepôt..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT"
            />
          </div>
          <div className="flex gap-2">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT">
              <option value="">Tous statuts</option>
              <option value="in_progress">En cours</option>
              <option value="completed">Terminé</option>
              <option value="validated">Validé</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Physical Inventories Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">N° Inventaire</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Entrepôt</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Articles comptés</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Écarts</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {physicalInventories.map((inv) => (
                <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-medium text-inventory-DEFAULT">{inv.id}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{inv.date}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{inv.warehouse}</td>
                  <td className="px-6 py-4 text-center text-gray-700">{inv.countedItems}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`font-medium ${inv.discrepancies > 10 ? 'text-red-600' : inv.discrepancies > 5 ? 'text-orange-600' : 'text-green-600'}`}>
                      {inv.discrepancies}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[inv.status].color}`}>
                      {statusConfig[inv.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/inventory/physical/${inv.id}`} className="text-inventory-DEFAULT hover:underline text-sm font-medium">
                      {inv.status === 'in_progress' ? 'Continuer' : 'Voir'}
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
