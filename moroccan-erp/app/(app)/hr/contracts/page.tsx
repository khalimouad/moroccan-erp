import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, FileText, Users, Clock, CheckCircle } from 'lucide-react'
import Link from 'next/link'

const contracts = [
  { employee: 'Ahmed Benali', type: 'CDI', startDate: '01/03/2020', endDate: null, position: 'Directeur Commercial', baseSalary: 18000, status: 'active' },
  { employee: 'Fatima Zahra El Idrissi', type: 'CDI', startDate: '15/06/2019', endDate: null, position: 'Responsable Comptable', baseSalary: 12000, status: 'active' },
  { employee: 'Youssef Alami', type: 'CDD', startDate: '01/01/2025', endDate: '31/12/2025', position: 'Technicien Production', baseSalary: 6500, status: 'active' },
  { employee: 'Nadia Cherkaoui', type: 'CDI', startDate: '10/09/2021', endDate: null, position: 'Responsable RH', baseSalary: 11000, status: 'active' },
  { employee: 'Karim Tazi', type: 'CDD', startDate: '01/06/2024', endDate: '31/05/2025', position: 'Informaticien', baseSalary: 8000, status: 'active' },
  { employee: 'Said Ouali', type: 'Interim', startDate: '01/02/2025', endDate: '28/02/2025', position: 'Operateur', baseSalary: 3500, status: 'active' },
  { employee: 'Rachida Bensouda', type: 'CDI', startDate: '01/04/2018', endDate: null, position: 'Directrice Generale', baseSalary: 35000, status: 'active' },
]

const typeConfig: Record<string, { label: string; color: string }> = {
  CDI: { label: 'CDI', color: 'bg-green-100 text-green-800' },
  CDD: { label: 'CDD', color: 'bg-blue-100 text-blue-800' },
  Interim: { label: 'Interim', color: 'bg-orange-100 text-orange-800' },
}

export default function ContractsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/hr" className="hover:text-gray-700">RH</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Contrats</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Contrats de travail</h1>
          <p className="text-gray-600 mt-1">Gestion des contrats CDI, CDD et interim</p>
        </div>
        <Link
          href="/hr/contracts/new"
          className="inline-flex items-center gap-2 bg-hr-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-hr-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau contrat
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-hr-light rounded-xl">
            <FileText className="w-6 h-6 text-hr-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total contrats actifs</p>
            <p className="text-2xl font-bold text-gray-900">7</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <Users className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">CDI</p>
            <p className="text-2xl font-bold text-gray-900">5</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Clock className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">CDD en cours</p>
            <p className="text-2xl font-bold text-gray-900">2</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-orange-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Masse salariale</p>
            <p className="text-2xl font-bold text-gray-900">94 000</p>
            <p className="text-xs text-gray-400">MAD/mois</p>
          </div>
        </Card>
      </div>

      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par employe ou poste..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT"
            />
          </div>
          <div className="flex gap-2">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT">
              <option value="">Tous types</option>
              <option value="CDI">CDI</option>
              <option value="CDD">CDD</option>
              <option value="Interim">Interim</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Employe</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Type</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date debut</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date fin</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Poste</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Salaire base</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {contracts.map((c, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{c.employee}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${typeConfig[c.type].color}`}>
                      {typeConfig[c.type].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{c.startDate}</td>
                  <td className="px-6 py-4 text-gray-600">{c.endDate ?? <span className="text-gray-400 italic">Indetermine</span>}</td>
                  <td className="px-6 py-4 text-gray-700">{c.position}</td>
                  <td className="px-6 py-4 text-right font-medium text-gray-900">{c.baseSalary.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Actif
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link href={`/hr/contracts/${idx}`} className="text-hr-DEFAULT hover:underline text-sm font-medium">
                      Voir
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
