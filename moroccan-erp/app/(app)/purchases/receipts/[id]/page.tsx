import Link from 'next/link'
import { ArrowLeft, PackageCheck, Building2, Calendar, Package, CheckCircle, AlertCircle } from 'lucide-react'
import { Card } from '@/components/dashboard'

const mockReceipt = {
  id: 'REC-2026-0023',
  poRef: 'ACH-2026-0019',
  supplier: 'Maghreb Fournitures Industrielles',
  supplierCode: 'FRN-0034',
  date: '27/02/2026',
  warehouse: 'Entrepôt Principal — Sidi Maârouf',
  receivedBy: 'Hassan Berrada',
  status: 'Réceptionné',
  lines: [
    { product: 'Huile hydraulique HV46', ref: 'HUI-HV46', qtyOrdered: 50, qtyReceived: 50, unit: 'Bidon 20L', conforming: true },
    { product: 'Filtre à huile OF-112', ref: 'FIL-OF112', qtyOrdered: 24, qtyReceived: 24, unit: 'Pièce', conforming: true },
    { product: 'Joint spi 40x60x10', ref: 'JSP-4060', qtyOrdered: 100, qtyReceived: 95, unit: 'Pièce', conforming: false },
    { product: 'Roulement SKF 6204', ref: 'ROU-6204', qtyOrdered: 60, qtyReceived: 60, unit: 'Pièce', conforming: true },
    { product: 'Graisse NLGI 2 lithium', ref: 'GRA-NLG2', qtyOrdered: 20, qtyReceived: 20, unit: 'Boîte 1kg', conforming: true },
  ],
}

const nonConforming = mockReceipt.lines.filter(l => !l.conforming)

export default function PurchaseReceiptDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/purchases/receipts" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{mockReceipt.id}</h1>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
              {mockReceipt.status}
            </span>
          </div>
          <p className="text-gray-600 mt-1">
            Bon de réception — Commande{' '}
            <Link href={`/purchases/orders/${mockReceipt.poRef}`} className="text-purchases-DEFAULT hover:underline">
              {mockReceipt.poRef}
            </Link>
          </p>
        </div>
        <button className="px-4 py-2 bg-purchases-DEFAULT text-white rounded-lg hover:bg-purchases-dark transition-colors text-sm font-medium flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          Valider réception
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purchases-light rounded-lg">
              <Building2 className="w-5 h-5 text-purchases-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Fournisseur</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockReceipt.supplier}</p>
              <p className="text-sm text-gray-500">{mockReceipt.supplierCode}</p>
              <p className="text-sm text-gray-500 mt-1">Réceptionné par : {mockReceipt.receivedBy}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purchases-light rounded-lg">
              <Calendar className="w-5 h-5 text-purchases-DEFAULT" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Date de réception</p>
              <p className="font-semibold text-gray-900 mt-0.5">{mockReceipt.date}</p>
              <p className="text-sm text-gray-600 mt-1">{mockReceipt.warehouse}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-lg ${nonConforming.length > 0 ? 'bg-orange-50' : 'bg-green-50'}`}>
              {nonConforming.length > 0
                ? <AlertCircle className="w-5 h-5 text-orange-500" />
                : <CheckCircle className="w-5 h-5 text-green-500" />}
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Contrôle qualité</p>
              {nonConforming.length > 0 ? (
                <p className="font-semibold text-orange-600 mt-0.5">{nonConforming.length} ligne(s) non conforme(s)</p>
              ) : (
                <p className="font-semibold text-green-600 mt-0.5">Toutes lignes conformes</p>
              )}
              <p className="text-sm text-gray-500 mt-1">{mockReceipt.lines.length} lignes au total</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-purchases-DEFAULT" />
          <h2 className="text-lg font-semibold text-gray-900">Articles reçus vs commandés</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Référence</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Produit</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Qté commandée</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Qté reçue</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Écart</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Unité</th>
                <th className="text-center py-3 px-4 text-gray-500 font-medium">Conformité</th>
              </tr>
            </thead>
            <tbody>
              {mockReceipt.lines.map((line, i) => {
                const diff = line.qtyReceived - line.qtyOrdered
                return (
                  <tr key={i} className={`border-b border-gray-100 hover:bg-gray-50 ${!line.conforming ? 'bg-orange-50/30' : ''}`}>
                    <td className="py-3 px-4 text-gray-500 font-mono text-xs">{line.ref}</td>
                    <td className="py-3 px-4 text-gray-900 font-medium">{line.product}</td>
                    <td className="py-3 px-4 text-right text-gray-600">{line.qtyOrdered}</td>
                    <td className="py-3 px-4 text-right font-semibold text-gray-900">{line.qtyReceived}</td>
                    <td className={`py-3 px-4 text-right font-semibold ${diff < 0 ? 'text-red-600' : diff > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                      {diff === 0 ? '—' : diff > 0 ? `+${diff}` : diff}
                    </td>
                    <td className="py-3 px-4 text-gray-500">{line.unit}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${line.conforming ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {line.conforming ? 'Conforme' : 'Non conforme'}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {nonConforming.length > 0 && (
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-5 h-5 text-orange-500" />
            <h2 className="text-lg font-semibold text-gray-900">Réserves et non-conformités</h2>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-sm text-orange-800">
            <p className="font-medium mb-2">Articles avec écart de quantité :</p>
            {nonConforming.map((line, i) => (
              <p key={i}>• {line.product} ({line.ref}) : {line.qtyReceived}/{line.qtyOrdered} {line.unit} reçus — reliquat de {line.qtyOrdered - line.qtyReceived} à livrer</p>
            ))}
            <p className="mt-2 text-orange-700">Un bon de reliquat sera émis automatiquement après validation.</p>
          </div>
        </Card>
      )}
    </div>
  )
}
