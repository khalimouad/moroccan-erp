import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react'
import Link from 'next/link'

const leaves = [
  { employee: 'Youssef Alami', type: 'Annuel', from: '03/03/2025', to: '07/03/2025', days: 5, status: 'approved' },
  { employee: 'Nadia Cherkaoui', type: 'Maladie', from: '21/02/2025', to: '22/02/2025', days: 2, status: 'approved' },
  { employee: 'Karim Tazi', type: 'Exceptionnel', from: '28/02/2025', to: '28/02/2025', days: 1, status: 'pending' },
  { employee: 'Said Ouali', type: 'Annuel', from: '10/03/2025', to: '21/03/2025', days: 10, status: 'pending' },
  { employee: 'Ahmed Benali', type: 'Annuel', from: '01/04/2025', to: '15/04/2025', days: 12, status: 'pending' },
  { employee: 'Fatima Zahra El Idrissi', type: 'Maternite', from: '01/05/2025', to: '31/07/2025', days: 98, status: 'approved' },
  { employee: 'Rachida Bensouda', type: 'Annuel', from: '15/07/2025', to: '31/07/2025', days: 13, status: 'pending' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-800' },
  approved: { label: 'Approuve', color: 'bg-green-100 text-green-800' },
  rejected: { label: 'Refuse', color: 'bg-red-100 text-red-800' },
}

const typeConfig: Record<string, string> = {
  Annuel: 'bg-blue-100 text-blue-800',
  Maladie: 'bg-red-100 text-red-800',
  Maternite: 'bg-pink-100 text-pink-800',
  Exceptionnel: 'bg-purple-100 text-purple-800',
}

export default function LeavesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/hr" className="hover:text-gray-700">RH</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Conges</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Conges et absences</h1>
          <p className="text-gray-600 mt-1">Gestion des demandes de conges et absences</p>
        </div>
        <Link
          href="/hr/leaves/new"
          className="inline-flex items-center gap-2 bg-hr-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-hr-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvelle demande
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-hr-light rounded-xl">
            <Calendar className="w-6 h-6 text-hr-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Demandes ce mois</p>
            <p className="text-2xl font-bold text-gray-900">7</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-50 rounded-xl">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En attente</p>
            <p className="text-2xl font-bold text-gray-900">4</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Approuves</p>
            <p className="text-2xl font-bold text-gray-900">3</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <XCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Jours totaux</p>
            <p className="text-2xl font-bold text-gray-900">141</p>
          </div>
        </Card>
      </div>

      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un employe..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT">
              <option value="">Tous types</option>
              <option value="Annuel">Annuel</option>
              <option value="Maladie">Maladie</option>
              <option value="Maternite">Maternite</option>
              <option value="Exceptionnel">Exceptionnel</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none">
              <option value="">Tous statuts</option>
              <option value="pending">En attente</option>
              <option value="approved">Approuve</option>
              <option value="rejected">Refuse</option>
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
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Type conge</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Du</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Au</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Jours</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {leaves.map((l, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{l.employee}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${typeConfig[l.type]}`}>
                      {l.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{l.from}</td>
                  <td className="px-6 py-4 text-gray-600">{l.to}</td>
                  <td className="px-6 py-4 text-center font-medium text-gray-900">{l.days} j</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[l.status].color}`}>
                      {statusConfig[l.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {l.status === 'pending' && (
                      <div className="flex items-center justify-center gap-2">
                        <button className="text-green-600 hover:underline text-sm font-medium">Approuver</button>
                        <button className="text-red-600 hover:underline text-sm font-medium">Refuser</button>
                      </div>
                    )}
                    {l.status !== 'pending' && (
                      <Link href={`/hr/leaves/${idx}`} className="text-hr-DEFAULT hover:underline text-sm font-medium">
                        Voir
                      </Link>
                    )}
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
