'use client'

import { useState } from 'react'
import { Button, Input, Checkbox } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Calendar, Plus, Trash2, Edit2 } from 'lucide-react'

interface PaymentTerm {
  id: string
  code: string
  name: string
  days: number
  endOfMonth: boolean
  active: boolean
}

export default function PaymentTermsSettingsPage() {
  const [terms, setTerms] = useState<PaymentTerm[]>([
    { id: '1', code: 'IMM', name: 'Comptant', days: 0, endOfMonth: false, active: true },
    { id: '2', code: 'NET15', name: '15 jours', days: 15, endOfMonth: false, active: true },
    { id: '3', code: 'NET30', name: '30 jours', days: 30, endOfMonth: false, active: true },
    { id: '4', code: 'NET30FM', name: '30 jours fin de mois', days: 30, endOfMonth: true, active: true },
    { id: '5', code: 'NET45', name: '45 jours', days: 45, endOfMonth: false, active: true },
    { id: '6', code: 'NET60', name: '60 jours', days: 60, endOfMonth: false, active: true },
    { id: '7', code: 'NET60FM', name: '60 jours fin de mois', days: 60, endOfMonth: true, active: true },
    { id: '8', code: 'NET90', name: '90 jours', days: 90, endOfMonth: false, active: true },
  ])
  
  const [editing, setEditing] = useState<string | null>(null)
  const [newTerm, setNewTerm] = useState({ code: '', name: '', days: 0, endOfMonth: false })
  
  const addTerm = () => {
    if (newTerm.code && newTerm.name) {
      setTerms([...terms, {
        id: Date.now().toString(),
        ...newTerm,
        active: true,
      }])
      setNewTerm({ code: '', name: '', days: 0, endOfMonth: false })
    }
  }
  
  const removeTerm = (id: string) => {
    setTerms(terms.filter(t => t.id !== id))
  }
  
  const toggleActive = (id: string) => {
    setTerms(terms.map(t => t.id === id ? { ...t, active: !t.active } : t))
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Conditions de paiement</h1>
          <p className="text-gray-600 mt-1">Configurer les échéances</p>
        </div>
      </div>
      
      {/* Add New */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Ajouter une condition</h2>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          <Input
            placeholder="Code"
            value={newTerm.code}
            onChange={(e) => setNewTerm({...newTerm, code: e.target.value})}
            className="sm:col-span-1"
          />
          <Input
            placeholder="Libellé"
            value={newTerm.name}
            onChange={(e) => setNewTerm({...newTerm, name: e.target.value})}
            className="sm:col-span-2"
          />
          <Input
            type="number"
            placeholder="Jours"
            value={newTerm.days}
            onChange={(e) => setNewTerm({...newTerm, days: parseInt(e.target.value) || 0})}
          />
          <div className="flex items-end gap-2">
            <Checkbox
              label="FM"
              checked={newTerm.endOfMonth}
              onChange={(e) => setNewTerm({...newTerm, endOfMonth: e.target.checked})}
            />
            <Button onClick={addTerm}><Plus className="w-4 h-4" /></Button>
          </div>
        </div>
      </Card>
      
      {/* List */}
      <Card className="!p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Code</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Libellé</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Jours</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">FM</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {terms.map((term) => (
              <tr key={term.id} className={`hover:bg-gray-50 ${!term.active ? 'bg-gray-100' : ''}`}>
                <td className="px-6 py-3 font-mono text-sm">{term.code}</td>
                <td className="px-6 py-3">{term.name}</td>
                <td className="px-6 py-3 text-center">{term.days}</td>
                <td className="px-6 py-3 text-center">{term.endOfMonth ? '✓' : '-'}</td>
                <td className="px-6 py-3 text-center">
                  <button
                    onClick={() => toggleActive(term.id)}
                    className={`px-2 py-0.5 rounded text-xs ${term.active ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}
                  >
                    {term.active ? 'Actif' : 'Inactif'}
                  </button>
                </td>
                <td className="px-6 py-3 text-right">
                  <button className="p-1 text-gray-400 hover:text-blue-600 mr-1">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-red-600" onClick={() => removeTerm(term.id)}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      
      {/* Info */}
      <Card className="bg-blue-50 border-blue-200">
        <h3 className="font-medium text-blue-900 mb-2">💡 Fin de mois (FM)</h3>
        <p className="text-sm text-blue-700">
          Si activé, l'échéance sera calculée à partir de la fin du mois de la facture.
          <br />
          Exemple: Facture du 15/01, 30 jours FM → Échéance: 28/02
        </p>
      </Card>
    </div>
  )
}
