'use client'

import { useState } from 'react'
import { Button, Input, Select } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Hash, Edit2, RefreshCw } from 'lucide-react'

const RESET_OPTIONS = [
  { value: 'yearly', label: 'Annuel (recommence le 01/01)' },
  { value: 'monthly', label: 'Mensuel (recommence le 01 de chaque mois)' },
  { value: 'never', label: 'Jamais (numérotation continue)' },
]

interface NumberSequence {
  id: string
  name: string
  prefix: string
  current: number
  padding: number
  reset: string
  preview: string
}

export default function NumberingSettingsPage() {
  const [sequences, setSequences] = useState<NumberSequence[]>([
    { id: '1', name: 'Factures', prefix: 'FAC', current: 156, padding: 6, reset: 'yearly', preview: 'FAC-2026-000156' },
    { id: '2', name: 'Devis', prefix: 'DEV', current: 45, padding: 6, reset: 'yearly', preview: 'DEV-2026-000045' },
    { id: '3', name: 'BC Ventes', prefix: 'BC', current: 48, padding: 6, reset: 'yearly', preview: 'BC-2026-000048' },
    { id: '4', name: 'Bons de livraison', prefix: 'BL', current: 52, padding: 6, reset: 'yearly', preview: 'BL-2026-000052' },
    { id: '5', name: 'BC Achats', prefix: 'BCF', current: 32, padding: 6, reset: 'yearly', preview: 'BCF-2026-000032' },
    { id: '6', name: 'Bons de réception', prefix: 'BR', current: 28, padding: 6, reset: 'yearly', preview: 'BR-2026-000028' },
    { id: '7', name: 'Avoirs', prefix: 'AV', current: 12, padding: 6, reset: 'yearly', preview: 'AV-2026-000012' },
    { id: '8', name: 'Paiements', prefix: 'PAY', current: 125, padding: 6, reset: 'yearly', preview: 'PAY-2026-000125' },
    { id: '9', name: 'Écritures comptables', prefix: 'EC', current: 892, padding: 8, reset: 'yearly', preview: 'EC-2026-00000892' },
    { id: '10', name: 'Mouvements stock', prefix: 'MVT', current: 234, padding: 6, reset: 'yearly', preview: 'MVT-2026-000234' },
  ])
  
  const updateSequence = (id: string, field: string, value: any) => {
    setSequences(sequences.map(s => {
      if (s.id === id) {
        const updated = { ...s, [field]: value }
        // Update preview
        const year = new Date().getFullYear()
        const num = String(updated.current).padStart(updated.padding, '0')
        updated.preview = updated.reset === 'yearly' 
          ? `${updated.prefix}-${year}-${num}`
          : `${updated.prefix}-${num}`
        return updated
      }
      return s
    }))
  }
  
  const resetAll = () => {
    if (confirm('Réinitialiser tous les compteurs à 1 ?')) {
      setSequences(sequences.map(s => ({ ...s, current: 1, preview: s.preview.replace(/\d+$/, '1'.padStart(s.padding, '0')) })))
    }
  }
  
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Numérotation</h1>
          <p className="text-gray-600 mt-1">Configurer les séquences de documents</p>
        </div>
        <Button variant="outline" onClick={resetAll}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Réinitialiser tout
        </Button>
      </div>
      
      {/* Info */}
      <Card className="bg-blue-50 border-blue-200">
        <h3 className="font-medium text-blue-900 mb-2">💡 Format de numérotation</h3>
        <p className="text-sm text-blue-700">
          Format: <code className="bg-blue-100 px-1 rounded">PREFIXE-ANNEE-NUMERO</code>
          <br />
          Exemple: FAC-2026-000156
        </p>
      </Card>
      
      {/* Sequences Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Document</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Préfixe</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">N° actuel</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Longueur</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Réinitialisation</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Aperçu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sequences.map((seq) => (
                <tr key={seq.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{seq.name}</td>
                  <td className="px-4 py-3">
                    <input
                      type="text"
                      value={seq.prefix}
                      onChange={(e) => updateSequence(seq.id, 'prefix', e.target.value)}
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-sm font-mono"
                    />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <input
                      type="number"
                      min="1"
                      value={seq.current}
                      onChange={(e) => updateSequence(seq.id, 'current', parseInt(e.target.value) || 1)}
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-sm text-center"
                    />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <select
                      value={seq.padding}
                      onChange={(e) => updateSequence(seq.id, 'padding', parseInt(e.target.value))}
                      className="px-2 py-1 border border-gray-300 rounded text-sm"
                    >
                      <option value="4">4 chiffres</option>
                      <option value="5">5 chiffres</option>
                      <option value="6">6 chiffres</option>
                      <option value="7">7 chiffres</option>
                      <option value="8">8 chiffres</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={seq.reset}
                      onChange={(e) => updateSequence(seq.id, 'reset', e.target.value)}
                      className="px-2 py-1 border border-gray-300 rounded text-sm"
                    >
                      {RESET_OPTIONS.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{seq.preview}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      {/* Actions */}
      <Card>
        <div className="flex justify-end gap-3">
          <Button variant="outline">Annuler</Button>
          <Button>Enregistrer les modifications</Button>
        </div>
      </Card>
    </div>
  )
}
