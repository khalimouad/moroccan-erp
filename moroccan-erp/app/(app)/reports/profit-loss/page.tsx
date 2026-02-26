'use client'

import { useState } from 'react'
import { Button, Select, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Download, Printer, TrendingUp, TrendingDown, PieChart } from 'lucide-react'

export default function ProfitLossPage() {
  const [period, setPeriod] = useState({
    year: '2024',
    from: '2024-01-01',
    to: '2024-12-31',
    comparison: 'previous_year',
  })
  
  // Mock CPC data
  const cpc = {
    // Produits d'exploitation
    operatingRevenue: {
      sales: { current: 5200000, previous: 4800000 },
      inventoryChange: { current: 80000, previous: 50000 },
      otherProducts: { current: 45000, previous: 40000 },
      total: { current: 5325000, previous: 4890000 },
    },
    // Charges d'exploitation
    operatingExpenses: {
      purchases: { current: 2600000, previous: 2450000 },
      inventoryChange: { current: 50000, previous: 40000 },
      externalExpenses: { current: 380000, previous: 350000 },
      taxes: { current: 180000, previous: 170000 },
      personnel: { current: 1200000, previous: 1100000 },
      amortization: { current: 280000, previous: 260000 },
      other: { current: 120000, previous: 100000 },
      total: { current: 4810000, previous: 4470000 },
    },
    // Résultat d'exploitation
    operatingResult: { current: 515000, previous: 420000 },
    
    // Produits financiers
    financialRevenue: {
      interest: { current: 25000, previous: 20000 },
      total: { current: 25000, previous: 20000 },
    },
    // Charges financières
    financialExpenses: {
      interest: { current: 45000, previous: 40000 },
      total: { current: 45000, previous: 40000 },
    },
    // Résultat financier
    financialResult: { current: -20000, previous: -20000 },
    
    // Résultat courant
    currentResult: { current: 495000, previous: 400000 },
    
    // Produits non courants
    nonCurrentRevenue: {
      assetDisposal: { current: 35000, previous: 25000 },
      total: { current: 35000, previous: 25000 },
    },
    // Charges non courantes
    nonCurrentExpenses: {
      assetDisposal: { current: 28000, previous: 20000 },
      other: { current: 12000, previous: 15000 },
      total: { current: 40000, previous: 35000 },
    },
    // Résultat non courant
    nonCurrentResult: { current: -5000, previous: -10000 },
    
    // Résultat net
    netResult: { current: 490000, previous: 390000 },
    
    // Impôt sur les résultats
    tax: { current: 122500, previous: 97500 }, // 25% corporate tax
    
    // Résultat net après impôt
    netAfterTax: { current: 367500, previous: 292500 },
  }
  
  const formatAmount = (amount: number) => {
    if (amount < 0) return `(${Math.abs(amount).toLocaleString('fr-MA')})`
    return amount.toLocaleString('fr-MA')
  }
  
  const getVariation = (current: number, previous: number) => {
    const change = current - previous
    const percent = previous !== 0 ? ((change / Math.abs(previous)) * 100).toFixed(1) : '0'
    return { change, percent, isPositive: change >= 0 }
  }
  
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compte de Produits et Charges (CPC)</h1>
          <p className="text-gray-600 mt-1">Exercice {period.year}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Printer className="w-4 h-4 mr-2" />Imprimer</Button>
          <Button variant="outline"><Download className="w-4 h-4 mr-2" />Exporter PDF</Button>
        </div>
      </div>
      
      {/* Filters */}
      <Card className="!p-4">
        <div className="flex gap-4">
          <Select
            label="Exercice"
            value={period.year}
            onChange={(e) => setPeriod({...period, year: e.target.value})}
            options={[
              { value: '2024', label: '2024' },
              { value: '2023', label: '2023' },
              { value: '2022', label: '2022' },
            ]}
          />
          <DatePicker label="Du" value={period.from} onChange={(e) => setPeriod({...period, from: e.target.value})} />
          <DatePicker label="Au" value={period.to} onChange={(e) => setPeriod({...period, to: e.target.value})} />
        </div>
      </Card>
      
      {/* CPC Table */}
      <Card className="!p-0 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">LIBELLÉ</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900 w-40">EXERCICE {period.year}</th>
              {period.comparison === 'previous_year' && (
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900 w-40">EXERCICE {parseInt(period.year) - 1}</th>
              )}
            </tr>
          </thead>
          <tbody className="text-sm">
            {/* I. Produits d'exploitation */}
            <tr className="bg-blue-50">
              <td className="px-6 py-3 font-bold text-blue-900" colSpan={period.comparison === 'previous_year' ? 3 : 2}>
                I. PRODUITS D'EXPLOITATION
              </td>
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Ventes de marchandises</td>
              <td className="px-6 py-2 text-right">{formatAmount(cpc.operatingRevenue.sales.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(cpc.operatingRevenue.sales.previous)}</td>
              )}
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Variation de stocks</td>
              <td className="px-6 py-2 text-right">{formatAmount(cpc.operatingRevenue.inventoryChange.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(cpc.operatingRevenue.inventoryChange.previous)}</td>
              )}
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Autres produits d'exploitation</td>
              <td className="px-6 py-2 text-right">{formatAmount(cpc.operatingRevenue.otherProducts.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(cpc.operatingRevenue.otherProducts.previous)}</td>
              )}
            </tr>
            <tr className="border-b bg-gray-50 font-semibold">
              <td className="px-6 py-2">Total I. Produits d'exploitation</td>
              <td className="px-6 py-2 text-right">{formatAmount(cpc.operatingRevenue.total.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right">{formatAmount(cpc.operatingRevenue.total.previous)}</td>
              )}
            </tr>
            
            {/* II. Charges d'exploitation */}
            <tr className="bg-red-50">
              <td className="px-6 py-3 font-bold text-red-900" colSpan={period.comparison === 'previous_year' ? 3 : 2}>
                II. CHARGES D'EXPLOITATION
              </td>
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Achats de marchandises</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(-cpc.operatingExpenses.purchases.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(-cpc.operatingExpenses.purchases.previous)}</td>
              )}
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Variation de stocks</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(-cpc.operatingExpenses.inventoryChange.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(-cpc.operatingExpenses.inventoryChange.previous)}</td>
              )}
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Autres charges externes</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(-cpc.operatingExpenses.externalExpenses.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(-cpc.operatingExpenses.externalExpenses.previous)}</td>
              )}
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Impôts et taxes</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(-cpc.operatingExpenses.taxes.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(-cpc.operatingExpenses.taxes.previous)}</td>
              )}
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Charges de personnel</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(-cpc.operatingExpenses.personnel.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(-cpc.operatingExpenses.personnel.previous)}</td>
              )}
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Dotations aux amortissements</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(-cpc.operatingExpenses.amortization.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(-cpc.operatingExpenses.amortization.previous)}</td>
              )}
            </tr>
            <tr className="border-b bg-gray-50 font-semibold">
              <td className="px-6 py-2">Total II. Charges d'exploitation</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(-cpc.operatingExpenses.total.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-red-600">{formatAmount(-cpc.operatingExpenses.total.previous)}</td>
              )}
            </tr>
            
            {/* III. Résultat d'exploitation */}
            <tr className="border-b-2 border-gray-900 font-bold text-lg bg-green-50">
              <td className="px-6 py-3">III. RÉSULTAT D'EXPLOITATION (I - II)</td>
              <td className="px-6 py-3 text-right text-green-700">{formatAmount(cpc.operatingResult.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-3 text-right text-green-600">{formatAmount(cpc.operatingResult.previous)}</td>
              )}
            </tr>
            
            {/* IV & V. Produits et Charges financiers */}
            <tr className="bg-blue-50">
              <td className="px-6 py-3 font-bold text-blue-900" colSpan={period.comparison === 'previous_year' ? 3 : 2}>
                IV. PRODUITS FINANCIERS
              </td>
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Intérêts et produits assimilés</td>
              <td className="px-6 py-2 text-right">{formatAmount(cpc.financialRevenue.interest.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(cpc.financialRevenue.interest.previous)}</td>
              )}
            </tr>
            
            <tr className="bg-red-50">
              <td className="px-6 py-3 font-bold text-red-900" colSpan={period.comparison === 'previous_year' ? 3 : 2}>
                V. CHARGES FINANCIÈRES
              </td>
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Intérêts et charges assimilées</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(-cpc.financialExpenses.interest.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(-cpc.financialExpenses.interest.previous)}</td>
              )}
            </tr>
            
            {/* VI. Résultat financier */}
            <tr className="border-b bg-gray-50 font-semibold">
              <td className="px-6 py-2">VI. RÉSULTAT FINANCIER (IV - V)</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(cpc.financialResult.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-red-600">{formatAmount(cpc.financialResult.previous)}</td>
              )}
            </tr>
            
            {/* VII. Résultat courant */}
            <tr className="border-b-2 border-gray-900 font-bold text-lg bg-green-50">
              <td className="px-6 py-3">VII. RÉSULTAT COURANT (III + VI)</td>
              <td className="px-6 py-3 text-right text-green-700">{formatAmount(cpc.currentResult.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-3 text-right text-green-600">{formatAmount(cpc.currentResult.previous)}</td>
              )}
            </tr>
            
            {/* VIII & IX. Produits et Charges non courants */}
            <tr className="bg-blue-50">
              <td className="px-6 py-3 font-bold text-blue-900" colSpan={period.comparison === 'previous_year' ? 3 : 2}>
                VIII. PRODUITS NON COURANTS
              </td>
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">Produits des cessions d'immobilisations</td>
              <td className="px-6 py-2 text-right">{formatAmount(cpc.nonCurrentRevenue.assetDisposal.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(cpc.nonCurrentRevenue.assetDisposal.previous)}</td>
              )}
            </tr>
            
            <tr className="bg-red-50">
              <td className="px-6 py-3 font-bold text-red-900" colSpan={period.comparison === 'previous_year' ? 3 : 2}>
                IX. CHARGES NON COURANTES
              </td>
            </tr>
            <tr className="border-b">
              <td className="px-6 py-2 pl-10">VNA des immobilisations cédées</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(-cpc.nonCurrentExpenses.assetDisposal.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-gray-500">{formatAmount(-cpc.nonCurrentExpenses.assetDisposal.previous)}</td>
              )}
            </tr>
            
            {/* X. Résultat non courant */}
            <tr className="border-b bg-gray-50 font-semibold">
              <td className="px-6 py-2">X. RÉSULTAT NON COURANT (VIII - IX)</td>
              <td className="px-6 py-2 text-right text-red-700">{formatAmount(cpc.nonCurrentResult.current)}</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-2 text-right text-red-600">{formatAmount(cpc.nonCurrentResult.previous)}</td>
              )}
            </tr>
            
            {/* XI. Résultat net */}
            <tr className="bg-primary-50 font-bold text-lg">
              <td className="px-6 py-4">XI. RÉSULTAT NET DE L'EXERCICE (VII + X)</td>
              <td className="px-6 py-4 text-right text-primary-700">{formatAmount(cpc.netResult.current)} MAD</td>
              {period.comparison === 'previous_year' && (
                <td className="px-6 py-4 text-right text-primary-600">{formatAmount(cpc.netResult.previous)} MAD</td>
              )}
            </tr>
          </tbody>
        </table>
      </Card>
      
      {/* Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Marge brute</h3>
          <div className="flex items-center gap-4">
            <PieChart className="w-12 h-12 text-green-500" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{((cpc.operatingResult.current / cpc.operatingRevenue.sales.current) * 100).toFixed(1)}%</p>
              <p className="text-sm text-gray-500">Résultat d'exploitation / CA</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Évolution vs N-1</h3>
          <div className="flex items-center gap-4">
            <TrendingUp className="w-12 h-12 text-green-500" />
            <div>
              <p className="text-2xl font-bold text-green-600">+{(((cpc.netResult.current - cpc.netResult.previous) / cpc.netResult.previous) * 100).toFixed(1)}%</p>
              <p className="text-sm text-gray-500">Résultat net en hausse</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Impôt sur les résultats</h3>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold text-orange-600">25%</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{formatAmount(cpc.tax.current)}</p>
              <p className="text-sm text-gray-500">IS à payer</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
