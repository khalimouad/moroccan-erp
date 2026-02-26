import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, MoreVertical } from 'lucide-react'
import Link from 'next/link'

const employees = [
  { id: 'EMP-001', name: 'Fatima Zahra El Amrani', cin: 'AB123456', department: 'Comptabilité', position: 'Comptable', startDate: '15/03/2020', salary: 8000, status: 'active' },
  { id: 'EMP-002', name: 'Ahmed Benali', cin: 'CD789012', department: 'Ventes', position: 'Responsable Commercial', startDate: '01/06/2019', salary: 12000, status: 'active' },
  { id: 'EMP-003', name: 'Sara Idrissi', cin: 'EF345678', department: 'Marketing', position: 'Chef de Marketing', startDate: '20/09/2021', salary: 10000, status: 'active' },
  { id: 'EMP-004', name: 'Karim Tazi', cin: 'GH901234', department: 'IT', position: 'Développeur Senior', startDate: '10/01/2022', salary: 15000, status: 'active' },
  { id: 'EMP-005', name: 'Leila Hakim', cin: 'IJ567890', department: 'Finance', position: 'Comptable', startDate: '15/01/2024', salary: 7500, status: 'active' },
  { id: 'EMP-006', name: 'Omar Berrada', cin: 'KL123789', department: 'Ventes', position: 'Commercial', startDate: '01/01/2024', salary: 6000, status: 'active' },
]

const departments = ['Comptabilité', 'Ventes', 'Marketing', 'IT', 'Finance', 'RH']

export default function EmployeesPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/hr" className="hover:text-gray-700">RH</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Employés</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Employés</h1>
          <p className="text-gray-600 mt-1">Gestion des fiches employés</p>
        </div>
        <Link
          href="/hr/employees/new"
          className="inline-flex items-center gap-2 bg-hr-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-hr-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvel employé
        </Link>
      </div>

      {/* Filters */}
      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom, CIN..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT">
              <option value="">Tous les départements</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT">
              <option value="">Tous les statuts</option>
              <option value="active">Actif</option>
              <option value="on_leave">En congé</option>
              <option value="terminated">Terminé</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Plus
            </button>
          </div>
        </div>
      </Card>

      {/* Employees Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Employé</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">CIN</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Département</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Poste</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date d'entrée</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Salaire</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-hr-light rounded-full flex items-center justify-center text-hr-DEFAULT font-medium text-sm">
                        {emp.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{emp.name}</p>
                        <p className="text-xs text-gray-500">{emp.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-mono">{emp.cin}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      {emp.department}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{emp.position}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{emp.startDate}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                    {emp.salary.toLocaleString('fr-MA')} MAD
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">Affichage de 1 à 6 sur 45 employés</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50" disabled>
              Précédent
            </button>
            <button className="px-3 py-1.5 bg-hr-DEFAULT text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">3</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              Suivant
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
