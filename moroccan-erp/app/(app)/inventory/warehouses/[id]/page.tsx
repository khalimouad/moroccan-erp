'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { ArrowLeft, Warehouse } from 'lucide-react'

type WarehouseData = {
  id: string; code: string; name: string; address: string; city: string
  capacity: number; active: boolean; notes?: string
}

export default function WarehouseDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [warehouse, setWarehouse] = useState<WarehouseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/inventory/warehouses/${id}`)
      .then(r => r.json())
      .then(data => { setWarehouse(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!warehouse) return
    setSaving(true)
    await fetch(`/api/inventory/warehouses/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(warehouse),
    })
    setSaving(false)
    router.push('/inventory/warehouses')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce magasin ? Cette action est irréversible.')) return
    await fetch(`/api/inventory/warehouses/${id}`, { method: 'DELETE' })
    router.push('/inventory/warehouses')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!warehouse) return <div className="p-8 text-red-500">Magasin introuvable.</div>

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/inventory/warehouses')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{warehouse.name}</h1>
            <p className="text-sm text-gray-500">{warehouse.code} · {warehouse.city}</p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      <div className="bg-inventory-light border border-inventory-DEFAULT/20 rounded-lg p-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">Capacité</p>
          <p className="text-2xl font-bold text-inventory-DEFAULT">{warehouse.capacity.toLocaleString('fr-MA')} unités</p>
        </div>
        <Warehouse className="w-8 h-8 text-inventory-DEFAULT/40" />
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Code magasin</label>
          <Input value={warehouse.code} disabled className="font-mono bg-gray-50 text-gray-500 uppercase" />
          <p className="text-xs text-gray-400">Le code ne peut pas être modifié.</p>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Nom</label>
          <Input value={warehouse.name} onChange={e => setWarehouse({ ...warehouse, name: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Adresse</label>
          <Input value={warehouse.address ?? ''} onChange={e => setWarehouse({ ...warehouse, address: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Ville</label>
          <Input value={warehouse.city ?? ''} onChange={e => setWarehouse({ ...warehouse, city: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Capacité (unités)</label>
          <Input type="number" value={warehouse.capacity}
            onChange={e => setWarehouse({ ...warehouse, capacity: parseInt(e.target.value) || 0 })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea
            value={warehouse.notes ?? ''}
            onChange={e => setWarehouse({ ...warehouse, notes: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT/30 focus:border-inventory-DEFAULT resize-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <input type="checkbox" id="active" checked={warehouse.active}
            onChange={e => setWarehouse({ ...warehouse, active: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300" />
          <label htmlFor="active" className="text-sm text-gray-700">Magasin actif</label>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/inventory/warehouses')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving} className="bg-inventory-DEFAULT hover:bg-inventory-dark">
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
