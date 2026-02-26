import Link from 'next/link'
import { ArrowLeft, ShoppingBag, Building2, Calendar, CheckCircle, PackageCheck, Package } from 'lucide-react'
import { Card } from '@/components/dashboard'

const mockOrder = {
  id: 'ACH-2026-0019',
  supplier: 'Maghreb Fournitures Industrielles',
  supplierCode: 'FRN-0034',
  date: '17/02/2026',
  expectedDate: '27/02/2026',
  status: 'Confirmé',
  buyer: 'Youssef Amrani',
  paymentTerms: '60 jours fin de mois',
  lines: [
    { product: 'Huile hydraulique HV46', ref: 'HUI-HV46', qty: 50, unit: 'Bidon 20L', unitPrice: 320.00, total: 16000 },
    { product: 'Filtre à huile OF-112', ref: 'FIL-OF112', qty: 24, unit: 'Pièce', unitPrice: 45.00, total: 1080 },
    { product: 'Joint spi 40x60x10', ref: 'JSP-4060', qty: 100, unit: 'Pièce', unitPrice: 12.50, total: 1250 },
    { product: 'Roulement SKF 6204', ref: 'ROU-6204', qty: 60, unit: 'Pièce', unitPrice: 28.00, total: 1680 },
    { product: 'Graisse NLGI 2 lithium', ref: 'GRA-NLG2', qty: 20, unit: 'Boîte 1kg', unitPrice: 55.00, total: 1100 },
  ],
}

const ht = mockOrder.lines.reduce((s, l) => s + l.total, 0)
const tva = ht * 0.20
const ttc = ht + tva

const statusColors: Record<string, string> = {
  'Brouillon': 'bg-gray-100 text-gray-700',
  'Confirmé': 'bg-purchases-light text-purchases-DEFAULT',
  'Réceptionné': 'bg-green-100 text-green-700',
  'Partiellement réceptionné': 'bg-yellow-100 text-yellow-700',
  'Annulé': 'bg-red-100 text-red-700',
}

export default function PurchaseOrderDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/purchases/orders" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{mockOrder.id}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[mockOrder.status]}`}>
              {mockOrder.status}
            </span>
          </div>
          <p className="text-gray-600 mt-1">Bon de commande fournisseur — {params.id}</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Confirmer
          </button>
          <button className="px-4 py-2 bg-purchases-DEFAULT text-white rounded-lg hover:bg-purchases-dark transition-colors text-sm font-medium flex items-center gap-2">
            <PackageCheck className="w-4 h-4" />
            Réceptionner
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purchases-light rounded-lg">
              <Building2 className="w-5 h-5 text-purchases-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Fournisseur</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockOrder.supplier}</p>
              <p className="text-sm text-gray-500">{mockOrder.supplierCode}</p>
              <Link href={`/purchases/suppliers/${mockOrder.supplierCode}`} className="text-xs text-purchases-DEFAULT hover:underline mt-1 block">
                Voir fiche fournisseur →
              </Link>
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
              <p className="font-semibold text-gray-900 mt-0.5">Commande : {mockOrder.date}</p>
              <p className="text-sm text-gray-600">Réception prévue : {mockOrder.expectedDate}</p>
              <p className="text-sm text-gray-500 mt-1">Acheteur : {mockOrder.buyer}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purchases-light rounded-lg">
              <ShoppingBag className="w-5 h-5 text-purchases-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Conditions de paiement</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockOrder.paymentTerms}</p>
              <p className="text-sm text-gray-500 mt-1">Devise : MAD</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-purchases-DEFAULT" />
          <h2 className="text-lg font-semibold text-gray-900">Lignes de commande</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Référence</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Désignation</th>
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
                  <td className="py-3 px-4 text-right text-gray-900">{line.qty}</td>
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
              <span className="text-purchases-DEFAULT">{ttc.toLocaleString('fr-MA')} MAD</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
