'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, User, Briefcase, CreditCard, FileText, History } from 'lucide-react'

type Employee = {
  id: string; employee_number: string; first_name: string; last_name: string
  email: string; phone: string; cin: string; gender: string
  date_of_birth: string; hire_date: string; department: string
  position: string; manager_id: string; gross_salary: number
  bank_name: string; rib: string; active: boolean
}

type Payslip = { id: string; period_month: number; period_year: number; net_salary: number; payment_status: string }
type Leave = { id: string; type: string; start_date: string; end_date: string; days: number; status: string }

const MONTHS = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc']

export default function EmployeeDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [payslips, setPayslips] = useState<Payslip[]>([])
  const [leaves, setLeaves] = useState<Leave[]>([])
  const [activeTab, setActiveTab] = useState('identity')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    Promise.all([
      fetch(`/api/employees/${id}`).then(r => r.json()),
      fetch(`/api/hr/payslips?employee_id=${id}`).then(r => r.json()).catch(() => ({ data: [] })),
      fetch(`/api/hr/leaves?employee_id=${id}`).then(r => r.json()).catch(() => ({ data: [] })),
    ]).then(([empData, payslipsData, leavesData]) => {
      setEmployee(empData)
      setPayslips(payslipsData.data ?? [])
      setLeaves(leavesData.data ?? [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!employee) return
    setSaving(true)
    await fetch(`/api/employees/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employee),
    })
    setSaving(false)
    router.push('/hr/employees')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cet employé ? Cette action est irréversible.')) return
    await fetch(`/api/employees/${id}`, { method: 'DELETE' })
    router.push('/hr/employees')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!employee) return <div className="p-8 text-red-500">Employé introuvable.</div>

  const tabs = [
    { id: 'identity', label: 'Identité', icon: User },
    { id: 'employment', label: 'Emploi', icon: Briefcase },
    { id: 'salary', label: 'Salaire', icon: CreditCard },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'history', label: 'Historique', icon: History },
  ]

  const seniority = Math.floor((Date.now() - new Date(employee.hire_date).getTime()) / (365.25 * 24 * 3600 * 1000))

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/hr/employees')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{employee.first_name} {employee.last_name}</h1>
            <p className="text-sm text-gray-500">{employee.employee_number} · {employee.position} · {seniority} an{seniority > 1 ? 's' : ''} d'ancienneté</p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      <div className="border-b border-gray-200">
        <nav className="flex gap-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-hr-DEFAULT text-hr-DEFAULT'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'identity' && (
        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Prénom</label>
              <Input value={employee.first_name} onChange={e => setEmployee({ ...employee, first_name: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Nom</label>
              <Input value={employee.last_name} onChange={e => setEmployee({ ...employee, last_name: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">CIN</label>
              <Input value={employee.cin ?? ''} onChange={e => setEmployee({ ...employee, cin: e.target.value })} className="font-mono" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Genre</label>
              <Select value={employee.gender ?? ''} onValueChange={v => setEmployee({ ...employee, gender: v })}>
                <option value="M">Masculin</option>
                <option value="F">Féminin</option>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Date de naissance</label>
              <Input type="date" value={employee.date_of_birth ?? ''} onChange={e => setEmployee({ ...employee, date_of_birth: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <Input type="email" value={employee.email ?? ''} onChange={e => setEmployee({ ...employee, email: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Téléphone</label>
              <Input value={employee.phone ?? ''} onChange={e => setEmployee({ ...employee, phone: e.target.value })} />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'employment' && (
        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Matricule</label>
            <Input value={employee.employee_number} disabled className="font-mono bg-gray-50 text-gray-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Département</label>
              <Input value={employee.department ?? ''} onChange={e => setEmployee({ ...employee, department: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Poste</label>
              <Input value={employee.position ?? ''} onChange={e => setEmployee({ ...employee, position: e.target.value })} />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date d'embauche</label>
            <Input type="date" value={employee.hire_date} onChange={e => setEmployee({ ...employee, hire_date: e.target.value })} />
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" id="active" checked={employee.active}
              onChange={e => setEmployee({ ...employee, active: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300" />
            <label htmlFor="active" className="text-sm text-gray-700">Employé actif</label>
          </div>
        </div>
      )}

      {activeTab === 'salary' && (
        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Salaire brut (MAD)</label>
            <Input type="number" value={employee.gross_salary ?? 0}
              onChange={e => setEmployee({ ...employee, gross_salary: parseFloat(e.target.value) || 0 })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Banque</label>
            <Input value={employee.bank_name ?? ''} onChange={e => setEmployee({ ...employee, bank_name: e.target.value })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">RIB</label>
            <Input value={employee.rib ?? ''} onChange={e => setEmployee({ ...employee, rib: e.target.value })} className="font-mono" />
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <p className="text-sm text-gray-400 text-center py-8">La gestion des documents sera disponible prochainement.</p>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200">
              <h3 className="font-medium text-gray-900 text-sm">Derniers bulletins de paie</h3>
            </div>
            {payslips.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">Aucun bulletin</p>
            ) : (
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100">
                  {payslips.slice(0, 6).map(p => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2.5 text-gray-600">{MONTHS[p.period_month - 1]} {p.period_year}</td>
                      <td className="px-4 py-2.5 text-right font-medium text-gray-900">{p.net_salary.toLocaleString('fr-MA')} MAD</td>
                      <td className="px-4 py-2.5 text-right">
                        <span className={`text-xs px-1.5 py-0.5 rounded-full ${p.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {p.payment_status === 'paid' ? 'Payé' : 'En attente'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200">
              <h3 className="font-medium text-gray-900 text-sm">Derniers congés</h3>
            </div>
            {leaves.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">Aucun congé</p>
            ) : (
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100">
                  {leaves.slice(0, 5).map(l => (
                    <tr key={l.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2.5 text-gray-600">{l.type}</td>
                      <td className="px-4 py-2.5 text-gray-500">{l.start_date} → {l.end_date}</td>
                      <td className="px-4 py-2.5 text-right">{l.days}j</td>
                      <td className="px-4 py-2.5 text-right">
                        <span className={`text-xs px-1.5 py-0.5 rounded-full ${l.status === 'approved' ? 'bg-green-100 text-green-700' : l.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {l.status === 'approved' ? 'Approuvé' : l.status === 'rejected' ? 'Refusé' : 'En attente'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {activeTab !== 'documents' && activeTab !== 'history' && (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => router.push('/hr/employees')}>Annuler</Button>
          <Button onClick={handleSubmit} disabled={saving} className="bg-hr-DEFAULT hover:bg-hr-dark">
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </Button>
        </div>
      )}
    </div>
  )
}
