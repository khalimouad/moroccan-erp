import { Card } from '@/components/dashboard'
import { Building2, Users, Shield, Hash, Plug, Bell, Database, Globe } from 'lucide-react'
import Link from 'next/link'

const settingsGroups = [
  {
    title: 'Entreprise',
    description: 'Informations légales et paramètres généraux',
    icon: Building2,
    href: '/settings/company',
    color: 'primary',
    items: ['Informations légales', 'Adresse', 'Logo', 'Exercice fiscal']
  },
  {
    title: 'Utilisateurs',
    description: 'Gestion des comptes utilisateurs',
    icon: Users,
    href: '/settings/users',
    color: 'sales',
    items: ['Liste des utilisateurs', 'Invitations', 'Permissions']
  },
  {
    title: 'Rôles & Permissions',
    description: 'Configuration des rôles',
    icon: Shield,
    href: '/settings/roles',
    color: 'accounting',
    items: ['Rôles prédéfinis', 'Rôles personnalisés', 'Droits d\'accès']
  },
  {
    title: 'Numérotation',
    description: 'Séquences de numéros',
    icon: Hash,
    href: '/settings/numbering',
    color: 'inventory',
    items: ['Factures', 'Commandes', 'Écritures', 'Autres documents']
  },
  {
    title: 'Intégrations',
    description: 'Connexions externes',
    icon: Plug,
    href: '/settings/integrations',
    color: 'purchases',
    items: ['SIMPL', 'Banques', 'Autres services']
  },
  {
    title: 'Notifications',
    description: 'Alertes et rappels',
    icon: Bell,
    href: '/settings/notifications',
    color: 'hr',
    items: ['Email', 'SMS', 'Notifications in-app']
  },
  {
    title: 'Sauvegardes',
    description: 'Exports et sauvegardes',
    icon: Database,
    href: '/settings/backups',
    color: 'reports',
    items: ['Exports', 'Sauvegardes automatiques', 'Restauration']
  },
  {
    title: 'Localisation',
    description: 'Langue et format',
    icon: Globe,
    href: '/settings/localization',
    color: 'primary',
    items: ['Langue', 'Devise', 'Format de date', 'Fuseau horaire']
  },
]

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>
        <p className="text-gray-600 mt-1">Configuration de votre compte et de l'application</p>
      </div>

      {/* Company Info Card */}
      <Card>
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center">
            <Building2 className="w-8 h-8 text-primary-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900">Entreprise Demo SARL</h2>
            <p className="text-sm text-gray-500 mt-1">
              ICE: 001234567890123 • RC: 12345 • IF: 12345678
            </p>
            <p className="text-sm text-gray-500">
              123 Avenue Mohammed V, Casablanca, Maroc
            </p>
          </div>
          <Link
            href="/settings/company"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm"
          >
            Modifier
          </Link>
        </div>
      </Card>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {settingsGroups.map((group) => {
          const Icon = group.icon
          const colorMap: Record<string, string> = {
            primary: 'bg-primary-50 text-primary-600 hover:bg-primary-100',
            sales: 'bg-sales-light text-sales-DEFAULT hover:bg-sales-DEFAULT hover:text-white',
            accounting: 'bg-accounting-light text-accounting-DEFAULT hover:bg-accounting-DEFAULT hover:text-white',
            inventory: 'bg-inventory-light text-inventory-DEFAULT hover:bg-inventory-DEFAULT hover:text-white',
            purchases: 'bg-purchases-light text-purchases-DEFAULT hover:bg-purchases-DEFAULT hover:text-white',
            hr: 'bg-hr-light text-hr-DEFAULT hover:bg-hr-DEFAULT hover:text-white',
            reports: 'bg-reports-light text-reports-DEFAULT hover:bg-reports-DEFAULT hover:text-white',
          }

          return (
            <Link
              key={group.href}
              href={group.href}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-card-hover transition-all group"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors ${colorMap[group.color]}`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600">{group.title}</h3>
              <p className="text-sm text-gray-500 mb-3">{group.description}</p>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item} className="text-xs text-gray-400 flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </Link>
          )
        })}
      </div>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <h3 className="text-lg font-semibold text-red-900 mb-2">Zone de danger</h3>
        <p className="text-sm text-gray-600 mb-4">
          Actions irréversibles. Procédez avec précaution.
        </p>
        <div className="flex gap-3">
          <button className="px-4 py-2 text-sm font-medium text-red-600 border border-red-300 rounded-lg hover:bg-red-50">
            Réinitialiser les données
          </button>
          <button className="px-4 py-2 text-sm font-medium text-red-600 border border-red-300 rounded-lg hover:bg-red-50">
            Supprimer le compte
          </button>
        </div>
      </Card>
    </div>
  )
}
