import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Shield, CheckCircle, Clock, DollarSign } from 'lucide-react'
import Link from 'next/link'

const declarations = [
  { period: 'Janvier 2025', employees: 42, baseCnss: 381000, employerContrib: 62865, employeeContrib: 31423, totalAmo: 12192, status: 'declared' },
  { period: 'Decembre 2024', employees: 41, baseCnss: 375000, employerContrib: 61875, employeeContrib: 30938, totalAmo: 12000, status: 'paid' },
  { period: 'Novembre 2024', employees: 41, baseCnss: 375000, employerContrib: 61875, employeeContrib: 30938, totalAmo: 12000, status: 'paid' },
  { period: 'Octobre 2024', employees: 40, baseCnss: 368000, employerContrib: 60720, employeeContrib: 30360, totalAmo: 11776, status: 'paid' },
  { period: 'Septembre 2024', employees: 40, baseCnss: 368000, employerContrib: 60720, employeeContrib: 30360, totalAmo: 11776, status: 'paid' },
  { period: 'Fevrier 2025', employees: 42, baseCnss: 384000, employerContrib: 63360, employeeContrib: 31668, totalAmo: 12288, status: 'pending' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-800' },
  declared: { label: 'Declare', color: 'bg-blue-100 text-blue-800' },
  paid: { label: 'Paye', color: 'bg-green-100 text-green-800' },
}

export default function SocialPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/hr" className="hover:text-gray-700">RH</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">CNSS / AMO</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Declarations CNSS / AMO</h1>
          <p className="text-gray-600 mt-1">Gestion des cotisations sociales et declarations mensuelles</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-hr-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-hr-dark transition-colors">
          <Plus className="w-4 h-4" />
          Nouvelle declaration
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-hr-light rounded-xl">
            <Shield className="w-6 h-6 text-hr-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Declarations 2025</p>
            <p className="text-2xl font-bold text-gray-900">2</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-50 rounded-xl">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En attente</p>
            <p className="text-2xl font-bold text-gray-900">1</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Payees</p>
            <p className="text-2xl font-bold text-gray-900">5</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <DollarSign className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Cotisations Fev.</p>
            <p className="text-2xl font-bold text-gray-900">107 316</p>
            <p className="text-xs text-gray-400">MAD</p>
          </div>
        </Card>
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-900">Historique des declarations</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Periode</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Employes</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Base CNSS</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Cotis. Employeur</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Cotis. Employe</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">AMO total</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {declarations.sort((a, b) => b.period.localeCompare(a.period)).map((d, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{d.period}</td>
                  <td className="px-6 py-4 text-center text-gray-700">{d.employees}</td>
                  <td className="px-6 py-4 text-right text-gray-700">{d.baseCnss.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-right font-medium text-red-600">{d.employerContrib.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-right text-red-600">{d.employeeContrib.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-right text-red-600">{d.totalAmo.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[d.status].color}`}>
                      {statusConfig[d.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-hr-DEFAULT hover:underline text-sm font-medium">
                      {d.status === 'pending' ? 'Declarer' : 'Voir'}
                    </button>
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
