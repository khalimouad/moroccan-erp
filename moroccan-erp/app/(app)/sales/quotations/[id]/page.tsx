import Link from 'next/link'
import { ArrowLeft, FileText, User, Calendar, Send, RefreshCw, XCircle, Package } from 'lucide-react'
import { Card } from '@/components/dashboard'

const mockQuotation = {
  id: 'DEV-2026-0031',
  client: 'Groupe OCP S.A.',
  clientCode: 'CLI-0012',
  date: '20/02/2026',
  validUntil: '20/03/2026',
  status: 'Envoyé',
  commercial: 'Rachid Benali',
  conditions: 'Paiement 30 jours fin de mois',
  lines: [
    { product: 'Tuyaux PEHD DN110', ref: 'TUY-110', qty: 200, unit: 'ML', unitPrice: 38.50, total: 7700 },
    { product: 'Raccord coudé 90° DN110', ref: 'RAC-090', qty: 45, unit: 'Pièce', unitPrice: 22.00, total: 990 },
    { product: 'Vanne papillon DN100', ref: 'VAN-100', qty: 12, unit: 'Pièce', unitPrice: 185.00, total: 2220 },
    { product: 'Joints torique EPDM', ref: 'JOI-EPD', qty: 100, unit: 'Pièce', unitPrice: 4.50, total: 450 },
  ],
}

const ht = mockQuotation.lines.reduce((s, l) => s + l.total, 0)
const tva = ht * 0.20
const ttc = ht + tva

const statusColors: Record<string, string> = {
  'Brouillon': 'bg-gray-100 text-gray-700',
  'Envoyé': 'bg-blue-100 text-blue-700',
  'Accepté': 'bg-sales-light text-sales-DEFAULT',
  'Refusé': 'bg-red-100 text-red-700',
  'Expiré': 'bg-orange-100 text-orange-700',
}

export default function QuotationDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/sales/quotations" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{mockQuotation.id}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[mockQuotation.status]}`}>
              {mockQuotation.status}
            </span>
          </div>
          <p className="text-gray-600 mt-1">Devis commercial — {params.id}</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium flex items-center gap-2">
            <XCircle className="w-4 h-4" />
            Annuler
          </button>
          <button className="px-4 py-2 border border-sales-DEFAULT text-sales-DEFAULT rounded-lg hover:bg-sales-light transition-colors text-sm font-medium flex items-center gap-2">
            <Send className="w-4 h-4" />
            Envoyer
          </button>
          <button className="px-4 py-2 bg-sales-DEFAULT text-white rounded-lg hover:bg-sales-dark transition-colors text-sm font-medium flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Convertir en commande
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
              <p className="font-semibold text-gray-900 mt-0.5">{mockQuotation.client}</p>
              <p className="text-sm text-gray-500">{mockQuotation.clientCode}</p>
              <p className="text-sm text-gray-500 mt-1">Commercial : {mockQuotation.commercial}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-sales-light rounded-lg">
              <Calendar className="w-5 h-5 text-sales-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Validité</p>
              <p className="font-semibold text-gray-900 mt-0.5">Émis le : {mockQuotation.date}</p>
              <p className="text-sm text-orange-600 font-medium">Valide jusqu'au : {mockQuotation.validUntil}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-sales-light rounded-lg">
              <FileText className="w-5 h-5 text-sales-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Conditions</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockQuotation.conditions}</p>
              <p className="text-sm text-gray-500 mt-1">Livraison : Franco de port</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-sales-DEFAULT" />
          <h2 className="text-lg font-semibold text-gray-900">Articles devis</h2>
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
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Montant HT</th>
              </tr>
            </thead>
            <tbody>
              {mockQuotation.lines.map((line, i) => (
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
              <span className="text-sales-DEFAULT">{ttc.toLocaleString('fr-MA')} MAD</span>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Remarques et conditions</h2>
        <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 leading-relaxed space-y-1">
          <p>• Les prix sont donnés HT, TVA en sus au taux légal en vigueur au Maroc (20%).</p>
          <p>• Délai de livraison estimé : 5 à 7 jours ouvrés après confirmation de commande.</p>
          <p>• Ce devis est valable 30 jours à compter de sa date d'émission.</p>
          <p>• Paiement par virement bancaire ou chèque certifié.</p>
        </div>
      </Card>
    </div>
  )
}
