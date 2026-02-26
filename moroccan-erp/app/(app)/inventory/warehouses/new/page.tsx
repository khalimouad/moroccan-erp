'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

export default function NewWarehousePage() {
  const router = useRouter()
  const [warehouse, setWarehouse] = useState({ code: '', name: '', address: '', city: '', capacity: 0, notes: '', active: true })
  const [saving, setSaving] = useState(false)

  const handleSubmit = async () => {
    if (!warehouse.code || !warehouse.name) return
    setSaving(true)
    await fetch('/api/inventory/warehouses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...warehouse, code: warehouse.code.toUpperCase() }),
    })
    setSaving(false)
    router.push('/inventory/warehouses')
  }

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/inventory/warehouses')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Nouveau magasin</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Code <span className="text-red-500">*</span></label>
            <Input value={warehouse.code}
              onChange={e => setWarehouse({ ...warehouse, code: e.target.value.toUpperCase().replace(/\s/g, '-') })}
              placeholder="Ex : MAG-01" className="font-mono uppercase" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Nom <span className="text-red-500">*</span></label>
            <Input value={warehouse.name} onChange={e => setWarehouse({ ...warehouse, name: e.target.value })}
              placeholder="Ex : Magasin Central" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Adresse</label>
          <Input value={warehouse.address} onChange={e => setWarehouse({ ...warehouse, address: e.target.value })}
            placeholder="Rue, Zone industrielle..." />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Ville</label>
            <Input value={warehouse.city} onChange={e => setWarehouse({ ...warehouse, city: e.target.value })}
              placeholder="Casablanca" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Capacité (unités)</label>
            <Input type="number" value={warehouse.capacity}
              onChange={e => setWarehouse({ ...warehouse, capacity: parseInt(e.target.value) || 0 })} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea value={warehouse.notes} onChange={e => setWarehouse({ ...warehouse, notes: e.target.value })}
            rows={3} placeholder="Informations complémentaires..."
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT/30 resize-none" />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/inventory/warehouses')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving || !warehouse.code || !warehouse.name}
          className="bg-inventory-DEFAULT hover:bg-inventory-dark">
          {saving ? 'Création...' : 'Créer le magasin'}
        </Button>
      </div>
    </div>
  )
}
