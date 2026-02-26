'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui'
import { ArrowLeft, Printer } from 'lucide-react'

type Payslip = {
  id: string; employee_id: string; employee_name: string
  period_month: number; period_year: number
  gross_salary: number; cnss_employee: number; amo: number; ir: number
  total_deductions: number; net_salary: number
  payment_date: string | null; payment_status: string
}

const MONTHS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']

export default function PayslipDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [payslip, setPayslip] = useState<Payslip | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/hr/payslips/${id}`)
      .then(r => r.json())
      .then(data => { setPayslip(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!payslip) return <div className="p-8 text-red-500">Bulletin introuvable.</div>

  const fmt = (n: number) => n.toLocaleString('fr-MA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between no-print">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/hr/payslips')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Bulletin de paie</h1>
            <p className="text-sm text-gray-500">{payslip.employee_name} · {MONTHS[payslip.period_month - 1]} {payslip.period_year}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer className="w-4 h-4 mr-1" /> Imprimer
        </Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-hr-DEFAULT px-6 py-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-75">BULLETIN DE PAIE</p>
              <p className="text-lg font-bold">{MONTHS[payslip.period_month - 1].toUpperCase()} {payslip.period_year}</p>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-75">Employé</p>
              <p className="font-semibold">{payslip.employee_name}</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Earnings */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Rémunération</h3>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-2 text-gray-600">Salaire de base</td>
                  <td className="py-2 text-right font-medium text-gray-900">{fmt(payslip.gross_salary)} MAD</td>
                </tr>
              </tbody>
              <tfoot className="border-t border-gray-200">
                <tr>
                  <td className="py-2 font-semibold text-gray-900">Salaire brut</td>
                  <td className="py-2 text-right font-bold text-gray-900">{fmt(payslip.gross_salary)} MAD</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Deductions */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Retenues</h3>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-2 text-gray-600">CNSS (part salariale)</td>
                  <td className="py-2 text-right text-red-600">- {fmt(payslip.cnss_employee)} MAD</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">AMO (assurance maladie)</td>
                  <td className="py-2 text-right text-red-600">- {fmt(payslip.amo)} MAD</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">IR (impôt sur le revenu)</td>
                  <td className="py-2 text-right text-red-600">- {fmt(payslip.ir)} MAD</td>
                </tr>
              </tbody>
              <tfoot className="border-t border-gray-200">
                <tr>
                  <td className="py-2 font-semibold text-gray-900">Total retenues</td>
                  <td className="py-2 text-right font-bold text-red-600">- {fmt(payslip.total_deductions)} MAD</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Net */}
          <div className="bg-hr-light border border-hr-DEFAULT/20 rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Salaire net à payer</p>
              <p className="text-3xl font-bold text-hr-DEFAULT">{fmt(payslip.net_salary)} MAD</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Statut</p>
              <span className={`text-sm font-medium px-2 py-0.5 rounded-full ${payslip.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {payslip.payment_status === 'paid' ? 'Payé' : 'En attente'}
              </span>
              {payslip.payment_date && (
                <p className="text-xs text-gray-400 mt-1">le {new Date(payslip.payment_date).toLocaleDateString('fr-MA')}</p>
              )}
            </div>
          </div>

          {/* Signature zones */}
          <div className="grid grid-cols-2 gap-8 pt-4">
            <div className="border-t border-gray-300 pt-3">
              <p className="text-xs text-gray-500 text-center">Signature employeur</p>
              <div className="h-16" />
            </div>
            <div className="border-t border-gray-300 pt-3">
              <p className="text-xs text-gray-500 text-center">Signature employé</p>
              <div className="h-16" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-start no-print">
        <Button variant="outline" onClick={() => router.push('/hr/payslips')}>Retour à la liste</Button>
      </div>
    </div>
  )
}
