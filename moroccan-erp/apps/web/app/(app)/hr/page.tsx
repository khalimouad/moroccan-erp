import { Card } from '@/components/dashboard'
import { Users, UserPlus, Calendar, DollarSign, Clock, FileText, TrendingUp, Briefcase } from 'lucide-react'
import Link from 'next/link'

export default function HROverview() {
  const stats = [
    { label: 'Employés actifs', value: '45', change: '+2', trend: 'up', icon: Users },
    { label: 'En congé aujourd\'hui', value: '3', change: '0', trend: 'neutral', icon: Calendar },
    { label: 'Masse salariale', value: '185,000 MAD', change: '+5%', trend: 'up', icon: DollarSign },
    { label: 'Taux de présence', value: '93%', change: '+2%', trend: 'up', icon: TrendingUp },
  ]

  const upcomingLeaves = [
    { employee: 'Fatima Zahra', department: 'Comptabilité', type: 'Congé annuel', from: '20/02/2024', to: '25/02/2024', status: 'approved' },
    { employee: 'Ahmed Benali', department: 'Ventes', type: 'Congé annuel', from: '22/02/2024', to: '28/02/2024', status: 'approved' },
    { employee: 'Sara Idrissi', department: 'Marketing', type: 'Maladie', from: '19/02/2024', to: '20/02/2024', status: 'approved' },
    { employee: 'Karim Tazi', department: 'IT', type: 'Congé exceptionnel', from: '21/02/2024', to: '21/02/2024', status: 'pending' },
  ]

  const recentEmployees = [
    { name: 'Youssef Amrani', position: 'Développeur Full Stack', department: 'IT', startDate: '01/02/2024', status: 'active' },
    { name: 'Leila Hakim', position: 'Comptable', department: 'Finance', startDate: '15/01/2024', status: 'active' },
    { name: 'Omar Berrada', position: 'Commercial', department: 'Ventes', startDate: '01/01/2024', status: 'active' },
  ]

  const payrollSummary = [
    { label: 'Salaire brut', value: '185,000 MAD' },
    { label: 'CNSS (patron)', value: '22,848 MAD' },
    { label: 'AMO (patron)', value: '7,881 MAD' },
    { label: 'CNSS (salarié)', value: '11,544 MAD' },
    { label: 'IR retenu', value: '12,350 MAD' },
    { label: 'Net à payer', value: '161,106 MAD' },
  ]

  const statusColors: Record<string, string> = {
    approved: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    rejected: 'bg-red-100 text-red-800',
    active: 'bg-green-100 text-green-800',
  }

  const statusLabels: Record<string, string> = {
    approved: 'Approuvé',
    pending: 'En attente',
    rejected: 'Refusé',
    active: 'Actif',
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ressources Humaines</h1>
          <p className="text-gray-600 mt-1">Gestion du personnel, paie et congés</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/hr/employees/new"
            className="inline-flex items-center gap-2 border border-hr-DEFAULT text-hr-DEFAULT px-4 py-2 rounded-lg font-medium hover:bg-hr-light transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            Nouvel employé
          </Link>
          <Link
            href="/hr/payroll/run"
            className="inline-flex items-center gap-2 bg-hr-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-hr-dark transition-colors"
          >
            <DollarSign className="w-4 h-4" />
            Lancer la paie
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-hr-light rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-hr-DEFAULT" />
                </div>
                <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-gray-500'}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-3">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </Card>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Leaves */}
        <Card className="lg:col-span-2 !p-0 overflow-hidden">
          <div className="flex justify-between items-center p-6 pb-4">
            <h3 className="text-lg font-semibold text-gray-900">Congés à venir</h3>
            <Link href="/hr/leaves" className="text-sm text-hr-DEFAULT hover:text-hr-dark font-medium">
              Voir tout →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Employé</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Période</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {upcomingLeaves.map((leave, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{leave.employee}</p>
                        <p className="text-xs text-gray-500">{leave.department}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{leave.type}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {leave.from} - {leave.to}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[leave.status]}`}>
                        {statusLabels[leave.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Payroll Summary */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Paie du mois</h3>
            <span className="text-sm text-gray-500">Février 2024</span>
          </div>
          <div className="space-y-3">
            {payrollSummary.map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <span className="text-sm text-gray-600">{item.label}</span>
                <span className={`text-sm font-medium ${item.label === 'Net à payer' ? 'text-hr-DEFAULT text-base' : 'text-gray-900'}`}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
          <Link
            href="/hr/payroll"
            className="block mt-4 text-center text-sm text-hr-DEFAULT hover:text-hr-dark font-medium"
          >
            Détails de la paie →
          </Link>
        </Card>
      </div>

      {/* Recent Employees & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Employees */}
        <Card className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Nouveaux employés</h3>
            <Link href="/hr/employees" className="text-sm text-hr-DEFAULT hover:text-hr-dark font-medium">
              Voir tout →
            </Link>
          </div>
          <div className="space-y-4">
            {recentEmployees.map((emp, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50 hover:bg-hr-light transition-colors">
                <div className="w-10 h-10 bg-hr-DEFAULT rounded-full flex items-center justify-center text-white font-medium">
                  {emp.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{emp.name}</p>
                  <p className="text-xs text-gray-500">{emp.position} • {emp.department}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Depuis le</p>
                  <p className="text-sm text-gray-700">{emp.startDate}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
          <div className="space-y-2">
            <Link href="/hr/employees" className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-hr-light transition-colors group">
              <Users className="w-5 h-5 text-gray-500 group-hover:text-hr-DEFAULT" />
              <span className="font-medium text-gray-700 group-hover:text-gray-900">Employés</span>
            </Link>
            <Link href="/hr/attendance" className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-hr-light transition-colors group">
              <Clock className="w-5 h-5 text-gray-500 group-hover:text-hr-DEFAULT" />
              <span className="font-medium text-gray-700 group-hover:text-gray-900">Présences</span>
            </Link>
            <Link href="/hr/leaves" className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-hr-light transition-colors group">
              <Calendar className="w-5 h-5 text-gray-500 group-hover:text-hr-DEFAULT" />
              <span className="font-medium text-gray-700 group-hover:text-gray-900">Congés</span>
            </Link>
            <Link href="/hr/payslips" className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-hr-light transition-colors group">
              <FileText className="w-5 h-5 text-gray-500 group-hover:text-hr-DEFAULT" />
              <span className="font-medium text-gray-700 group-hover:text-gray-900">Bulletins de paie</span>
            </Link>
            <Link href="/hr/social" className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-hr-light transition-colors group">
              <Briefcase className="w-5 h-5 text-gray-500 group-hover:text-hr-DEFAULT" />
              <span className="font-medium text-gray-700 group-hover:text-gray-900">CNSS / AMO</span>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
