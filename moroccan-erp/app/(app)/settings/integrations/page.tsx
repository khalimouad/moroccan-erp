import { Card } from '@/components/dashboard'
import { ChevronRight, CheckCircle, XCircle, Settings, Globe, Mail, Lock, FileText, CreditCard } from 'lucide-react'
import Link from 'next/link'

const integrations = [
  {
    id: 'simpl',
    name: 'SIMPL - DGI',
    description: 'Plateforme de teledeclaration de la Direction Generale des Impots. Depot TVA, IS, IR et autres declarations fiscales.',
    icon: 'file',
    status: 'connected',
    lastSync: '20/02/2025',
    category: 'Fiscal',
    details: 'Identifiant: 456789-A',
  },
  {
    id: 'cnss',
    name: 'CNSS en ligne',
    description: 'Portail de la Caisse Nationale de Securite Sociale pour les declarations et paiements des cotisations sociales.',
    icon: 'shield',
    status: 'connected',
    lastSync: '15/02/2025',
    category: 'Social',
    details: 'Matricule CNSS: 12345678',
  },
  {
    id: 'bank',
    name: 'API Bancaire - Attijariwafa',
    description: 'Connexion directe au compte bancaire pour les rapprochements automatiques et virements en masse.',
    icon: 'credit',
    status: 'not_connected',
    lastSync: null,
    category: 'Banque',
    details: null,
  },
  {
    id: 'smtp',
    name: 'Email / SMTP',
    description: "Envoi automatique des factures, devis, relances et bulletins de paie par email a vos clients et employes.",
    icon: 'mail',
    status: 'connected',
    lastSync: '22/02/2025',
    category: 'Communication',
    details: 'smtp.gmail.com:587',
  },
  {
    id: 'esign',
    name: 'Signature electronique',
    description: 'Integration avec YouSign ou DocuSign pour la signature electronique des contrats et documents officiels.',
    icon: 'lock',
    status: 'not_connected',
    lastSync: null,
    category: 'Documents',
    details: null,
  },
  {
    id: 'ocr',
    name: 'Reconnaissance OCR - Factures',
    description: 'Scan et extraction automatique des donnees des factures fournisseurs par reconnaissance optique.',
    icon: 'globe',
    status: 'error',
    lastSync: '10/02/2025',
    category: 'IA',
    details: 'Erreur de connexion',
  },
]

function IntegrationIcon({ type }: { type: string }) {
  if (type === 'file') return <FileText className="w-6 h-6" />
  if (type === 'credit') return <CreditCard className="w-6 h-6" />
  if (type === 'mail') return <Mail className="w-6 h-6" />
  if (type === 'lock') return <Lock className="w-6 h-6" />
  if (type === 'globe') return <Globe className="w-6 h-6" />
  return <Settings className="w-6 h-6" />
}

const statusConfig: Record<string, { label: string; color: string; badge: string }> = {
  connected: { label: 'Connecte', color: 'text-green-600', badge: 'bg-green-100 text-green-800' },
  not_connected: { label: 'Non connecte', color: 'text-gray-400', badge: 'bg-gray-100 text-gray-600' },
  error: { label: 'Erreur', color: 'text-red-600', badge: 'bg-red-100 text-red-800' },
}

export default function IntegrationsPage() {
  const connectedCount = integrations.filter(i => i.status === 'connected').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/settings" className="hover:text-gray-700">Parametres</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Integrations</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
          <p className="text-gray-600 mt-1">Connectez votre ERP aux services externes et administrations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-gray-100 rounded-xl">
            <Globe className="w-6 h-6 text-gray-700" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Integrations disponibles</p>
            <p className="text-2xl font-bold text-gray-900">{integrations.length}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Connectees</p>
            <p className="text-2xl font-bold text-green-600">{connectedCount}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-gray-100 rounded-xl">
            <XCircle className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Non configurees</p>
            <p className="text-2xl font-bold text-gray-900">2</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <XCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En erreur</p>
            <p className="text-2xl font-bold text-red-600">1</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map((intg) => (
          <Card key={intg.id} className={`hover:shadow-md transition-shadow ${intg.status === 'error' ? 'border border-red-200' : ''}`}>
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl flex-shrink-0 ${
                intg.status === 'connected' ? 'bg-green-50 text-green-600' :
                intg.status === 'error' ? 'bg-red-50 text-red-600' :
                'bg-gray-100 text-gray-500'
              }`}>
                <IntegrationIcon type={intg.icon} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{intg.name}</h3>
                    <span className="text-xs text-gray-500">{intg.category}</span>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 ${statusConfig[intg.status].badge}`}>
                    {intg.status === 'connected' && <CheckCircle className="w-3 h-3" />}
                    {intg.status !== 'connected' && <XCircle className="w-3 h-3" />}
                    {statusConfig[intg.status].label}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">{intg.description}</p>
                {intg.details && (
                  <p className={`text-xs mt-2 font-mono ${intg.status === 'error' ? 'text-red-600' : 'text-gray-500'}`}>
                    {intg.details}
                  </p>
                )}
                {intg.lastSync && intg.status !== 'error' && (
                  <p className="text-xs text-gray-400 mt-1">Derniere sync: {intg.lastSync}</p>
                )}
                <div className="mt-3">
                  <button className={`text-sm font-medium ${intg.status === 'connected' ? 'text-gray-700 hover:underline' : 'text-blue-600 hover:underline'}`}>
                    {intg.status === 'connected' ? 'Configurer' : intg.status === 'error' ? 'Resoudre' : 'Connecter'}
                  </button>
                  {intg.status === 'connected' && (
                    <button className="text-sm text-red-500 hover:underline ml-4">
                      Deconnecter
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
