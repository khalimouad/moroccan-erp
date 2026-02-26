import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Filter, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import Link from 'next/link'

const attendances = [
  { employee: 'Ahmed Benali', date: '22/02/2025', arrival: '08:05', departure: '17:30', hours: 9.08, status: 'present' },
  { employee: 'Fatima Zahra El Idrissi', date: '22/02/2025', arrival: '08:30', departure: '17:00', hours: 8.50, status: 'present' },
  { employee: 'Youssef Alami', date: '22/02/2025', arrival: '09:15', departure: '17:30', hours: 7.75, status: 'late' },
  { employee: 'Nadia Cherkaoui', date: '22/02/2025', arrival: null, departure: null, hours: 0, status: 'absent' },
  { employee: 'Karim Tazi', date: '22/02/2025', arrival: '08:00', departure: '17:00', hours: 9.00, status: 'present' },
  { employee: 'Said Ouali', date: '22/02/2025', arrival: '08:45', departure: '17:15', hours: 8.25, status: 'late' },
  { employee: 'Rachida Bensouda', date: '22/02/2025', arrival: '09:00', departure: '18:00', hours: 9.00, status: 'present' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  present: { label: 'Present', color: 'bg-green-100 text-green-800' },
  absent: { label: 'Absent', color: 'bg-red-100 text-red-800' },
  late: { label: 'Retard', color: 'bg-orange-100 text-orange-800' },
}

export default function AttendancePage() {
  const presentCount = attendances.filter(a => a.status === 'present').length
  const absentCount = attendances.filter(a => a.status === 'absent').length
  const lateCount = attendances.filter(a => a.status === 'late').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/hr" className="hover:text-gray-700">RH</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Presences</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Presences et pointage</h1>
          <p className="text-gray-600 mt-1">Suivi quotidien des heures de travail - Fevrier 2025</p>
        </div>
        <Link
          href="/hr/attendance/new"
          className="inline-flex items-center gap-2 bg-hr-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-hr-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Saisir presence
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-hr-light rounded-xl">
            <Clock className="w-6 h-6 text-hr-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Employes total</p>
            <p className="text-2xl font-bold text-gray-900">{attendances.length}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Presents</p>
            <p className="text-2xl font-bold text-green-600">{presentCount}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <XCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Absents</p>
            <p className="text-2xl font-bold text-red-600">{absentCount}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-orange-50 rounded-xl">
            <AlertCircle className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Retards</p>
            <p className="text-2xl font-bold text-orange-600">{lateCount}</p>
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
            <input type="date" defaultValue="2025-02-22" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" />
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT">
              <option value="">Tous statuts</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Retard</option>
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
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Heure arrivee</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Heure depart</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Heures travaillees</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {attendances.map((a, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{a.employee}</td>
                  <td className="px-6 py-4 text-gray-600">{a.date}</td>
                  <td className="px-6 py-4 text-center font-mono text-gray-700">{a.arrival ?? '-'}</td>
                  <td className="px-6 py-4 text-center font-mono text-gray-700">{a.departure ?? '-'}</td>
                  <td className="px-6 py-4 text-center font-medium text-gray-900">
                    {a.hours > 0 ? `${a.hours.toFixed(2)} h` : '-'}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig[a.status].color}`}>
                      {statusConfig[a.status].label}
                    </span>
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
