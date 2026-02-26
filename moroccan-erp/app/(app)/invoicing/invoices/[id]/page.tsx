import Link from 'next/link'
import { ArrowLeft, FileText, User, Calendar, CreditCard, Printer, CheckCircle, Package } from 'lucide-react'
import { Card } from '@/components/dashboard'

const mockInvoice = {
  id: 'FAC-2026-0087',
  client: 'Groupe OCP S.A.',
  clientCode: 'CLI-0012',
  orderRef: 'CMD-2026-0031',
  date: '22/02/2026',
  dueDate: '24/03/2026',
  status: 'En attente',
  lines: [
    { product: 'Tuyaux PEHD DN110', ref: 'TUY-110', qty: 200, unit: 'ML', unitPrice: 38.50, tvaRate: 20, total: 7700 },
    { product: 'Raccord coudé 90° DN110', ref: 'RAC-090', qty: 45, unit: 'Pièce', unitPrice: 22.00, tvaRate: 20, total: 990 },
    { product: 'Vanne papillon DN100', ref: 'VAN-100', qty: 12, unit: 'Pièce', unitPrice: 185.00, tvaRate: 20, total: 2220 },
    { product: 'Joints torique EPDM', ref: 'JOI-EPD', qty: 100, unit: 'Pièce', unitPrice: 4.50, tvaRate: 20, total: 450 },
  ],
  payments: [
    { date: '25/02/2026', mode: 'Virement bancaire', ref: 'VIR-ATW-2026-4512', amount: 5000 },
  ],
}

const ht = mockInvoice.lines.reduce((s, l) => s + l.total, 0)
const tva20 = mockInvoice.lines.filter(l => l.tvaRate === 20).reduce((s, l) => s + l.total, 0) * 0.20
const tva14 = mockInvoice.lines.filter(l => l.tvaRate === 14).reduce((s, l) => s + l.total, 0) * 0.14
const ttc = ht + tva20 + tva14
const totalPaid = mockInvoice.payments.reduce((s, p) => s + p.amount, 0)
const remaining = ttc - totalPaid

const statusConfig: Record<string, { color: string; label: string }> = {
  'Brouillon': { color: 'bg-gray-100 text-gray-700', label: 'Brouillon' },
  'En attente': { color: 'bg-yellow-100 text-yellow-700', label: 'En attente' },
  'Partiellement payé': { color: 'bg-blue-100 text-blue-700', label: 'Partiellement payé' },
  'Payé': { color: 'bg-green-100 text-green-700', label: 'Payé' },
  'En retard': { color: 'bg-red-100 text-red-700', label: 'En retard' },
}

const conf = statusConfig[mockInvoice.status] ?? statusConfig['Brouillon']

export default function InvoiceDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/invoicing/invoices" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{mockInvoice.id}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${conf.color}`}>
              {conf.label}
            </span>
          </div>
          <p className="text-gray-600 mt-1">
            Facture de vente — Commande{' '}
            <Link href={`/sales/orders/${mockInvoice.orderRef}`} className="text-primary-600 hover:underline">
              {mockInvoice.orderRef}
            </Link>
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center gap-2">
            <Printer className="w-4 h-4" />
            Imprimer
          </button>
          <button className="px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors text-sm font-medium flex items-center gap-2">
            <CreditCard className="w-4 h-4" />
            Enregistrer paiement
          </button>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Valider
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary-50 rounded-lg">
              <User className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Client</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockInvoice.client}</p>
              <p className="text-sm text-gray-500">{mockInvoice.clientCode}</p>
              <Link href={`/accounting/third-parties/${mockInvoice.clientCode}`} className="text-xs text-primary-600 hover:underline mt-1 block">
                Voir compte tiers →
              </Link>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary-50 rounded-lg">
              <Calendar className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Dates</p>
              <p className="font-semibold text-gray-900 mt-0.5">Facture : {mockInvoice.date}</p>
              <p className="text-sm text-orange-600 font-medium">Échéance : {mockInvoice.dueDate}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary-50 rounded-lg">
              <CreditCard className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Reste à payer</p>
              <p className="font-bold text-2xl text-red-600 mt-0.5">{remaining.toLocaleString('fr-MA')} MAD</p>
              <p className="text-sm text-gray-500">sur {ttc.toLocaleString('fr-MA')} MAD TTC</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-gray-900">Lignes de facturation</h2>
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
                <th className="text-center py-3 px-4 text-gray-500 font-medium">TVA</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Total HT</th>
              </tr>
            </thead>
            <tbody>
              {mockInvoice.lines.map((line, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-500 font-mono text-xs">{line.ref}</td>
                  <td className="py-3 px-4 text-gray-900 font-medium">{line.product}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{line.qty}</td>
                  <td className="py-3 px-4 text-gray-500">{line.unit}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{line.unitPrice.toFixed(2)} MAD</td>
                  <td className="py-3 px-4 text-center text-gray-600">{line.tvaRate}%</td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">{line.total.toLocaleString('fr-MA')} MAD</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex justify-end">
          <div className="w-80 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Base HT</span>
              <span>{ht.toLocaleString('fr-MA')} MAD</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>TVA 20% (base : {ht.toLocaleString('fr-MA')} MAD)</span>
              <span>{tva20.toLocaleString('fr-MA')} MAD</span>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900 border-t border-gray-200 pt-2">
              <span>Total TTC</span>
              <span className="text-primary-600">{ttc.toLocaleString('fr-MA')} MAD</span>
            </div>
            <div className="flex justify-between text-sm text-green-600">
              <span>Paiements reçus</span>
              <span>-{totalPaid.toLocaleString('fr-MA')} MAD</span>
            </div>
            <div className="flex justify-between text-base font-bold text-red-600 border-t border-gray-200 pt-2">
              <span>Reste à payer</span>
              <span>{remaining.toLocaleString('fr-MA')} MAD</span>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <CreditCard className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-gray-900">Historique des paiements</h2>
        </div>
        {mockInvoice.payments.length === 0 ? (
          <p className="text-gray-500 text-sm">Aucun paiement enregistré.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Date</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Mode</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Référence</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Montant</th>
              </tr>
            </thead>
            <tbody>
              {mockInvoice.payments.map((p, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-600">{p.date}</td>
                  <td className="py-3 px-4 text-gray-900">{p.mode}</td>
                  <td className="py-3 px-4 text-gray-500 font-mono text-xs">{p.ref}</td>
                  <td className="py-3 px-4 text-right font-semibold text-green-600">{p.amount.toLocaleString('fr-MA')} MAD</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  )
}
