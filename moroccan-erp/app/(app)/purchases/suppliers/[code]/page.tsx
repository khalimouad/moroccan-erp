'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'
import type { Supplier } from '@/types/entities'

export default function SupplierDetailPage() {
  const { code } = useParams()
  const router = useRouter()
  const [supplier, setSupplier] = useState<Supplier | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/suppliers/${code}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch supplier')
        return r.json()
      })
      .then(data => {
        setSupplier(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [code])

  const handleSubmit = async () => {
    if (!supplier) return
    setSaving(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/suppliers/${code}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(supplier),
      })
      
      if (!response.ok) throw new Error('Failed to save supplier')
      
      setSaving(false)
      router.push('/purchases/suppliers')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save')
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce fournisseur ?')) return
    
    try {
      const response = await fetch(`/api/suppliers/${code}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete supplier')
      router.push('/purchases/suppliers')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete')
    }
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (error && !supplier) return <div className="p-8 text-red-500">Erreur: {error}</div>
  if (!supplier) return <div className="p-8 text-red-500">Fournisseur introuvable.</div>

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/purchases/suppliers')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{supplier.name}</h1>
            <p className="text-sm text-gray-500">Code: {supplier.code}</p>
          </div>
        </div>
        <Button variant="danger" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Code</label>
            <Input 
              value={supplier.code} 
              disabled
              className="bg-gray-50"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Nom</label>
            <Input 
              value={supplier.name} 
              onChange={e => setSupplier({ ...supplier, name: e.target.value })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Raison sociale</label>
          <Input 
            value={supplier.legal_name ?? ''} 
            onChange={e => setSupplier({ ...supplier, legal_name: e.target.value || null })} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">ICE</label>
            <Input 
              value={supplier.ice ?? ''} 
              onChange={e => setSupplier({ ...supplier, ice: e.target.value || null })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Identifiant fiscal</label>
            <Input 
              value={supplier.tax_id ?? ''} 
              onChange={e => setSupplier({ ...supplier, tax_id: e.target.value || null })} 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input 
              type="email"
              value={supplier.email ?? ''} 
              onChange={e => setSupplier({ ...supplier, email: e.target.value || null })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Téléphone</label>
            <Input 
              type="tel"
              value={supplier.phone ?? ''} 
              onChange={e => setSupplier({ ...supplier, phone: e.target.value || null })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Adresse</label>
          <Input 
            value={supplier.address ?? ''} 
            onChange={e => setSupplier({ ...supplier, address: e.target.value || null })} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Ville</label>
            <Input 
              value={supplier.city ?? ''} 
              onChange={e => setSupplier({ ...supplier, city: e.target.value || null })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Pays</label>
            <Input 
              value={supplier.country} 
              onChange={e => setSupplier({ ...supplier, country: e.target.value })} 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Délai de paiement (jours)</label>
            <Input 
              type="number"
              value={supplier.payment_terms} 
              onChange={e => setSupplier({ ...supplier, payment_terms: parseInt(e.target.value) || 0 })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Limite de crédit</label>
            <Input 
              type="number"
              value={supplier.credit_limit ?? ''} 
              onChange={e => setSupplier({ ...supplier, credit_limit: e.target.value ? parseFloat(e.target.value) : null })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="flex items-center gap-2">
            <input 
              type="checkbox"
              checked={supplier.active}
              onChange={e => setSupplier({ ...supplier, active: e.target.checked })}
              className="w-4 h-4 text-purchases-DEFAULT border-gray-300 rounded focus:ring-purchases-DEFAULT/30"
            />
            <span className="text-sm font-medium text-gray-700">Actif</span>
          </label>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea 
            value={supplier.notes ?? ''} 
            onChange={e => setSupplier({ ...supplier, notes: e.target.value || null })}
            rows={3} 
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT/30 resize-none" 
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/purchases/suppliers')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
