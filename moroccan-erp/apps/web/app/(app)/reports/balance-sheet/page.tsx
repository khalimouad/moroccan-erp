'use client'

import { useState } from 'react'
import { Button, Select, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Download, Printer, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react'

export default function BalanceSheetPage() {
  const [period, setPeriod] = useState({
    asOf: new Date().toISOString().split('T')[0],
    comparison: 'previous_year',
  })
  
  // Mock balance sheet data
  const assets = {
    fixed: {
      intangible: { current: 250000, previous: 280000 },
      tangible: { current: 1200000, previous: 1100000 },
      financial: { current: 150000, previous: 100000 },
      total: { current: 1600000, previous: 1480000 },
    },
    current: {
      inventory: { current: 450000, previous: 420000 },
      receivables: { current: 380000, previous: 350000 },
      cash: { current: 320000, previous: 280000 },
      total: { current: 1150000, previous: 1050000 },
    },
    total: { current: 2750000, previous: 2530000 },
  }
  
  const liabilities = {
    equity: {
      capital: { current: 500000, previous: 500000 },
      reserves: { current: 150000, previous: 120000 },
      retainedEarnings: { current: 80000, previous: 60000 },
      netIncome: { current: 205000, previous: 180000 },
      total: { current: 935000, previous: 860000 },
    },
    provisions: { current: 50000, previous: 45000 },
    longTermDebt: { current: 600000, previous: 550000 },
    currentLiabilities: {
      suppliers: { current: 420000, previous: 380000 },
      tax: { current: 150000, previous: 140000 },
      social: { current: 95000, previous: 85000 },
      other: { current: 500000, previous: 470000 },
      total: { current: 1165000, previous: 1075000 },
    },
    total: { current: 2750000, previous: 2530000 },
  }
  
  const formatAmount = (amount: number) => amount.toLocaleString('fr-MA')
  const getVariation = (current: number, previous: number) => {
    const change = current - previous
    const percent = previous > 0 ? ((change / previous) * 100).toFixed(1) : '0'
    return { change, percent }
  }
  
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bilan</h1>
          <p className="text-gray-600 mt-1">Situation patrimoniale au {period.asOf}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Printer className="w-4 h-4 mr-2" />Imprimer</Button>
          <Button variant="outline"><Download className="w-4 h-4 mr-2" />Exporter PDF</Button>
        </div>
      </div>
      
      {/* Filters */}
      <Card className="!p-4">
        <div className="flex gap-4">
          <DatePicker label="Au" value={period.asOf} onChange={(e) => setPeriod({...period, asOf: e.target.value})} />
          <Select
            label="Comparaison"
            value={period.comparison}
            onChange={(e) => setPeriod({...period, comparison: e.target.value})}
            options={[
              { value: 'previous_year', label: 'Année précédente' },
              { value: 'previous_quarter', label: 'Trimestre précédent' },
              { value: 'none', label: 'Sans comparaison' },
            ]}
          />
        </div>
      </Card>
      
      {/* Balance Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ACTIF */}
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b">ACTIF</h2>
          
          {/* Actif Immobilisé */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">Actif Immobilisé</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Immobilisations incorporelles</span>
                <div className="text-right">
                  <span className="font-medium">{formatAmount(assets.fixed.intangible.current)}</span>
                  {period.comparison !== 'none' && (
                    <span className="text-xs text-gray-400 ml-2">({formatAmount(assets.fixed.intangible.previous)})</span>
                  )}
                </div>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Immobilisations corporelles</span>
                <div className="text-right">
                  <span className="font-medium">{formatAmount(assets.fixed.tangible.current)}</span>
                  {period.comparison !== 'none' && (
                    <span className="text-xs text-gray-400 ml-2">({formatAmount(assets.fixed.tangible.previous)})</span>
                  )}
                </div>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Immobilisations financières</span>
                <div className="text-right">
                  <span className="font-medium">{formatAmount(assets.fixed.financial.current)}</span>
                  {period.comparison !== 'none' && (
                    <span className="text-xs text-gray-400 ml-2">({formatAmount(assets.fixed.financial.previous)})</span>
                  )}
                </div>
              </div>
              <div className="flex justify-between py-2 border-t font-semibold bg-gray-50 px-2 rounded">
                <span>Total Actif Immobilisé</span>
                <span>{formatAmount(assets.fixed.total.current)}</span>
              </div>
            </div>
          </div>
          
          {/* Actif Circulant */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">Actif Circulant</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Stocks</span>
                <span className="font-medium">{formatAmount(assets.current.inventory.current)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Créances d'exploitation</span>
                <span className="font-medium">{formatAmount(assets.current.receivables.current)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Trésorerie</span>
                <span className="font-medium">{formatAmount(assets.current.cash.current)}</span>
              </div>
              <div className="flex justify-between py-2 border-t font-semibold bg-gray-50 px-2 rounded">
                <span>Total Actif Circulant</span>
                <span>{formatAmount(assets.current.total.current)}</span>
              </div>
            </div>
          </div>
          
          {/* Total Actif */}
          <div className="flex justify-between py-3 border-t-2 border-gray-900 font-bold text-lg">
            <span>TOTAL ACTIF</span>
            <span className="text-blue-600">{formatAmount(assets.total.current)} MAD</span>
          </div>
        </Card>
        
        {/* PASSIF */}
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b">PASSIF</h2>
          
          {/* Capitaux Propres */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">Financement Permanent</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Capital social</span>
                <span className="font-medium">{formatAmount(liabilities.equity.capital.current)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Réserves</span>
                <span className="font-medium">{formatAmount(liabilities.equity.reserves.current)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Report à nouveau</span>
                <span className="font-medium">{formatAmount(liabilities.equity.retainedEarnings.current)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Résultat de l'exercice</span>
                <span className="font-medium text-green-600">{formatAmount(liabilities.equity.netIncome.current)}</span>
              </div>
              <div className="flex justify-between py-2 border-t font-semibold bg-gray-50 px-2 rounded">
                <span>Total Capitaux Propres</span>
                <span>{formatAmount(liabilities.equity.total.current)}</span>
              </div>
            </div>
          </div>
          
          {/* Dettes */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">Dettes</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Emprunts à long terme</span>
                <span className="font-medium">{formatAmount(liabilities.longTermDebt.current)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Fournisseurs</span>
                <span className="font-medium">{formatAmount(liabilities.currentLiabilities.suppliers.current)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">État (impôts)</span>
                <span className="font-medium">{formatAmount(liabilities.currentLiabilities.tax.current)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Organismes sociaux</span>
                <span className="font-medium">{formatAmount(liabilities.currentLiabilities.social.current)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-600 pl-4">Autres dettes</span>
                <span className="font-medium">{formatAmount(liabilities.currentLiabilities.other.current)}</span>
              </div>
              <div className="flex justify-between py-2 border-t font-semibold bg-gray-50 px-2 rounded">
                <span>Total Dettes</span>
                <span>{formatAmount(liabilities.currentLiabilities.total.current + liabilities.longTermDebt.current)}</span>
              </div>
            </div>
          </div>
          
          {/* Total Passif */}
          <div className="flex justify-between py-3 border-t-2 border-gray-900 font-bold text-lg">
            <span>TOTAL PASSIF</span>
            <span className="text-blue-600">{formatAmount(liabilities.total.current)} MAD</span>
          </div>
        </Card>
      </div>
      
      {/* Analysis */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Analyse financière</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600">Fonds de roulement</p>
            <p className="text-2xl font-bold text-blue-600">{formatAmount(935000 - 1165000)}</p>
            <p className="text-xs text-gray-500 mt-1">Capitaux propres - Dettes CT</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600">Ratio de liquidité</p>
            <p className="text-2xl font-bold text-green-600">{(1150000 / 1165000).toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-1">Actif circulant / Dettes CT</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600">Ratio d'autonomie</p>
            <p className="text-2xl font-bold text-purple-600">{((935000 / 2750000) * 100).toFixed(1)}%</p>
            <p className="text-xs text-gray-500 mt-1">Capitaux propres / Total passif</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <p className="text-sm text-gray-600">Délai clients</p>
            <p className="text-2xl font-bold text-orange-600">23 jours</p>
            <p className="text-xs text-gray-500 mt-1">(Créances / CA) × 365</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
