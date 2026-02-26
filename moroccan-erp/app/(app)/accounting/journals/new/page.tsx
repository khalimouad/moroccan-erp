'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

export default function NewJournalPage() {
  const router = useRouter()
  const [journal, setJournal] = useState({ code: '', name: '', type: 'general', active: true })
  const [saving, setSaving] = useState(false)

  const handleSubmit = async () => {
    if (!journal.code || !journal.name) return
    setSaving(true)
    await fetch('/api/accounting/journals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...journal, code: journal.code.toUpperCase() }),
    })
    setSaving(false)
    router.push('/accounting/journals')
  }

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/accounting/journals')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Nouveau journal</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Code journal <span className="text-red-500">*</span></label>
          <Input
            value={journal.code}
            onChange={e => setJournal({ ...journal, code: e.target.value.toUpperCase().replace(/\s/g, '') })}
            placeholder="Ex : VTE"
            className="font-mono uppercase"
            maxLength={6}
          />
          <p className="text-xs text-gray-400">3 à 6 caractères, majuscules uniquement.</p>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Libellé <span className="text-red-500">*</span></label>
          <Input value={journal.name} onChange={e => setJournal({ ...journal, name: e.target.value })}
            placeholder="Ex : Journal des ventes" />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Type</label>
          <Select value={journal.type} onValueChange={v => setJournal({ ...journal, type: v })}>
            <option value="general">Journal général</option>
            <option value="sales">Journal des ventes</option>
            <option value="purchases">Journal des achats</option>
            <option value="bank">Journal de banque</option>
            <option value="cash">Journal de caisse</option>
            <option value="od">Opérations diverses</option>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/accounting/journals')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving || !journal.code || !journal.name}>
          {saving ? 'Création...' : 'Créer le journal'}
        </Button>
      </div>
    </div>
  )
}
