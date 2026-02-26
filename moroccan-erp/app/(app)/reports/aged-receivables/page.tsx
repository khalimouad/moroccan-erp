'use client'

import { useState } from 'react'
import { Button, Select, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Download, Printer, AlertTriangle, Clock, CheckCircle, TrendingUp } from 'lucide-react'

export default function AgedReceivablesPage() {
  const [asOf, setAsOf] = useState(new Date().toISOString().split('T')[0])
  
  // Mock aged receivables data
  const receivables = [
    { 
      customer: 'Alpha Trading SARL', 
      ice: '001234567890123',
      total: 150000, 
      current: 80000, 
      days30: 50000, 
      days60: 20000, 
      days90: 0, 
      over90: 0,
      lastPayment: '2024-02-15',
    },
    { 
      customer: 'Beta Services', 
      ice: '002345678901234',
      total: 85000, 
      current: 0, 
      days30: 45000, 
      days60: 25000, 
      days90: 15000, 
      over90: 0,
      lastPayment: '2024-01-20',
    },
    { 
      customer: 'Gamma Corp', 
      ice: '003456789012345',
      total: 120000, 
      current: 30000, 
      days30: 40000, 
      days60: 20000, 
      days90: 20000, 
      over90: 10000,
      lastPayment: '2023-12-10',
    },
    { 
      customer: 'Delta Industries', 
      ice: '004567890123456',
      total: 45000, 
      current: 45000, 
      days30: 0, 
      days60: 0, 
      days90: 0, 
      over90: 0,
      lastPayment: '2024-02-18',
    },
    { 
      customer: 'Epsilon Tech', 
      ice: '005678901234567',
      total: 92000, 
      current: 12000, 
      days30: 30000, 
      days60: 25000, 
      days90: 15000, 
      over90: 10000,
      lastPayment: '2024-01-05',
    },
  ]
  
  const totals = receivables.reduce((acc, r) => ({
    total: acc.total + r.total,
    current: acc.current + r.current,
    days30: acc.days30 + r.days30,
    days60: acc.days60 + r.days60,
    days90: acc.days90 + r.days90,
    over90: acc.over90 + r.over90,
  }), { total: 0, current: 0, days30: 0, days60: 0, days90: 0, over90: 0 })
  
  const formatAmount = (amount: number) => amount.toLocaleString('fr-MA')
  
  const getOverduePercentage = (overdue: number, total: number) => ((overdue / total) * 100).toFixed(1)
  
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Balance âgée clients</h1>
          <p className="text-gray-600 mt-1">Créances clients par ancienneté au {asOf}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Printer className="w-4 h-4 mr-2" />Imprimer</Button>
          <Button variant="outline"><Download className="w-4 h-4 mr-2" />Exporter Excel</Button>
        </div>
      </div>
      
      {/* Filters */}
      <Card className="!p-4">
        <div className="flex gap-4">
          <DatePicker label="Au" value={asOf} onChange={(e) => setAsOf(e.target.value)} />
          <Select label="Client" options={[{ value: '', label: 'Tous les clients' }]} />
        </div>
      </Card>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-green-50 border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-sm text-green-800">Courant</span>
          </div>
          <p className="text-2xl font-bold text-green-700">{formatAmount(totals.current)} MAD</p>
          <p className="text-xs text-green-600 mt-1">{getOverduePercentage(totals.current, totals.total)}%</p>
        </Card>
        
        <Card className="bg-yellow-50 border-yellow-200">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-yellow-600" />
            <span className="text-sm text-yellow-800">1-30 jours</span>
          </div>
          <p className="text-2xl font-bold text-yellow-700">{formatAmount(totals.days30)} MAD</p>
          <p className="text-xs text-yellow-600 mt-1">{getOverduePercentage(totals.days30, totals.total)}%</p>
        </Card>
        
        <Card className="bg-orange-50 border-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-orange-600" />
            <span className="text-sm text-orange-800">31-60 jours</span>
          </div>
          <p className="text-2xl font-bold text-orange-700">{formatAmount(totals.days60)} MAD</p>
          <p className="text-xs text-orange-600 mt-1">{getOverduePercentage(totals.days60, totals.total)}%</p>
        </Card>
        
        <Card className="bg-red-50 border-red-200">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-red-600" />
            <span className="text-sm text-red-800">61-90 jours</span>
          </div>
          <p className="text-2xl font-bold text-red-700">{formatAmount(totals.days90)} MAD</p>
          <p className="text-xs text-red-600 mt-1">{getOverduePercentage(totals.days90, totals.total)}%</p>
        </Card>
        
        <Card className="bg-red-100 border-red-300">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-700" />
            <span className="text-sm text-red-900">&gt;90 jours</span>
          </div>
          <p className="text-2xl font-bold text-red-800">{formatAmount(totals.over90)} MAD</p>
          <p className="text-xs text-red-700 mt-1">{getOverduePercentage(totals.over90, totals.total)}%</p>
        </Card>
      </div>
      
      {/* Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Total</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-green-600 uppercase">Courant</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-yellow-600 uppercase">1-30j</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-orange-600 uppercase">31-60j</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-red-600 uppercase">61-90j</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-red-800 uppercase">&gt;90j</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Dernier paiement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {receivables.map((r, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{r.customer}</p>
                      <p className="text-xs text-gray-500">ICE: {r.ice}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-semibold">{formatAmount(r.total)}</td>
                  <td className="px-6 py-4 text-right text-green-700">{r.current > 0 ? formatAmount(r.current) : '-'}</td>
                  <td className="px-6 py-4 text-right text-yellow-700">{r.days30 > 0 ? formatAmount(r.days30) : '-'}</td>
                  <td className="px-6 py-4 text-right text-orange-700">{r.days60 > 0 ? formatAmount(r.days60) : '-'}</td>
                  <td className="px-6 py-4 text-right text-red-700">{r.days90 > 0 ? formatAmount(r.days90) : '-'}</td>
                  <td className="px-6 py-4 text-right text-red-800 font-medium">{r.over90 > 0 ? formatAmount(r.over90) : '-'}</td>
                  <td className="px-6 py-4 text-center text-sm text-gray-500">{r.lastPayment}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-100">
              <tr className="font-bold">
                <td className="px-6 py-4">TOTAL</td>
                <td className="px-6 py-4 text-right">{formatAmount(totals.total)} MAD</td>
                <td className="px-6 py-4 text-right text-green-700">{formatAmount(totals.current)}</td>
                <td className="px-6 py-4 text-right text-yellow-700">{formatAmount(totals.days30)}</td>
                <td className="px-6 py-4 text-right text-orange-700">{formatAmount(totals.days60)}</td>
                <td className="px-6 py-4 text-right text-red-700">{formatAmount(totals.days90)}</td>
                <td className="px-6 py-4 text-right text-red-800">{formatAmount(totals.over90)}</td>
                <td className="px-6 py-4"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
      
      {/* Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-red-200 bg-red-50">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <div>
              <h3 className="font-semibold text-red-900">Créances en retard &gt; 60 jours</h3>
              <p className="text-sm text-red-700 mt-1">
                {formatAmount(totals.days90 + totals.over90)} MAD de créances ont plus de 60 jours de retard.
              </p>
              <Button variant="outline" size="sm" className="mt-3 border-red-300 text-red-700 hover:bg-red-100">
                Envoyer des relances
              </Button>
            </div>
          </div>
        </Card>
        
        <Card>
          <h3 className="font-semibold text-gray-900 mb-3">Indicateurs</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Délai moyen de recouvrement</span>
              <span className="font-bold text-lg">32 jours</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Taux de créances en retard</span>
              <span className="font-bold text-lg text-red-600">
                {getOverduePercentage(totals.days30 + totals.days60 + totals.days90 + totals.over90, totals.total)}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Taux de créances douteuses (&gt;90j)</span>
              <span className="font-bold text-lg text-red-800">
                {getOverduePercentage(totals.over90, totals.total)}%
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
