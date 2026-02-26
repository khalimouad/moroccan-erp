import Link from 'next/link'
import { ArrowLeft, ShoppingCart, User, Calendar, CheckCircle, Truck, FileText, Package } from 'lucide-react'
import { Card } from '@/components/dashboard'

const mockOrder = {
  id: 'CMD-2026-0042',
  client: 'COSUMAR S.A.',
  clientCode: 'CLI-0089',
  date: '18/02/2026',
  deliveryDate: '25/02/2026',
  status: 'Confirmée',
  reference: 'PO-COSUMAR-2026-112',
  lines: [
    { product: 'Emballage carton 50kg', ref: 'EMB-001', qty: 500, unit: 'Unité', unitPrice: 12.50, total: 6250 },
    { product: 'Film plastique 200m', ref: 'FIL-002', qty: 120, unit: 'Rouleau', unitPrice: 85.00, total: 10200 },
    { product: 'Palette bois 120x80', ref: 'PAL-003', qty: 80, unit: 'Pièce', unitPrice: 45.00, total: 3600 },
    { product: 'Ruban adhésif 50mm', ref: 'RUB-004', qty: 300, unit: 'Rouleau', unitPrice: 8.75, total: 2625 },
  ],
}

const ht = mockOrder.lines.reduce((s, l) => s + l.total, 0)
const tva = ht * 0.20
const ttc = ht + tva

const statusColors: Record<string, string> = {
  'Brouillon': 'bg-gray-100 text-gray-700',
  'Confirmée': 'bg-sales-light text-sales-DEFAULT',
  'Livrée': 'bg-green-100 text-green-700',
  'Facturée': 'bg-primary-50 text-primary-600',
  'Annulée': 'bg-red-100 text-red-700',
}

export default function SalesOrderDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/sales/orders" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{mockOrder.id}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[mockOrder.status]}`}>
              {mockOrder.status}
            </span>
          </div>
          <p className="text-gray-600 mt-1">Bon de commande client — {params.id}</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
            Confirmer
          </button>
          <button className="px-4 py-2 border border-sales-DEFAULT text-sales-DEFAULT rounded-lg hover:bg-sales-light transition-colors text-sm font-medium flex items-center gap-2">
            <Truck className="w-4 h-4" />
            Créer BL
          </button>
          <button className="px-4 py-2 bg-sales-DEFAULT text-white rounded-lg hover:bg-sales-dark transition-colors text-sm font-medium flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Facturer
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
              <p className="font-semibold text-gray-900 mt-0.5">{mockOrder.client}</p>
              <p className="text-sm text-gray-500">{mockOrder.clientCode}</p>
              <Link href={`/sales/clients/${mockOrder.clientCode}`} className="text-xs text-sales-DEFAULT hover:underline mt-1 block">
                Voir fiche client →
              </Link>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-sales-light rounded-lg">
              <Calendar className="w-5 h-5 text-sales-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Dates</p>
              <p className="font-semibold text-gray-900 mt-0.5">Commande : {mockOrder.date}</p>
              <p className="text-sm text-gray-600">Livraison prévue : {mockOrder.deliveryDate}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-sales-light rounded-lg">
              <FileText className="w-5 h-5 text-sales-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Référence client</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockOrder.reference}</p>
              <p className="text-sm text-gray-500">Bon de commande client</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-sales-DEFAULT" />
          <h2 className="text-lg font-semibold text-gray-900">Lignes de commande</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Référence</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Produit</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Qté</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Unité</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">P.U. HT</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Total HT</th>
              </tr>
            </thead>
            <tbody>
              {mockOrder.lines.map((line, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-500 font-mono text-xs">{line.ref}</td>
                  <td className="py-3 px-4 text-gray-900 font-medium">{line.product}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{line.qty.toLocaleString('fr-MA')}</td>
                  <td className="py-3 px-4 text-gray-500">{line.unit}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{line.unitPrice.toFixed(2)} MAD</td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">{line.total.toLocaleString('fr-MA')} MAD</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex justify-end">
          <div className="w-72 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Total HT</span>
              <span>{ht.toLocaleString('fr-MA')} MAD</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>TVA (20%)</span>
              <span>{tva.toLocaleString('fr-MA')} MAD</span>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900 border-t border-gray-200 pt-2">
              <span>Total TTC</span>
              <span className="text-sales-DEFAULT">{ttc.toLocaleString('fr-MA')} MAD</span>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Suivi de la commande</h2>
        <div className="flex items-start gap-0">
          {[
            { label: 'Brouillon', done: true },
            { label: 'Confirmée', done: true },
            { label: 'Livraison', done: false },
            { label: 'Facturée', done: false },
          ].map((step, i, arr) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <CheckCircle className={`w-6 h-6 ${step.done ? 'text-sales-DEFAULT' : 'text-gray-300'}`} />
                <span className={`text-xs font-medium whitespace-nowrap ${step.done ? 'text-sales-DEFAULT' : 'text-gray-400'}`}>
                  {step.label}
                </span>
              </div>
              {i < arr.length - 1 && (
                <div className={`h-0.5 flex-1 mx-1 ${step.done ? 'bg-sales-DEFAULT' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
