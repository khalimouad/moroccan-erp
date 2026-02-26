import Link from 'next/link'
import { ArrowLeft, FileText, User, Calendar, Package, RotateCcw } from 'lucide-react'
import { Card } from '@/components/dashboard'

const mockCreditNote = {
  id: 'AV-2026-0008',
  invoiceRef: 'FAC-2026-0074',
  client: 'Moroccan Beverages SARL',
  clientCode: 'CLI-0054',
  date: '22/02/2026',
  status: 'Validé',
  motif: 'Retour marchandise défectueuse (RET-2026-0011)',
  lines: [
    { product: 'Bouteilles verre 75cl', ref: 'BOU-075', qty: 48, unit: 'Pièce', unitPrice: 18.50, tva: 20, total: 888 },
    { product: 'Cartons emballage 6x75cl', ref: 'CAR-675', qty: 8, unit: 'Pièce', unitPrice: 32.00, tva: 20, total: 256 },
  ],
}

const ht = mockCreditNote.lines.reduce((s, l) => s + l.total, 0)
const tva = ht * 0.20
const ttc = ht + tva

const statusColors: Record<string, string> = {
  'Brouillon': 'bg-gray-100 text-gray-700',
  'Validé': 'bg-green-100 text-green-700',
  'Annulé': 'bg-red-100 text-red-700',
}

export default function CreditNoteDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/invoicing/credit-notes" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{mockCreditNote.id}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[mockCreditNote.status]}`}>
              {mockCreditNote.status}
            </span>
          </div>
          <p className="text-gray-600 mt-1">
            Avoir commercial — Facture{' '}
            <Link href={`/invoicing/invoices/${mockCreditNote.invoiceRef}`} className="text-primary-600 hover:underline">
              {mockCreditNote.invoiceRef}
            </Link>
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
            Imprimer
          </button>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium flex items-center gap-2">
            <RotateCcw className="w-4 h-4" />
            Imputer sur facture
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
              <p className="font-semibold text-gray-900 mt-0.5">{mockCreditNote.client}</p>
              <p className="text-sm text-gray-500">{mockCreditNote.clientCode}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary-50 rounded-lg">
              <Calendar className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Date</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockCreditNote.date}</p>
              <p className="text-sm text-gray-500 mt-1">
                Facture origine :{' '}
                <Link href={`/invoicing/invoices/${mockCreditNote.invoiceRef}`} className="text-primary-600 hover:underline">
                  {mockCreditNote.invoiceRef}
                </Link>
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-orange-50 rounded-lg">
              <FileText className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Motif</p>
              <p className="font-semibold text-gray-900 mt-0.5 text-sm leading-snug">{mockCreditNote.motif}</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-gray-900">Lignes de l'avoir</h2>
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
              {mockCreditNote.lines.map((line, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-500 font-mono text-xs">{line.ref}</td>
                  <td className="py-3 px-4 text-gray-900 font-medium">{line.product}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{line.qty}</td>
                  <td className="py-3 px-4 text-gray-500">{line.unit}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{line.unitPrice.toFixed(2)} MAD</td>
                  <td className="py-3 px-4 text-center text-gray-600">{line.tva}%</td>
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
              <span>Total TTC à créditer</span>
              <span className="text-green-600">{ttc.toLocaleString('fr-MA')} MAD</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
