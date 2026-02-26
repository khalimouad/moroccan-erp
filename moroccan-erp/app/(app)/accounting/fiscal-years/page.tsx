import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Calendar, Lock, Unlock, TrendingUp } from 'lucide-react'
import Link from 'next/link'

const fiscalYears = [
  { year: '2025', start: '01/01/2025', end: '31/12/2025', entries: 1247, status: 'open' },
  { year: '2024', start: '01/01/2024', end: '31/12/2024', entries: 4832, status: 'open' },
  { year: '2023', start: '01/01/2023', end: '31/12/2023', entries: 5124, status: 'closed' },
  { year: '2022', start: '01/01/2022', end: '31/12/2022', entries: 4698, status: 'closed' },
  { year: '2021', start: '01/01/2021', end: '31/12/2021', entries: 4312, status: 'closed' },
]

const statusConfig: Record<string, { label: string; color: string; icon: string }> = {
  open: { label: 'Ouvert', color: 'bg-green-100 text-green-800', icon: 'unlock' },
  closed: { label: 'Clôturé', color: 'bg-gray-100 text-gray-700', icon: 'lock' },
}

export default function FiscalYearsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/accounting" className="hover:text-gray-700">Comptabilité</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Exercices fiscaux</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Exercices fiscaux</h1>
          <p className="text-gray-600 mt-1">Gestion des périodes comptables et clôtures annuelles</p>
        </div>
        <Link
          href="/accounting/fiscal-years/new"
          className="inline-flex items-center gap-2 bg-accounting-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-accounting-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvel exercice
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <Unlock className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Exercices ouverts</p>
            <p className="text-2xl font-bold text-gray-900">2</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-gray-100 rounded-xl">
            <Lock className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Exercices clôturés</p>
            <p className="text-2xl font-bold text-gray-900">3</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-accounting-light rounded-xl">
            <Calendar className="w-6 h-6 text-accounting-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Exercice courant</p>
            <p className="text-2xl font-bold text-gray-900">2025</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Écritures 2025</p>
            <p className="text-2xl font-bold text-gray-900">1 247</p>
          </div>
        </Card>
      </div>

      {/* Fiscal Years Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Exercice</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date début</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date fin</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Écritures</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {fiscalYears.map((fy) => (
                <tr key={fy.year} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-bold text-gray-900 text-lg">{fy.year}</span>
                    {fy.year === '2025' && (
                      <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">En cours</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{fy.start}</td>
                  <td className="px-6 py-4 text-gray-600">{fy.end}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig[fy.status].color}`}>
                      {fy.status === 'open' ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                      {statusConfig[fy.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-gray-700">{fy.entries.toLocaleString('fr-MA')}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        href={`/accounting/entries?year=${fy.year}`}
                        className="text-accounting-DEFAULT hover:underline text-sm font-medium"
                      >
                        Écritures
                      </Link>
                      {fy.status === 'open' && (
                        <button className="text-red-600 hover:underline text-sm font-medium ml-2">
                          Clôturer
                        </button>
                      )}
                    </div>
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
