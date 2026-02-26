'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

export default function NewFiscalYearPage() {
  const router = useRouter()
  const currentYear = new Date().getFullYear()
  const [fy, setFy] = useState({
    year: currentYear,
    start_date: `${currentYear}-01-01`,
    end_date: `${currentYear}-12-31`,
    opening_balance: 0,
    carry_forward: false,
  })
  const [saving, setSaving] = useState(false)

  const handleYearChange = (year: number) => {
    setFy({
      ...fy,
      year,
      start_date: `${year}-01-01`,
      end_date: `${year}-12-31`,
    })
  }

  const handleSubmit = async () => {
    setSaving(true)
    await fetch('/api/accounting/fiscal-years', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fy, status: 'open' }),
    })
    setSaving(false)
    router.push('/accounting/fiscal-years')
  }

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/accounting/fiscal-years')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Nouvel exercice fiscal</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Année</label>
          <Input
            type="number"
            value={fy.year}
            onChange={e => handleYearChange(parseInt(e.target.value) || currentYear)}
            min={2000}
            max={2099}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de début</label>
            <Input type="date" value={fy.start_date}
              onChange={e => setFy({ ...fy, start_date: e.target.value })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date de fin</label>
            <Input type="date" value={fy.end_date}
              onChange={e => setFy({ ...fy, end_date: e.target.value })} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Balance d'ouverture (MAD)</label>
          <Input type="number" value={fy.opening_balance}
            onChange={e => setFy({ ...fy, opening_balance: parseFloat(e.target.value) || 0 })} />
          <p className="text-xs text-gray-400">Solde reporté de l'exercice précédent.</p>
        </div>

        <div className="flex items-center gap-3">
          <input type="checkbox" id="carry_forward" checked={fy.carry_forward}
            onChange={e => setFy({ ...fy, carry_forward: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300" />
          <label htmlFor="carry_forward" className="text-sm text-gray-700">
            Reporter automatiquement les soldes de l'exercice précédent
          </label>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/accounting/fiscal-years')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Création...' : 'Créer l\'exercice'}
        </Button>
      </div>
    </div>
  )
}
