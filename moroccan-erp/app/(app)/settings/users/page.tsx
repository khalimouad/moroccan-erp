import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, Users, UserCheck, UserX, Shield } from 'lucide-react'
import Link from 'next/link'

const users = [
  { name: 'Rachida Bensouda', email: 'r.bensouda@erp-maroc.ma', role: 'Administrateur', lastAccess: '22/02/2025 09:15', status: 'active' },
  { name: 'Ahmed Benali', email: 'a.benali@erp-maroc.ma', role: 'Responsable Ventes', lastAccess: '22/02/2025 08:42', status: 'active' },
  { name: 'Fatima Zahra El Idrissi', email: 'f.elidrissi@erp-maroc.ma', role: 'Comptable', lastAccess: '22/02/2025 08:30', status: 'active' },
  { name: 'Youssef Alami', email: 'y.alami@erp-maroc.ma', role: 'Responsable Stock', lastAccess: '21/02/2025 17:00', status: 'active' },
  { name: 'Nadia Cherkaoui', email: 'n.cherkaoui@erp-maroc.ma', role: 'RH', lastAccess: '20/02/2025 14:20', status: 'active' },
  { name: 'Karim Tazi', email: 'k.tazi@erp-maroc.ma', role: 'Acheteur', lastAccess: '19/02/2025 11:05', status: 'inactive' },
  { name: 'Said Ouali', email: 's.ouali@erp-maroc.ma', role: 'Consultation', lastAccess: '15/02/2025 09:00', status: 'inactive' },
]

const roleColors: Record<string, string> = {
  Administrateur: 'bg-purple-100 text-purple-800',
  Comptable: 'bg-accounting-light text-accounting-DEFAULT',
  'Responsable Ventes': 'bg-sales-light text-sales-DEFAULT',
  'Responsable Stock': 'bg-inventory-light text-inventory-DEFAULT',
  RH: 'bg-hr-light text-hr-DEFAULT',
  Acheteur: 'bg-purchases-light text-purchases-DEFAULT',
  Consultation: 'bg-gray-100 text-gray-700',
}

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/settings" className="hover:text-gray-700">Parametres</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Utilisateurs</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Utilisateurs</h1>
          <p className="text-gray-600 mt-1">Gestion des comptes et droits d acces</p>
        </div>
        <Link
          href="/settings/users/new"
          className="inline-flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvel utilisateur
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-gray-100 rounded-xl">
            <Users className="w-6 h-6 text-gray-700" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total utilisateurs</p>
            <p className="text-2xl font-bold text-gray-900">7</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <UserCheck className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Actifs</p>
            <p className="text-2xl font-bold text-gray-900">5</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-gray-100 rounded-xl">
            <UserX className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Inactifs</p>
            <p className="text-2xl font-bold text-gray-900">2</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purple-50 rounded-xl">
            <Shield className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Administrateurs</p>
            <p className="text-2xl font-bold text-gray-900">1</p>
          </div>
        </Card>
      </div>

      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom ou email..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
            />
          </div>
          <div className="flex gap-2">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none">
              <option value="">Tous roles</option>
              <option value="admin">Administrateur</option>
              <option value="comptable">Comptable</option>
              <option value="ventes">Ventes</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none">
              <option value="">Tous statuts</option>
              <option value="active">Actif</option>
              <option value="inactive">Inactif</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Nom</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Email</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Role</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Dernier acces</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {users.map((u, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{u.name}</td>
                  <td className="px-6 py-4 text-gray-600">{u.email}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${roleColors[u.role] ?? 'bg-gray-100 text-gray-700'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{u.lastAccess}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${u.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                      {u.status === 'active' ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/settings/users/${idx}`} className="text-gray-700 hover:underline text-sm font-medium">
                      Modifier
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
