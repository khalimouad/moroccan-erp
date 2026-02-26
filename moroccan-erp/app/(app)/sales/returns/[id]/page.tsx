import Link from 'next/link'
import { ArrowLeft, RotateCcw, User, FileText, AlertTriangle, Package } from 'lucide-react'
import { Card } from '@/components/dashboard'

const mockReturn = {
  id: 'RET-2026-0011',
  blRef: 'BL-2026-0065',
  orderRef: 'CMD-2026-0038',
  client: 'Moroccan Beverages SARL',
  clientCode: 'CLI-0054',
  date: '21/02/2026',
  status: 'En attente de validation',
  motif: 'Marchandise endommagée lors du transport',
  handledBy: 'Fatima Zahra Alaoui',
  lines: [
    { product: 'Bouteilles verre 75cl', ref: 'BOU-075', qtyDelivered: 500, qtyReturned: 48, unit: 'Pièce', motif: 'Brisées' },
    { product: 'Cartons emballage 6x75cl', ref: 'CAR-675', qtyDelivered: 84, qtyReturned: 8, unit: 'Pièce', motif: 'Déformés' },
  ],
}

const statusColors: Record<string, string> = {
  'En attente de validation': 'bg-yellow-100 text-yellow-700',
  'Validé': 'bg-green-100 text-green-700',
  'Refusé': 'bg-red-100 text-red-700',
  'Remboursé': 'bg-blue-100 text-blue-700',
}

export default function SalesReturnDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/sales/returns" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{mockReturn.id}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[mockReturn.status]}`}>
              {mockReturn.status}
            </span>
          </div>
          <p className="text-gray-600 mt-1">Retour marchandise — {params.id}</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium">
            Refuser
          </button>
          <button className="px-4 py-2 bg-sales-DEFAULT text-white rounded-lg hover:bg-sales-dark transition-colors text-sm font-medium flex items-center gap-2">
            <RotateCcw className="w-4 h-4" />
            Valider retour
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-sales-light rounded-lg">
              <User className="w-5 h-5 text-sales-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Client</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockReturn.client}</p>
              <p className="text-sm text-gray-500">{mockReturn.clientCode}</p>
              <p className="text-sm text-gray-500 mt-1">Traité par : {mockReturn.handledBy}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-sales-light rounded-lg">
              <FileText className="w-5 h-5 text-sales-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Références</p>
              <p className="text-sm font-medium text-gray-900 mt-0.5">
                BL :{' '}
                <Link href={`/sales/deliveries/${mockReturn.blRef}`} className="text-sales-DEFAULT hover:underline">
                  {mockReturn.blRef}
                </Link>
              </p>
              <p className="text-sm text-gray-600">
                Commande :{' '}
                <Link href={`/sales/orders/${mockReturn.orderRef}`} className="text-sales-DEFAULT hover:underline">
                  {mockReturn.orderRef}
                </Link>
              </p>
              <p className="text-sm text-gray-500 mt-1">Date retour : {mockReturn.date}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-orange-50 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Motif du retour</p>
              <p className="font-semibold text-gray-900 mt-0.5 text-sm">{mockReturn.motif}</p>
              <p className="text-sm text-gray-500 mt-1">Constaté à la réception client</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-sales-DEFAULT" />
          <h2 className="text-lg font-semibold text-gray-900">Articles retournés</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Référence</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Produit</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Qté livrée</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Qté retournée</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Unité</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Motif</th>
              </tr>
            </thead>
            <tbody>
              {mockReturn.lines.map((line, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-500 font-mono text-xs">{line.ref}</td>
                  <td className="py-3 px-4 text-gray-900 font-medium">{line.product}</td>
                  <td className="py-3 px-4 text-right text-gray-600">{line.qtyDelivered}</td>
                  <td className="py-3 px-4 text-right font-bold text-red-600">{line.qtyReturned}</td>
                  <td className="py-3 px-4 text-gray-500">{line.unit}</td>
                  <td className="py-3 px-4 text-orange-600 text-sm">{line.motif}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Traitement après validation</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { title: 'Avoir commercial', desc: 'Émettre une note de crédit pour le montant des articles retournés' },
            { title: 'Renvoi marchandise', desc: 'Créer un nouveau BL pour les articles en remplacement' },
            { title: 'Mise en rebut', desc: 'Déclasser les articles non conformes et ajuster le stock' },
          ].map((action, i) => (
            <div key={i} className="p-3 border border-gray-200 rounded-lg hover:border-sales-DEFAULT cursor-pointer transition-colors">
              <p className="text-sm font-medium text-gray-900">{action.title}</p>
              <p className="text-xs text-gray-500 mt-1">{action.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
