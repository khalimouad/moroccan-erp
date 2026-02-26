'use client'

import { useState } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, Search, Eye, Edit, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown, Users } from 'lucide-react'
import Link from 'next/link'

const EMPLOYEES = [
  { id: '1', employee_number: 'EMP-001', first_name: 'Mohammed', last_name: 'Alami', department: 'Direction', position: 'Directeur Général', hire_date: '2018-01-15', base_salary: 25000, active: true },
  { id: '2', employee_number: 'EMP-002', first_name: 'Fatima', last_name: 'Benali', department: 'Comptabilité', position: 'Chef Comptable', hire_date: '2019-03-01', base_salary: 15000, active: true },
  { id: '3', employee_number: 'EMP-003', first_name: 'Karim', last_name: 'Tazi', department: 'Commercial', position: 'Responsable Commercial', hire_date: '2020-06-15', base_salary: 12000, active: true },
  { id: '4', employee_number: 'EMP-004', first_name: 'Aicha', last_name: 'Idrissi', department: 'RH', position: 'Responsable RH', hire_date: '2021-09-01', base_salary: 11000, active: true },
  { id: '5', employee_number: 'EMP-005', first_name: 'Youssef', last_name: 'Mansouri', department: 'Logistique', position: 'Responsable Stock', hire_date: '2022-02-15', base_salary: 9000, active: true },
  { id: '6', employee_number: 'EMP-006', first_name: 'Sara', last_name: 'Chraibi', department: 'Commercial', position: 'Commercial', hire_date: '2023-04-01', base_salary: 7500, active: false },
]

const DEPARTMENTS = ['Direction', 'Comptabilité', 'Commercial', 'RH', 'Logistique', 'Production']

function SortIcon({ field, sortField, sortDir }: { field: string; sortField: string; sortDir: string }) {
  if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 ml-1 inline" />
  return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-gray-600 ml-1 inline" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600 ml-1 inline" />
}

function seniorityYears(hireDate: string) {
  return Math.floor((new Date().getTime() - new Date(hireDate).getTime()) / (1000 * 60 * 60 * 24 * 365))
}

export default function EmployeesPage() {
  const [selected, setSelected] = useState<string[]>([])
  const [sortField, setSortField] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [limit, setLimit] = useState(25)
  const [search, setSearch] = useState('')
  const [deptFilter, setDeptFilter] = useState('')
  const [activeFilter, setActiveFilter] = useState('')

  const toggleSort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = EMPLOYEES.filter(e =>
    (!search || `${e.first_name} ${e.last_name}`.toLowerCase().includes(search.toLowerCase()) || e.employee_number.includes(search)) &&
    (!deptFilter || e.department === deptFilter) &&
    (!activeFilter || String(e.active) === activeFilter)
  )

  const allSelected = filtered.length > 0 && filtered.every(e => selected.includes(e.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map(e => e.id)) }
  const toggleOne = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/hr" className="hover:text-gray-700">RH</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Employés</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Employés</h1>
          <p className="text-gray-600 mt-1">{EMPLOYEES.filter(e => e.active).length} actifs sur {EMPLOYEES.length}</p>
        </div>
        <Link href="/hr/employees/new" className="inline-flex items-center gap-2 bg-hr-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-hr-dark transition-colors">
          <Plus className="w-4 h-4" />Nouvel employé
        </Link>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-hr-light border border-hr-DEFAULT rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-hr-dark">{selected.length} sélectionné(s)</span>
          <button className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 ml-4"><Trash2 className="w-4 h-4" />Supprimer</button>
          <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-700"><Download className="w-4 h-4" />Exporter</button>
          <button className="ml-auto text-xs text-gray-500 hover:text-gray-700" onClick={() => setSelected([])}>Désélectionner</button>
        </div>
      )}

      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un employé..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-hr-DEFAULT" />
          </div>
          <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Tous départements</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={activeFilter} onChange={e => setActiveFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none">
            <option value="">Tous</option>
            <option value="true">Actifs</option>
            <option value="false">Inactifs</option>
          </select>
        </div>
      </Card>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2.5 w-8"><input type="checkbox" checked={allSelected} onChange={toggleAll} className="w-4 h-4 rounded border-gray-300 text-hr-DEFAULT" /></th>
                <th className="px-4 py-2.5 text-left group cursor-pointer select-none" onClick={() => toggleSort('name')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Employé<SortIcon field="name" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Département / Poste</th>
                <th className="px-4 py-2.5 text-left group cursor-pointer select-none" onClick={() => toggleSort('hire_date')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Embauche / Ancienneté<SortIcon field="hire_date" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-right group cursor-pointer select-none" onClick={() => toggleSort('base_salary')}>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Salaire<SortIcon field="base_salary" sortField={sortField} sortDir={sortDir} /></span>
                </th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                <th className="px-4 py-2.5 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((emp) => {
                const seniority = seniorityYears(emp.hire_date)
                return (
                  <tr key={emp.id} className="group hover:bg-gray-50">
                    <td className="px-4 py-2.5"><input type="checkbox" checked={selected.includes(emp.id)} onChange={() => toggleOne(emp.id)} className="w-4 h-4 rounded border-gray-300 text-hr-DEFAULT" /></td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-hr-light rounded-full flex items-center justify-center flex-shrink-0">
                          <Users className="w-4 h-4 text-hr-DEFAULT" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{emp.last_name} {emp.first_name}</p>
                          <p className="text-xs text-gray-400">{emp.employee_number}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <p className="text-sm text-gray-900">{emp.department}</p>
                      <p className="text-xs text-gray-400">{emp.position}</p>
                    </td>
                    <td className="px-4 py-2.5">
                      <p className="text-sm text-gray-900">{new Date(emp.hire_date).toLocaleDateString('fr-MA')}</p>
                      <p className="text-xs text-gray-400">{seniority} an{seniority > 1 ? 's' : ''} d'ancienneté</p>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <p className="text-sm font-medium text-gray-900">{emp.base_salary.toLocaleString('fr-MA')} MAD</p>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${emp.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {emp.active ? 'Actif' : 'Inactif'}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/hr/employees/${emp.id}`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Eye className="w-4 h-4" /></Link>
                        <Link href={`/hr/employees/${emp.id}/edit`} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Edit className="w-4 h-4" /></Link>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <p className="text-sm text-gray-500">{filtered.length} employé(s)</p>
            <select value={limit} onChange={e => setLimit(Number(e.target.value))} className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none">
              <option value={25}>25 / page</option>
              <option value={50}>50 / page</option>
              <option value={100}>100 / page</option>
            </select>
          </div>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 disabled:opacity-40" disabled>Précédent</button>
            <button className="px-3 py-1.5 bg-hr-DEFAULT text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Suivant</button>
          </div>
        </div>
      </Card>
    </div>
  )
}
