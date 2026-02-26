import Link from 'next/link'
import { ArrowLeft, Truck, User, MapPin, Package, CheckCircle } from 'lucide-react'
import { Card } from '@/components/dashboard'

const mockDelivery = {
  id: 'BL-2026-0078',
  orderRef: 'CMD-2026-0042',
  client: 'COSUMAR S.A.',
  clientCode: 'CLI-0089',
  date: '23/02/2026',
  deliveryAddress: 'Zone Industrielle Aïn Sebaâ, Casablanca 20250',
  carrier: 'Transport Express Maroc',
  trackingRef: 'TEM-2026-78451',
  status: 'En cours de livraison',
  lines: [
    { product: 'Emballage carton 50kg', ref: 'EMB-001', qtyOrdered: 500, qtyDelivered: 500, unit: 'Unité' },
    { product: 'Film plastique 200m', ref: 'FIL-002', qtyOrdered: 120, qtyDelivered: 120, unit: 'Rouleau' },
    { product: 'Palette bois 120x80', ref: 'PAL-003', qtyOrdered: 80, qtyDelivered: 75, unit: 'Pièce' },
    { product: 'Ruban adhésif 50mm', ref: 'RUB-004', qtyOrdered: 300, qtyDelivered: 300, unit: 'Rouleau' },
  ],
}

const statusColors: Record<string, string> = {
  'Brouillon': 'bg-gray-100 text-gray-700',
  'Prêt à expédier': 'bg-blue-100 text-blue-700',
  'En cours de livraison': 'bg-orange-100 text-orange-700',
  'Livré': 'bg-green-100 text-green-700',
  'Partiellement livré': 'bg-yellow-100 text-yellow-700',
}

export default function DeliveryDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/sales/deliveries" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{mockDelivery.id}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[mockDelivery.status]}`}>
              {mockDelivery.status}
            </span>
          </div>
          <p className="text-gray-600 mt-1">
            Bon de livraison — Commande{' '}
            <Link href={`/sales/orders/${mockDelivery.orderRef}`} className="text-sales-DEFAULT hover:underline">
              {mockDelivery.orderRef}
            </Link>
          </p>
        </div>
        <button className="px-4 py-2 bg-sales-DEFAULT text-white rounded-lg hover:bg-sales-dark transition-colors text-sm font-medium flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          Valider livraison
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-sales-light rounded-lg">
              <User className="w-5 h-5 text-sales-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Client</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockDelivery.client}</p>
              <p className="text-sm text-gray-500">{mockDelivery.clientCode}</p>
              <p className="text-sm text-gray-500 mt-1">Date BL : {mockDelivery.date}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-sales-light rounded-lg">
              <MapPin className="w-5 h-5 text-sales-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Adresse de livraison</p>
              <p className="font-semibold text-gray-900 mt-0.5 text-sm leading-snug">{mockDelivery.deliveryAddress}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-sales-light rounded-lg">
              <Truck className="w-5 h-5 text-sales-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Transporteur</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockDelivery.carrier}</p>
              <p className="text-sm text-gray-500 font-mono">{mockDelivery.trackingRef}</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-sales-DEFAULT" />
          <h2 className="text-lg font-semibold text-gray-900">Détail des articles</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Référence</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Produit</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Qté commandée</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Qté livrée</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Unité</th>
                <th className="text-center py-3 px-4 text-gray-500 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody>
              {mockDelivery.lines.map((line, i) => {
                const complete = line.qtyDelivered >= line.qtyOrdered
                return (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-500 font-mono text-xs">{line.ref}</td>
                    <td className="py-3 px-4 text-gray-900 font-medium">{line.product}</td>
                    <td className="py-3 px-4 text-right text-gray-600">{line.qtyOrdered}</td>
                    <td className="py-3 px-4 text-right font-semibold text-gray-900">{line.qtyDelivered}</td>
                    <td className="py-3 px-4 text-gray-500">{line.unit}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${complete ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {complete ? 'Complet' : 'Partiel'}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Suivi de livraison</h2>
        <div className="space-y-4">
          {[
            { time: '23/02/2026 08:15', event: 'BL créé et marchandise préparée en entrepôt', done: true },
            { time: '23/02/2026 11:30', event: 'Expédition prise en charge par Transport Express Maroc', done: true },
            { time: '23/02/2026 14:00', event: 'En cours de livraison — Arrivée prévue avant 18h00', done: true },
            { time: '—', event: 'Confirmation de réception par le client', done: false },
          ].map((evt, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${evt.done ? 'bg-sales-DEFAULT' : 'bg-gray-300'}`} />
              <div>
                <p className={`text-sm font-medium ${evt.done ? 'text-gray-900' : 'text-gray-400'}`}>{evt.event}</p>
                <p className="text-xs text-gray-500 mt-0.5">{evt.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
