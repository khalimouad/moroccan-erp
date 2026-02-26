import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Users, DollarSign, CheckCircle, Clock } from 'lucide-react'
import Link from 'next/link'

const payrollRuns = [
  { period: 'Fevrier 2025', employees: 42, grossSalaries: 384000, cnss: 31668, amo: 12288, ir: 58240, netPayable: 281804, status: 'processing' },
  { period: 'Janvier 2025', employees: 42, grossSalaries: 381000, cnss: 31423, amo: 12192, ir: 57580, netPayable: 279805, status: 'paid' },
  { period: 'Decembre 2024', employees: 41, grossSalaries: 375000, cnss: 30938, amo: 12000, ir: 56500, netPayable: 275562, status: 'paid' },
  { period: 'Novembre 2024', employees: 41, grossSalaries: 375000, cnss: 30938, amo: 12000, ir: 56500, netPayable: 275562, status: 'paid' },
  { period: 'Octobre 2024', employees: 40, grossSalaries: 368000, cnss: 30360, amo: 11776, ir: 55420, netPayable: 270444, status: 'paid' },
  { period: 'Septembre 2024', employees: 40, grossSalaries: 368000, cnss: 30360, amo: 11776, ir: 55420, netPayable: 270444, status: 'paid' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  processing: { label: 'En cours', color: 'bg-blue-100 text-blue-800' },
  validated: { label: 'Valide', color: 'bg-yellow-100 text-yellow-800' },
  paid: { label: 'Paye', color: 'bg-green-100 text-green-800' },
}

export default function PayrollPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/hr" className="hover:text-gray-700">RH</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Paie</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Paie mensuelle</h1>
          <p className="text-gray-600 mt-1">Traitements des salaires et declarations sociales</p>
        </div>
        <Link
          href="/hr/payroll/run"
          className="inline-flex items-center gap-2 bg-hr-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-hr-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Lancer la paie
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-hr-light rounded-xl">
            <Users className="w-6 h-6 text-hr-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Employes Fev. 2025</p>
            <p className="text-2xl font-bold text-gray-900">42</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <DollarSign className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Masse brute Fev.</p>
            <p className="text-2xl font-bold text-gray-900">384 000</p>
            <p className="text-xs text-gray-400">MAD</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-orange-50 rounded-xl">
            <DollarSign className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Net a payer Fev.</p>
            <p className="text-2xl font-bold text-gray-900">281 804</p>
            <p className="text-xs text-gray-400">MAD</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Statut Fev. 2025</p>
            <p className="text-lg font-bold text-blue-600">En cours</p>
          </div>
        </Card>
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Historique des traitements</h2>
          <span className="text-sm text-gray-500">6 derniers mois</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Periode</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Employes</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Salaires bruts</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">CNSS</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">AMO</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">IR</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Net a payer</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {payrollRuns.map((pr, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{pr.period}</td>
                  <td className="px-6 py-4 text-center text-gray-700">{pr.employees}</td>
                  <td className="px-6 py-4 text-right text-gray-700">{pr.grossSalaries.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-right text-red-600">{pr.cnss.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-right text-red-600">{pr.amo.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-right text-red-600">{pr.ir.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-right font-bold text-green-600">{pr.netPayable.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[pr.status].color}`}>
                      {statusConfig[pr.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/hr/payroll/${pr.period}`} className="text-hr-DEFAULT hover:underline text-sm font-medium">
                      {pr.status === 'processing' ? 'Continuer' : 'Voir'}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
