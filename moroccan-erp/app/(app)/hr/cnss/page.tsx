'use client'

import { useState } from 'react'
import { Button, Select } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Download, Printer, FileText, CheckCircle, AlertCircle, Users } from 'lucide-react'

export default function CNSSDeclarationPage() {
  const [period, setPeriod] = useState({
    month: '2',
    year: '2024',
  })
  
  // Mock employee data for CNSS
  const employees = [
    { name: 'Ahmed Mohammed', cin: 'AB123456', cnss: '123456789', days: 26, gross: 8500, cnssEmployee: 572.50, amoEmployee: 42.50, cnssEmployer: 1307.30, amoEmployer: 136 },
    { name: 'Fatima Zahra El Amrani', cin: 'CD789012', cnss: '987654321', days: 26, gross: 12500, cnssEmployee: 842.50, amoEmployee: 62.50, cnssEmployer: 1924.50, amoEmployer: 200 },
    { name: 'Karim Tazi', cin: 'EF345678', cnss: '456789123', days: 22, gross: 15500, cnssEmployee: 1044.50, amoEmployee: 77.50, cnssEmployer: 2386.70, amoEmployer: 248 },
    { name: 'Sara Benali', cin: 'GH901234', cnss: '789123456', days: 26, gross: 9800, cnssEmployee: 660.60, amoEmployee: 49, cnssEmployer: 1508.44, amoEmployer: 156.80 },
    { name: 'Youssef Alami', cin: 'IJ567890', cnss: '345678912', days: 26, gross: 7200, cnssEmployee: 485.20, amoEmployee: 36, cnssEmployer: 1108.56, amoEmployer: 115.20 },
  ]
  
  const totals = employees.reduce((acc, e) => ({
    days: acc.days + e.days,
    gross: acc.gross + e.gross,
    cnssEmployee: acc.cnssEmployee + e.cnssEmployee,
    amoEmployee: acc.amoEmployee + e.amoEmployee,
    cnssEmployer: acc.cnssEmployer + e.cnssEmployer,
    amoEmployer: acc.amoEmployer + e.amoEmployer,
  }), { days: 0, gross: 0, cnssEmployee: 0, amoEmployee: 0, cnssEmployer: 0, amoEmployer: 0 })
  
  const formatAmount = (amount: number) => amount.toLocaleString('fr-MA')
  
  const getMonthName = (month: string) => {
    const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 
                    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
    return months[parseInt(month) - 1]
  }
  
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Déclaration CNSS (État 9421)</h1>
          <p className="text-gray-600 mt-1">{getMonthName(period.month)} {period.year}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Printer className="w-4 h-4 mr-2" />Imprimer</Button>
          <Button variant="outline"><Download className="w-4 h-4 mr-2" />Télécharger</Button>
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
            ]}
          />
        </div>
      </Card>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-blue-50">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-blue-800">Employés déclarés</span>
          </div>
          <p className="text-2xl font-bold text-blue-700">{employees.length}</p>
        </Card>
        
        <Card className="bg-green-50">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-green-800">Jours travaillés</span>
          </div>
          <p className="text-2xl font-bold text-green-700">{totals.days}</p>
        </Card>
        
        <Card className="bg-purple-50">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-purple-800">Masse salariale</span>
          </div>
          <p className="text-2xl font-bold text-purple-700">{formatAmount(totals.gross)} MAD</p>
        </Card>
        
        <Card className="bg-orange-50">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-orange-800">Total CNSS + AMO</span>
          </div>
          <p className="text-2xl font-bold text-orange-700">{formatAmount(totals.cnssEmployee + totals.amoEmployee + totals.cnssEmployer + totals.amoEmployer)} MAD</p>
        </Card>
      </div>
      
      {/* Employee Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Nom & Prénom</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">CIN</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">N° CNSS</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Jours</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Salaire brut</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">CNSS sal.</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">AMO sal.</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">CNSS patr.</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">AMO patr.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {employees.map((emp, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{emp.name}</td>
                  <td className="px-4 py-3 text-gray-600">{emp.cin}</td>
                  <td className="px-4 py-3 text-gray-600">{emp.cnss}</td>
                  <td className="px-4 py-3 text-center">{emp.days}</td>
                  <td className="px-4 py-3 text-right">{formatAmount(emp.gross)}</td>
                  <td className="px-4 py-3 text-right text-red-600">{formatAmount(emp.cnssEmployee)}</td>
                  <td className="px-4 py-3 text-right text-red-600">{formatAmount(emp.amoEmployee)}</td>
                  <td className="px-4 py-3 text-right text-blue-600">{formatAmount(emp.cnssEmployer)}</td>
                  <td className="px-4 py-3 text-right text-blue-600">{formatAmount(emp.amoEmployer)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-100 font-bold text-sm">
              <tr>
                <td className="px-4 py-3">TOTAL</td>
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3 text-center">{totals.days}</td>
                <td className="px-4 py-3 text-right">{formatAmount(totals.gross)}</td>
                <td className="px-4 py-3 text-right text-red-700">{formatAmount(totals.cnssEmployee)}</td>
                <td className="px-4 py-3 text-right text-red-700">{formatAmount(totals.amoEmployee)}</td>
                <td className="px-4 py-3 text-right text-blue-700">{formatAmount(totals.cnssEmployer)}</td>
                <td className="px-4 py-3 text-right text-blue-700">{formatAmount(totals.amoEmployer)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
      
      {/* Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Part salariale</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">CNSS (6.74%)</span>
              <span className="font-medium text-red-600">{formatAmount(totals.cnssEmployee)} MAD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">AMO (0.50%)</span>
              <span className="font-medium text-red-600">{formatAmount(totals.amoEmployee)} MAD</span>
            </div>
            <div className="flex justify-between pt-2 border-t font-bold">
              <span>Total retenues</span>
              <span className="text-red-700">{formatAmount(totals.cnssEmployee + totals.amoEmployee)} MAD</span>
            </div>
          </div>
        </Card>
        
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Part patronale</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">CNSS (15.38%)</span>
              <span className="font-medium text-blue-600">{formatAmount(totals.cnssEmployer)} MAD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">AMO (1.60%)</span>
              <span className="font-medium text-blue-600">{formatAmount(totals.amoEmployer)} MAD</span>
            </div>
            <div className="flex justify-between pt-2 border-t font-bold">
              <span>Total patronal</span>
              <span className="text-blue-700">{formatAmount(totals.cnssEmployer + totals.amoEmployer)} MAD</span>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Total to Pay */}
      <Card className="bg-primary-50 border-primary-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-primary-900">Total à payer à la CNSS</h3>
            <p className="text-sm text-primary-700">Retenues salariales + Part patronale</p>
          </div>
          <p className="text-3xl font-bold text-primary-700">
            {formatAmount(totals.cnssEmployee + totals.amoEmployee + totals.cnssEmployer + totals.amoEmployer)} MAD
          </p>
        </div>
      </Card>
      
      {/* Actions */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Déclaration prête</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Enregistrer brouillon</Button>
            <Button>Valider la déclaration</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
