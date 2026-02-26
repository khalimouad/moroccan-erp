'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Search, AlertCircle, CheckCircle, FileText } from 'lucide-react'

export default function JournalEntryNewPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [entry, setEntry] = useState({
    number: 'EC-2024-0001',
    date: new Date().toISOString().split('T')[0],
    journal: 'OD',
    reference: '',
    label: '',
  })
  
  const [lines, setLines] = useState([
    { id: '1', accountId: '', accountName: '', thirdPartyId: '', debit: 0, credit: 0, label: '' },
    { id: '2', accountId: '', accountName: '', thirdPartyId: '', debit: 0, credit: 0, label: '' },
  ])
  
  const updateLine = (id: string, field: string, value: any) => {
    setLines(lines.map(l => l.id === id ? { ...l, [field]: value } : l))
  }
  
  const addLine = () => {
    setLines([...lines, { id: Date.now().toString(), accountId: '', accountName: '', thirdPartyId: '', debit: 0, credit: 0, label: '' }])
  }
  
  const removeLine = (id: string) => {
    if (lines.length > 2) setLines(lines.filter(l => l.id !== id))
  }
  
  const totalDebit = lines.reduce((sum, l) => sum + l.debit, 0)
  const totalCredit = lines.reduce((sum, l) => sum + l.credit, 0)
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01
  
  const handleSubmit = async (status: 'draft' | 'post') => {
    if (!isBalanced && status === 'post') {
      alert('L\'écriture doit être équilibrée (Débit = Crédit)')
      return
    }
    setLoading(true)
    try {
      console.log({ entry, lines, status })
      router.push('/accounting/entries')
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouvelle Écriture</h1>
          <p className="text-gray-600 mt-1">Écriture comptable manuelle</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      {/* Entry Info */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations écriture</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <Input label="N° Pièce" value={entry.number} onChange={(e) => setEntry({...entry, number: e.target.value})} required />
          <DatePicker label="Date" value={entry.date} onChange={(e) => setEntry({...entry, date: e.target.value})} required />
          <Select 
            label="Journal" 
            value={entry.journal} 
            onChange={(e) => setEntry({...entry, journal: e.target.value})}
            options={[
              { value: 'ACH', label: 'ACH - Achats' },
              { value: 'VTE', label: 'VTE - Ventes' },
              { value: 'TRE', label: 'TRE - Trésorerie' },
              { value: 'OD', label: 'OD - Opérations Diverses' },
            ]}
          />
          <Input label="Référence" value={entry.reference} onChange={(e) => setEntry({...entry, reference: e.target.value})} placeholder="Optionnel" />
        </div>
        <div className="mt-4">
          <Input label="Libellé" value={entry.label} onChange={(e) => setEntry({...entry, label: e.target.value})} required placeholder="Description de l'écriture..." />
        </div>
      </Card>
      
      {/* Lines */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Lignes de l'écriture</h2>
          <Button variant="outline" size="sm" onClick={addLine}>+ Ajouter une ligne</Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
                <th className="text-left pb-2 w-32">N° Compte</th>
                <th className="text-left pb-2">Libellé compte</th>
                <th className="text-left pb-2 w-40">Tiers</th>
                <th className="text-left pb-2">Libellé ligne</th>
                <th className="text-right pb-2 w-28">Débit</th>
                <th className="text-right pb-2 w-28">Crédit</th>
                <th className="w-10"></th>
              </tr>
            </thead>
            <tbody>
              {lines.map((line) => (
                <tr key={line.id} className="border-b border-gray-100">
                  <td className="py-2 pr-2">
                    <input
                      type="text"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm font-mono"
                      placeholder="711100"
                      value={line.accountId}
                      onChange={(e) => updateLine(line.id, 'accountId', e.target.value)}
                    />
                  </td>
                  <td className="py-2 pr-2 text-sm text-gray-500">
                    Ventes de marchandises
                  </td>
                  <td className="py-2 pr-2">
                    <input
                      type="text"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
                      placeholder="Optionnel"
                      value={line.thirdPartyId}
                      onChange={(e) => updateLine(line.id, 'thirdPartyId', e.target.value)}
                    />
                  </td>
                  <td className="py-2 pr-2">
                    <input
                      type="text"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
                      value={line.label}
                      onChange={(e) => updateLine(line.id, 'label', e.target.value)}
                    />
                  </td>
                  <td className="py-2 px-1">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm text-right"
                      value={line.debit || ''}
                      onChange={(e) => updateLine(line.id, 'debit', parseFloat(e.target.value) || 0)}
                    />
                  </td>
                  <td className="py-2 px-1">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm text-right"
                      value={line.credit || ''}
                      onChange={(e) => updateLine(line.id, 'credit', parseFloat(e.target.value) || 0)}
                    />
                  </td>
                  <td className="py-2 pl-2">
                    <button className="text-gray-400 hover:text-red-500" onClick={() => removeLine(line.id)}>×</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Totals */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-end items-center gap-8">
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Débit</p>
                <p className="text-lg font-bold text-gray-900">{totalDebit.toLocaleString('fr-MA', {minimumFractionDigits: 2})}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Crédit</p>
                <p className="text-lg font-bold text-gray-900">{totalCredit.toLocaleString('fr-MA', {minimumFractionDigits: 2})}</p>
              </div>
              <div className="flex items-center gap-2">
                {isBalanced ? (
                  <span className="flex items-center gap-1 text-green-600 font-medium">
                    <CheckCircle className="w-5 h-5" /> Équilibré
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-red-600 font-medium">
                    <AlertCircle className="w-5 h-5" /> Différence: {(totalDebit - totalCredit).toLocaleString('fr-MA')}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>
      
      {/* Actions */}
      <Card>
        <div className="flex justify-between">
          <div className="text-sm text-gray-500">
            <p>⚠ Une écriture validée ne peut plus être modifiée.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => handleSubmit('draft')} loading={loading}>
              Enregistrer brouillon
            </Button>
            <Button onClick={() => handleSubmit('post')} loading={loading} disabled={!isBalanced}>
              Valider l'écriture
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
