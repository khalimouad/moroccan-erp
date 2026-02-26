import Link from 'next/link'
import { ArrowLeft, ClipboardList, User, Calendar, AlertCircle, Package, CheckCircle } from 'lucide-react'
import { Card } from '@/components/dashboard'

const mockRequest = {
  id: 'DA-2026-0055',
  requester: 'Mohammed Tazi',
  department: 'Maintenance & Production',
  date: '19/02/2026',
  neededBy: '01/03/2026',
  status: 'En cours d\'approbation',
  priority: 'Haute',
  approver: 'Khalid Mansouri',
  justification: 'Renouvellement du stock de consommables maintenance suite à audit interne — niveau critique atteint.',
  lines: [
    { product: 'Gants de protection nitrile T9', ref: 'SEC-GAN9', qty: 200, unit: 'Paire', estimatedPrice: 8.50, total: 1700 },
    { product: 'Lunettes de sécurité anti-projections', ref: 'SEC-LUN', qty: 50, unit: 'Pièce', estimatedPrice: 22.00, total: 1100 },
    { product: 'Casques de chantier blanc', ref: 'SEC-CAS', qty: 20, unit: 'Pièce', estimatedPrice: 45.00, total: 900 },
    { product: 'Chaussures de sécurité S3 T42', ref: 'SEC-CH42', qty: 15, unit: 'Paire', estimatedPrice: 280.00, total: 4200 },
    { product: 'Combinaison de travail taille L', ref: 'SEC-COML', qty: 30, unit: 'Pièce', estimatedPrice: 95.00, total: 2850 },
  ],
}

const totalEstimated = mockRequest.lines.reduce((s, l) => s + l.total, 0)

const statusColors: Record<string, string> = {
  'Brouillon': 'bg-gray-100 text-gray-700',
  "En cours d'approbation": 'bg-yellow-100 text-yellow-700',
  'Approuvée': 'bg-green-100 text-green-700',
  'Rejetée': 'bg-red-100 text-red-700',
  'Commandée': 'bg-purchases-light text-purchases-DEFAULT',
}

const priorityColors: Record<string, string> = {
  'Basse': 'bg-gray-100 text-gray-600',
  'Normale': 'bg-blue-100 text-blue-700',
  'Haute': 'bg-orange-100 text-orange-700',
  'Urgente': 'bg-red-100 text-red-700',
}

export default function PurchaseRequestDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/purchases/requests" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{mockRequest.id}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[mockRequest.status]}`}>
              {mockRequest.status}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColors[mockRequest.priority]}`}>
              Priorité : {mockRequest.priority}
            </span>
          </div>
          <p className="text-gray-600 mt-1">Demande d'achat — {params.id}</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium">
            Rejeter
          </button>
          <button className="px-4 py-2 bg-purchases-DEFAULT text-white rounded-lg hover:bg-purchases-dark transition-colors text-sm font-medium flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Approuver
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purchases-light rounded-lg">
              <User className="w-5 h-5 text-purchases-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Demandeur</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockRequest.requester}</p>
              <p className="text-sm text-gray-500">{mockRequest.department}</p>
              <p className="text-sm text-gray-500 mt-1">Approbateur : {mockRequest.approver}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purchases-light rounded-lg">
              <Calendar className="w-5 h-5 text-purchases-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Dates</p>
              <p className="font-semibold text-gray-900 mt-0.5">Créée le : {mockRequest.date}</p>
              <p className="text-sm text-orange-600 font-medium">Besoin avant : {mockRequest.neededBy}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purchases-light rounded-lg">
              <AlertCircle className="w-5 h-5 text-purchases-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Budget estimé</p>
              <p className="font-semibold text-gray-900 mt-0.5 text-lg">{totalEstimated.toLocaleString('fr-MA')} MAD</p>
              <p className="text-sm text-gray-500">Hors taxes</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Justification</h2>
        <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700">{mockRequest.justification}</div>
      </Card>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-purchases-DEFAULT" />
          <h2 className="text-lg font-semibold text-gray-900">Articles demandés</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Référence</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Désignation</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Qté</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Unité</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Prix estimé</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Total estimé</th>
              </tr>
            </thead>
            <tbody>
              {mockRequest.lines.map((line, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-500 font-mono text-xs">{line.ref}</td>
                  <td className="py-3 px-4 text-gray-900 font-medium">{line.product}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{line.qty}</td>
                  <td className="py-3 px-4 text-gray-500">{line.unit}</td>
                  <td className="py-3 px-4 text-right text-gray-600">{line.estimatedPrice.toFixed(2)} MAD</td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">{line.total.toLocaleString('fr-MA')} MAD</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-300">
                <td colSpan={5} className="py-3 px-4 text-right font-bold text-gray-900">Total estimé HT</td>
                <td className="py-3 px-4 text-right font-bold text-purchases-DEFAULT text-base">{totalEstimated.toLocaleString('fr-MA')} MAD</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    </div>
  )
}
