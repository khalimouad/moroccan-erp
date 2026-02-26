'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Select, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { calculatePayroll, formatMAD, PayrollResult } from '@/lib/config/payroll'
import { Download, Printer, Check, X, ChevronDown, ChevronUp } from 'lucide-react'

const MONTHS = [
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
]

interface ApiEmployee {
  id: string
  employee_number: string
  first_name: string
  last_name: string
  cin: string
  cnss: string
  hire_date: string
  base_salary: number
  spouse_working?: boolean
  dependent_children?: number
}

interface EmployeePayroll {
  employee: ApiEmployee
  payroll: PayrollResult
  selected: boolean
}

export default function PayrollRunPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1) // 1: Select period, 2: Review, 3: Confirm
  const [employees, setEmployees] = useState<ApiEmployee[]>([])
  const [employeesLoading, setEmployeesLoading] = useState(true)

  const [period, setPeriod] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    paymentDate: new Date().toISOString().split('T')[0],
  })

  const [employeePayrolls, setEmployeePayrolls] = useState<EmployeePayroll[]>([])
  const [expandedEmployee, setExpandedEmployee] = useState<string | null>(null)

  // Fetch active employees on mount
  useEffect(() => {
    fetch('/api/employees?active=true&limit=200')
      .then(r => r.json())
      .then(json => setEmployees(json.data || []))
      .finally(() => setEmployeesLoading(false))
  }, [])

  // Recalculate payroll whenever employees or period changes
  useEffect(() => {
    if (employees.length === 0) return
    const payrolls = employees.map(emp => ({
      employee: emp,
      payroll: calculatePayroll({
        employee: {
          baseSalary: emp.base_salary,
          hireDate: new Date(emp.hire_date),
          familySituation: {
            spouseWorking: emp.spouse_working ?? false,
            dependentChildren: emp.dependent_children ?? 0,
          },
        },
        period: { month: period.month, year: period.year },
        additional: {},
      }),
      selected: true,
    }))
    setEmployeePayrolls(payrolls)
  }, [employees, period])
  
  // Toggle employee selection
  const toggleEmployee = (id: string) => {
    setEmployeePayrolls(prev => 
      prev.map(ep => 
        ep.employee.id === id ? { ...ep, selected: !ep.selected } : ep
      )
    )
  }
  
  // Select/deselect all
  const toggleAll = (selected: boolean) => {
    setEmployeePayrolls(prev => 
      prev.map(ep => ({ ...ep, selected }))
    )
  }
  
  // Calculate totals
  const totals = employeePayrolls
    .filter(ep => ep.selected)
    .reduce((acc, ep) => ({
      grossTotal: acc.grossTotal + ep.payroll.earnings.grossTotal,
      cnssEmployee: acc.cnssEmployee + ep.payroll.socialContributions.cnss,
      amoEmployee: acc.amoEmployee + ep.payroll.socialContributions.amo,
      ir: acc.ir + ep.payroll.tax.ir,
      netTotal: acc.netTotal + ep.payroll.netSalary,
      cnssEmployer: acc.cnssEmployer + ep.payroll.employerCosts.cnss,
      amoEmployer: acc.amoEmployer + ep.payroll.employerCosts.amo,
      employerTotal: acc.employerTotal + ep.payroll.employerCosts.total,
      costToEmployer: acc.costToEmployer + ep.payroll.totalCostToEmployer,
    }), {
      grossTotal: 0,
      cnssEmployee: 0,
      amoEmployee: 0,
      ir: 0,
      netTotal: 0,
      cnssEmployer: 0,
      amoEmployer: 0,
      employerTotal: 0,
      costToEmployer: 0,
    })
  
  const selectedCount = employeePayrolls.filter(ep => ep.selected).length
  
  // Handle submit
  const handleSubmit = async () => {
    setLoading(true)
    try {
      const selected = employeePayrolls.filter(ep => ep.selected)
      const res = await fetch('/api/payroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          month: period.month,
          year: period.year,
          employee_ids: selected.map(ep => ep.employee.id),
        }),
      })
      if (!res.ok) {
        const { error } = await res.json()
        alert(error || 'Erreur lors du lancement de la paie')
        return
      }
      router.push('/hr/payroll')
    } catch {
      alert('Erreur réseau, veuillez réessayer')
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lancement de la Paie</h1>
          <p className="text-gray-600 mt-1">Calculer et valider les bulletins de paie</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            Étape {step} sur 3
          </span>
        </div>
      </div>
      
      {/* Step 1: Select Period */}
      {step === 1 && (
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Sélectionner la période</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Select
              label="Mois"
              value={period.month.toString()}
              onChange={(e) => setPeriod({ ...period, month: parseInt(e.target.value) })}
              options={MONTHS}
            />
            <Select
              label="Année"
              value={period.year.toString()}
              onChange={(e) => setPeriod({ ...period, year: parseInt(e.target.value) })}
              options={[
                { value: '2024', label: '2024' },
                { value: '2025', label: '2025' },
                { value: '2026', label: '2026' },
              ]}
            />
            <DatePicker
              label="Date de paiement"
              value={period.paymentDate}
              onChange={(e) => setPeriod({ ...period, paymentDate: e.target.value })}
            />
          </div>
          <div className="mt-6 flex justify-end">
            <Button onClick={() => setStep(2)}>
              Continuer →
            </Button>
          </div>
        </Card>
      )}
      
      {/* Step 2: Review Payroll */}
      {step === 2 && (
        <>
          {/* Period Info */}
          <Card className="!p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-lg font-semibold">
                  {MONTHS.find(m => m.value === period.month.toString())?.label} {period.year}
                </span>
                <span className="text-sm text-gray-500">
                  Paiement le {period.paymentDate}
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={() => setStep(1)}>
                Modifier
              </Button>
            </div>
          </Card>
          
          {/* Employee Selection */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Employés ({selectedCount} sélectionnés)
              </h2>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => toggleAll(true)}>
                  Tout sélectionner
                </Button>
                <Button variant="ghost" size="sm" onClick={() => toggleAll(false)}>
                  Tout désélectionner
                </Button>
              </div>
            </div>
            
            {/* Employee List */}
            <div className="space-y-2">
              {employeePayrolls.map(ep => (
                <div key={ep.employee.id} className="border border-gray-200 rounded-lg overflow-hidden">
                  {/* Employee Header */}
                  <div
                    className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50"
                    onClick={() => setExpandedEmployee(
                      expandedEmployee === ep.employee.id ? null : ep.employee.id
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        type="checkbox"
                        checked={ep.selected}
                        onChange={(e) => {
                          e.stopPropagation()
                          toggleEmployee(ep.employee.id)
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                      <div>
                        <p className="font-medium text-gray-900">{ep.employee.last_name} {ep.employee.first_name}</p>
                        <p className="text-sm text-gray-500">CIN: {ep.employee.cin} • CNSS: {ep.employee.cnss}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Net à payer</p>
                        <p className="font-semibold text-hr-DEFAULT">{formatMAD(ep.payroll.netSalary)}</p>
                      </div>
                      {expandedEmployee === ep.employee.id ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </div>
                  
                  {/* Expanded Details */}
                  {expandedEmployee === ep.employee.id && (
                    <div className="border-t border-gray-200 p-4 bg-gray-50">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Earnings */}
                        <div>
                          <h4 className="font-medium text-gray-700 mb-2">Gains</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-500">Salaire de base</span>
                              <span>{formatMAD(ep.payroll.earnings.baseSalary)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500">Prime ancienneté</span>
                              <span>{formatMAD(ep.payroll.earnings.seniorityBonus)}</span>
                            </div>
                            {ep.payroll.earnings.bonuses > 0 && (
                              <div className="flex justify-between">
                                <span className="text-gray-500">Primes</span>
                                <span>{formatMAD(ep.payroll.earnings.bonuses)}</span>
                              </div>
                            )}
                            <div className="flex justify-between font-medium pt-1 border-t border-gray-200">
                              <span>Total brut</span>
                              <span>{formatMAD(ep.payroll.earnings.grossTotal)}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Deductions */}
                        <div>
                          <h4 className="font-medium text-gray-700 mb-2">Retenues</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-500">CNSS</span>
                              <span className="text-red-600">-{formatMAD(ep.payroll.socialContributions.cnss)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500">AMO</span>
                              <span className="text-red-600">-{formatMAD(ep.payroll.socialContributions.amo)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500">IR</span>
                              <span className="text-red-600">-{formatMAD(ep.payroll.tax.ir)}</span>
                            </div>
                            {ep.payroll.otherDeductions.total > 0 && (
                              <div className="flex justify-between">
                                <span className="text-gray-500">Autres</span>
                                <span className="text-red-600">-{formatMAD(ep.payroll.otherDeductions.total)}</span>
                              </div>
                            )}
                            <div className="flex justify-between font-medium pt-1 border-t border-gray-200">
                              <span>Total retenues</span>
                              <span className="text-red-600">-{formatMAD(ep.payroll.totalDeductions)}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Employer Costs */}
                        <div>
                          <h4 className="font-medium text-gray-700 mb-2">Charges patronales</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-500">CNSS patronale</span>
                              <span>{formatMAD(ep.payroll.employerCosts.cnss)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500">AMO patronale</span>
                              <span>{formatMAD(ep.payroll.employerCosts.amo)}</span>
                            </div>
                            <div className="flex justify-between font-medium pt-1 border-t border-gray-200">
                              <span>Total patronal</span>
                              <span>{formatMAD(ep.payroll.employerCosts.total)}</span>
                            </div>
                            <div className="flex justify-between font-bold pt-2">
                              <span>Coût total employeur</span>
                              <span className="text-hr-DEFAULT">{formatMAD(ep.payroll.totalCostToEmployer)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Net Salary Highlight */}
                      <div className="mt-4 p-3 bg-white rounded-lg border border-hr-DEFAULT">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold text-gray-900">Net à payer</span>
                          <span className="text-2xl font-bold text-hr-DEFAULT">{formatMAD(ep.payroll.netSalary)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
          
          {/* Summary */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Récapitulatif</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Employee Side */}
              <div>
                <h3 className="font-medium text-gray-700 mb-3">Part salarié</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Total brut</span>
                    <span className="font-medium">{formatMAD(totals.grossTotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">CNSS (salariés)</span>
                    <span className="text-red-600">-{formatMAD(totals.cnssEmployee)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">AMO (salariés)</span>
                    <span className="text-red-600">-{formatMAD(totals.amoEmployee)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">IR retenu</span>
                    <span className="text-red-600">-{formatMAD(totals.ir)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
                    <span>Net à payer</span>
                    <span className="text-hr-DEFAULT">{formatMAD(totals.netTotal)}</span>
                  </div>
                </div>
              </div>
              
              {/* Employer Side */}
              <div>
                <h3 className="font-medium text-gray-700 mb-3">Charges patronales</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">CNSS (patron)</span>
                    <span>{formatMAD(totals.cnssEmployer)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">AMO (patron)</span>
                    <span>{formatMAD(totals.amoEmployer)}</span>
                  </div>
                  <div className="flex justify-between font-medium pt-2 border-t border-gray-200">
                    <span>Total charges</span>
                    <span>{formatMAD(totals.employerTotal)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2">
                    <span>Coût total employeur</span>
                    <span className="text-hr-DEFAULT">{formatMAD(totals.costToEmployer)}</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Actions */}
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(1)}>
              ← Retour
            </Button>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Exporter
              </Button>
              <Button onClick={() => setStep(3)}>
                Valider la paie →
              </Button>
            </div>
          </div>
        </>
      )}
      
      {/* Step 3: Confirm */}
      {step === 3 && (
        <Card>
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Confirmer la paie de {MONTHS.find(m => m.value === period.month.toString())?.label} {period.year}
            </h2>
            <p className="text-gray-600 mb-6">
              Vous êtes sur le point de valider les bulletins de paie pour {selectedCount} employés.
            </p>
            
            <div className="bg-gray-50 rounded-lg p-6 max-w-md mx-auto mb-6">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Total net à payer</span>
                  <span className="font-bold text-hr-DEFAULT">{formatMAD(totals.netTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Charges patronales</span>
                  <span className="font-medium">{formatMAD(totals.employerTotal)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-200 font-bold">
                  <span>Coût total</span>
                  <span>{formatMAD(totals.costToEmployer)}</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={() => setStep(2)}>
                ← Retour
              </Button>
              <Button onClick={handleSubmit} loading={loading}>
                <Check className="w-4 h-4 mr-2" />
                Confirmer et générer les bulletins
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
