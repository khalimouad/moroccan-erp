import { Card } from '@/components/dashboard'
import { ChevronRight, Hash, Save } from 'lucide-react'
import Link from 'next/link'

const numberingConfigs = [
  { id: 'FAC', label: 'Factures', prefix: 'FAC', separator: '-', year: 'YYYY', sequence: 'NNNN', example: 'FAC-2025-0001', current: 132, module: 'invoicing' },
  { id: 'AV', label: 'Avoirs', prefix: 'AV', separator: '-', year: 'YYYY', sequence: 'NNNN', example: 'AV-2025-0001', current: 24, module: 'invoicing' },
  { id: 'DEV', label: 'Devis', prefix: 'DEV', separator: '-', year: 'YYYY', sequence: 'NNNN', example: 'DEV-2025-0001', current: 42, module: 'sales' },
  { id: 'SO', label: 'Commandes clients', prefix: 'SO', separator: '-', year: 'YYYY', sequence: 'NNNN', example: 'SO-2025-0001', current: 48, module: 'sales' },
  { id: 'BL', label: 'Bons de livraison', prefix: 'BL', separator: '-', year: 'YYYY', sequence: 'NNNN', example: 'BL-2025-0001', current: 89, module: 'sales' },
  { id: 'PO', label: 'Commandes fournisseurs', prefix: 'PO', separator: '-', year: 'YYYY', sequence: 'NNNN', example: 'PO-2025-0001', current: 67, module: 'purchases' },
  { id: 'DA', label: "Demandes d achat", prefix: 'DA', separator: '-', year: 'YYYY', sequence: 'NNNN', example: 'DA-2025-0001', current: 34, module: 'purchases' },
  { id: 'MVT', label: 'Mouvements stock', prefix: 'MVT', separator: '-', year: 'YYYY', sequence: 'NNNN', example: 'MVT-2025-0001', current: 312, module: 'inventory' },
  { id: 'INV', label: 'Inventaires', prefix: 'INV', separator: '-', year: 'YYYY', sequence: 'NNNN', example: 'INV-2025-0001', current: 3, module: 'inventory' },
  { id: 'PAY', label: 'Paiements', prefix: 'PAY', separator: '-', year: 'YYYY', sequence: 'NNNN', example: 'PAY-2025-0001', current: 89, module: 'invoicing' },
]

const moduleColors: Record<string, string> = {
  invoicing: 'bg-primary-50 text-primary-600',
  sales: 'bg-sales-light text-sales-DEFAULT',
  purchases: 'bg-purchases-light text-purchases-DEFAULT',
  inventory: 'bg-inventory-light text-inventory-DEFAULT',
}

export default function NumberingPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/settings" className="hover:text-gray-700">Parametres</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Numerotation</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Configuration de la numerotation</h1>
          <p className="text-gray-600 mt-1">Definissez les formats de numerotation pour chaque type de document</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-700 transition-colors">
          <Save className="w-4 h-4" />
          Sauvegarder
        </button>
      </div>

      <Card className="!p-4 bg-blue-50 border border-blue-200">
        <div className="flex items-start gap-3">
          <Hash className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="font-medium text-blue-900">Format de numerotation</p>
            <p className="text-sm text-blue-700 mt-1">
              Utilisez les variables suivantes: <code className="bg-blue-100 px-1 rounded">YYYY</code> (annee), 
              <code className="bg-blue-100 px-1 rounded ml-1">MM</code> (mois), 
              <code className="bg-blue-100 px-1 rounded ml-1">NNNN</code> (sequence numerique avec zeros).
              Exemple: <strong>FAC-2025-0042</strong>
            </p>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {numberingConfigs.map((config) => (
          <Card key={config.id} className="!p-0 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5">
              <div className="flex items-center gap-3 w-48 flex-shrink-0">
                <span className={`px-2 py-1 rounded text-xs font-bold ${moduleColors[config.module]}`}>
                  {config.module.toUpperCase()}
                </span>
                <span className="font-medium text-gray-900">{config.label}</span>
              </div>
              <div className="flex flex-1 flex-wrap items-center gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Prefixe</label>
                  <input
                    type="text"
                    defaultValue={config.prefix}
                    className="w-20 px-2 py-1.5 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
                <span className="text-gray-400 font-bold mt-4">-</span>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Annee</label>
                  <input
                    type="text"
                    defaultValue={config.year}
                    className="w-20 px-2 py-1.5 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
                <span className="text-gray-400 font-bold mt-4">-</span>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Sequence</label>
                  <input
                    type="text"
                    defaultValue={config.sequence}
                    className="w-24 px-2 py-1.5 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
                <div className="ml-4">
                  <label className="block text-xs text-gray-500 mb-1">Exemple</label>
                  <span className="font-mono text-sm bg-gray-100 px-3 py-1.5 rounded-lg text-gray-700">{config.example}</span>
                </div>
                <div className="ml-4">
                  <label className="block text-xs text-gray-500 mb-1">Compteur actuel</label>
                  <span className="font-bold text-gray-900">{config.current}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
