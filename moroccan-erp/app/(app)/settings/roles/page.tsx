import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Shield, Users, Lock, Eye } from 'lucide-react'
import Link from 'next/link'

const roles = [
  {
    name: 'Administrateur',
    description: 'Acces complet a toutes les fonctionnalites et parametres systeme',
    users: 1,
    permissions: 'Toutes les permissions',
    color: 'bg-purple-100 text-purple-800',
  },
  {
    name: 'Responsable Ventes',
    description: 'Gestion des commandes, devis, livraisons et suivi clients',
    users: 2,
    permissions: 'Ventes, Facturation (lecture), Stock (lecture)',
    color: 'bg-sales-light text-sales-DEFAULT',
  },
  {
    name: 'Comptable',
    description: 'Saisie comptable, rapprochement bancaire, declarations fiscales',
    users: 2,
    permissions: 'Comptabilite, Facturation, Rapports financiers',
    color: 'bg-accounting-light text-accounting-DEFAULT',
  },
  {
    name: 'Responsable Stock',
    description: 'Gestion des produits, mouvements de stock, inventaires',
    users: 1,
    permissions: 'Stock, Achats (lecture), Rapports stock',
    color: 'bg-inventory-light text-inventory-DEFAULT',
  },
  {
    name: 'RH',
    description: 'Gestion des employes, conges, paie et declarations sociales',
    users: 1,
    permissions: 'RH complet, Rapports RH',
    color: 'bg-hr-light text-hr-DEFAULT',
  },
  {
    name: 'Acheteur',
    description: 'Creation et suivi des commandes fournisseurs et receptions',
    users: 1,
    permissions: 'Achats, Stock (lecture), Fournisseurs',
    color: 'bg-purchases-light text-purchases-DEFAULT',
  },
  {
    name: 'Consultation',
    description: 'Acces en lecture seule aux rapports et tableaux de bord',
    users: 2,
    permissions: 'Rapports (lecture), Tableaux de bord',
    color: 'bg-gray-100 text-gray-700',
  },
]

export default function RolesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/settings" className="hover:text-gray-700">Parametres</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Roles</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Roles et permissions</h1>
          <p className="text-gray-600 mt-1">Definissez les droits d acces par role utilisateur</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-700 transition-colors">
          <Plus className="w-4 h-4" />
          Nouveau role
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-gray-100 rounded-xl">
            <Shield className="w-6 h-6 text-gray-700" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Roles definis</p>
            <p className="text-2xl font-bold text-gray-900">{roles.length}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purple-50 rounded-xl">
            <Lock className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Modules proteges</p>
            <p className="text-2xl font-bold text-gray-900">8</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Utilisateurs assignes</p>
            <p className="text-2xl font-bold text-gray-900">10</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <Eye className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Consultation seule</p>
            <p className="text-2xl font-bold text-gray-900">2</p>
          </div>
        </Card>
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Role</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Utilisateurs</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Permissions principales</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {roles.map((role, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${role.color}`}>
                      <Shield className="w-3.5 h-3.5" />
                      {role.name}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm max-w-xs">{role.description}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1 text-gray-700">
                      <Users className="w-4 h-4 text-gray-400" />
                      {role.users}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{role.permissions}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Link href={`/settings/roles/${idx}`} className="text-gray-700 hover:underline text-sm font-medium">
                        Modifier
                      </Link>
                      <button className="text-red-600 hover:underline text-sm">
                        Supprimer
                      </button>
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
