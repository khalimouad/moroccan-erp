'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

type Category = { id: string; name: string; description: string; parent_id: string | null; active: boolean }

export default function CategoryDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [category, setCategory] = useState<Category | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/inventory/categories/${id}`)
      .then(r => r.json())
      .then(data => { setCategory(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!category) return
    setSaving(true)
    await fetch(`/api/inventory/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(category),
    })
    setSaving(false)
    router.push('/inventory/categories')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cette catégorie ?')) return
    await fetch(`/api/inventory/categories/${id}`, { method: 'DELETE' })
    router.push('/inventory/categories')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!category) return <div className="p-8 text-red-500">Catégorie introuvable.</div>

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/inventory/categories')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">{category.name}</h1>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Nom de la catégorie</label>
          <Input value={category.name} onChange={e => setCategory({ ...category, name: e.target.value })} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Description</label>
          <textarea
            value={category.description ?? ''}
            onChange={e => setCategory({ ...category, description: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT/30 focus:border-inventory-DEFAULT resize-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Catégorie parente (ID)</label>
          <Input value={category.parent_id ?? ''}
            onChange={e => setCategory({ ...category, parent_id: e.target.value || null })}
            placeholder="Laisser vide pour catégorie racine" />
        </div>

        <div className="flex items-center gap-3">
          <input type="checkbox" id="active" checked={category.active}
            onChange={e => setCategory({ ...category, active: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300" />
          <label htmlFor="active" className="text-sm text-gray-700">Catégorie active</label>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/inventory/categories')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
