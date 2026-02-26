'use client'

import { useState } from 'react'
import { Button, Select, DatePicker, Input } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Download, Printer, FileText, AlertCircle, Check, Calculator } from 'lucide-react'

export default function VATReportPage() {
  const [period, setPeriod] = useState({
    month: '2',
    year: '2024',
    declarationType: 'monthly',
  })
  
  // Mock VAT data
  const vatData = {
    // TVA Collectée (Facturée)
    collected: {
      rate7: { base: 150000, vat: 10500 },
      rate10: { base: 200000, vat: 20000 },
      rate14: { base: 300000, vat: 42000 },
      rate20: { base: 1800000, vat: 360000 },
      total: { base: 2450000, vat: 432500 },
    },
    // TVA Déductible
    deductible: {
      onGoods: { base: 800000, vat: 160000 },
      onServices: { base: 400000, vat: 80000 },
      onAssets: { base: 200000, vat: 40000 },
      total: { base: 1400000, vat: 280000 },
    },
    // Calculs
    previousCredit: 15000,
    vatDue: 432500 - 280000, // 152500
    netToPay: 152500 - 15000, // 137500
  }
  
  const formatAmount = (amount: number) => amount.toLocaleString('fr-MA')
  
  const getMonthName = (month: string) => {
    const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 
                    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
    return months[parseInt(month) - 1]
  }
  
  const deadline = new Date(parseInt(period.year), parseInt(period.month), 20)
  
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Déclaration TVA</h1>
          <p className="text-gray-600 mt-1">{getMonthName(period.month)} {period.year}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Printer className="w-4 h-4 mr-2" />Imprimer</Button>
          <Button variant="outline"><Download className="w-4 h-4 mr-2" />Exporter XML</Button>
        </div>
      </div>
      
      {/* Period Selection */}
      <Card className="!p-4">
        <div className="flex gap-4">
          <Select
            label="Mois"
            value={period.month}
            onChange={(e) => setPeriod({...period, month: e.target.value})}
            options={[
              { value: '1', label: 'Janvier' },
              { value: '2', label: 'Février' },
              { value: '3', label: 'Mars' },
              { value: '4', label: 'Avril' },
              { value: '5', label: 'Mai' },
              { value: '6', label: 'Juin' },
              { value: '7', label: 'Juillet' },
              { value: '8', label: 'Août' },
              { value: '9', label: 'Septembre' },
              { value: '10', label: 'Octobre' },
              { value: '11', label: 'Novembre' },
              { value: '12', label: 'Décembre' },
            ]}
          />
          <Select
            label="Année"
            value={period.year}
            onChange={(e) => setPeriod({...period, year: e.target.value})}
            options={[
              { value: '2024', label: '2024' },
              { value: '2025', label: '2025' },
              { value: '2026', label: '2026' },
            ]}
          />
          <Select
            label="Type"
            value={period.declarationType}
            onChange={(e) => setPeriod({...period, declarationType: e.target.value})}
            options={[
              { value: 'monthly', label: 'Mensuelle' },
              { value: 'quarterly', label: 'Trimestrielle' },
            ]}
          />
        </div>
      </Card>
      
      {/* Deadline Alert */}
      <Card className="border-orange-200 bg-orange-50">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
          <div>
            <h3 className="font-medium text-orange-900">Date limite de déclaration</h3>
            <p className="text-sm text-orange-700 mt-1">
              La déclaration TVA pour {getMonthName(period.month)} {period.year} doit être déposée avant le <strong>20 {getMonthName((parseInt(period.month) % 12 + 1).toString())} {period.year}</strong>.
            </p>
          </div>
        </div>
      </Card>
      
      {/* TVA Collectée */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-600" />
          TVA Collectée (TVA Facturée)
        </h2>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
              <th className="px-4 py-2 text-left">Taux</th>
              <th className="px-4 py-2 text-right">Base HT</th>
              <th className="px-4 py-2 text-right">TVA</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr className="border-b">
              <td className="px-4 py-3">7% - Taux super réduit</td>
              <td className="px-4 py-3 text-right">{formatAmount(vatData.collected.rate7.base)}</td>
              <td className="px-4 py-3 text-right font-medium">{formatAmount(vatData.collected.rate7.vat)}</td>
            </tr>
            <tr className="border-b">
              <td className="px-4 py-3">10% - Taux réduit</td>
              <td className="px-4 py-3 text-right">{formatAmount(vatData.collected.rate10.base)}</td>
              <td className="px-4 py-3 text-right font-medium">{formatAmount(vatData.collected.rate10.vat)}</td>
            </tr>
            <tr className="border-b">
              <td className="px-4 py-3">14% - Taux réduit</td>
              <td className="px-4 py-3 text-right">{formatAmount(vatData.collected.rate14.base)}</td>
              <td className="px-4 py-3 text-right font-medium">{formatAmount(vatData.collected.rate14.vat)}</td>
            </tr>
            <tr className="border-b">
              <td className="px-4 py-3">20% - Taux normal</td>
              <td className="px-4 py-3 text-right">{formatAmount(vatData.collected.rate20.base)}</td>
              <td className="px-4 py-3 text-right font-medium">{formatAmount(vatData.collected.rate20.vat)}</td>
            </tr>
            <tr className="bg-blue-50 font-semibold">
              <td className="px-4 py-3">Total TVA Collectée</td>
              <td className="px-4 py-3 text-right">{formatAmount(vatData.collected.total.base)}</td>
              <td className="px-4 py-3 text-right text-blue-700">{formatAmount(vatData.collected.total.vat)}</td>
            </tr>
          </tbody>
        </table>
      </Card>
      
      {/* TVA Déductible */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Calculator className="w-5 h-5 text-red-600" />
          TVA Déductible
        </h2>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
              <th className="px-4 py-2 text-left">Nature</th>
              <th className="px-4 py-2 text-right">Base HT</th>
              <th className="px-4 py-2 text-right">TVA</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr className="border-b">
              <td className="px-4 py-3">Sur biens (achats de marchandises, matières)</td>
              <td className="px-4 py-3 text-right">{formatAmount(vatData.deductible.onGoods.base)}</td>
              <td className="px-4 py-3 text-right font-medium text-red-600">-{formatAmount(vatData.deductible.onGoods.vat)}</td>
            </tr>
            <tr className="border-b">
              <td className="px-4 py-3">Sur services</td>
              <td className="px-4 py-3 text-right">{formatAmount(vatData.deductible.onServices.base)}</td>
              <td className="px-4 py-3 text-right font-medium text-red-600">-{formatAmount(vatData.deductible.onServices.vat)}</td>
            </tr>
            <tr className="border-b">
              <td className="px-4 py-3">Sur immobilisations</td>
              <td className="px-4 py-3 text-right">{formatAmount(vatData.deductible.onAssets.base)}</td>
              <td className="px-4 py-3 text-right font-medium text-red-600">-{formatAmount(vatData.deductible.onAssets.vat)}</td>
            </tr>
            <tr className="bg-red-50 font-semibold">
              <td className="px-4 py-3">Total TVA Déductible</td>
              <td className="px-4 py-3 text-right">{formatAmount(vatData.deductible.total.base)}</td>
              <td className="px-4 py-3 text-right text-red-700">-{formatAmount(vatData.deductible.total.vat)}</td>
            </tr>
          </tbody>
        </table>
      </Card>
      
      {/* Calculation */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Calcul de la TVA due</h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between py-2 border-b">
            <span className="text-gray-600">TVA Collectée</span>
            <span className="font-medium">{formatAmount(vatData.collected.total.vat)}</span>
          </div>
          <div className="flex justify-between py-2 border-b">
            <span className="text-gray-600">TVA Déductible</span>
            <span className="font-medium text-red-600">-{formatAmount(vatData.deductible.total.vat)}</span>
          </div>
          <div className="flex justify-between py-2 border-b font-semibold">
            <span>TVA Due</span>
            <span className="text-blue-700">{formatAmount(vatData.vatDue)}</span>
          </div>
          <div className="flex justify-between py-2 border-b">
            <span className="text-gray-600">Crédit de TVA (mois précédent)</span>
            <span className="font-medium text-green-600">-{formatAmount(vatData.previousCredit)}</span>
          </div>
          <div className="flex justify-between py-4 bg-primary-50 rounded-lg px-4 font-bold text-lg">
            <span>NET À PAYER</span>
            <span className="text-primary-700">{formatAmount(vatData.netToPay)} MAD</span>
          </div>
        </div>
      </Card>
      
      {/* Actions */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Déclaration prête à être déposée</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              Enregistrer brouillon
            </Button>
            <Button>
              Valider la déclaration
            </Button>
          </div>
        </div>
      </Card>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-blue-50">
          <p className="text-sm text-gray-600">TVA Collectée</p>
          <p className="text-2xl font-bold text-blue-700">{formatAmount(vatData.collected.total.vat)} MAD</p>
        </Card>
        <Card className="bg-red-50">
          <p className="text-sm text-gray-600">TVA Déductible</p>
          <p className="text-2xl font-bold text-red-700">{formatAmount(vatData.deductible.total.vat)} MAD</p>
        </Card>
        <Card className="bg-green-50">
          <p className="text-sm text-gray-600">Net à payer</p>
          <p className="text-2xl font-bold text-green-700">{formatAmount(vatData.netToPay)} MAD</p>
        </Card>
      </div>
    </div>
  )
}
