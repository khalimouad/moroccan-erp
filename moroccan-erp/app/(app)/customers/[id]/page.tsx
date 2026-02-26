'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'
import type { Customer } from '@/types/entities'

export default function CustomerDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/customers/${id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch customer')
        return r.json()
      })
      .then(data => {
        setCustomer(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  const handleSubmit = async () => {
    if (!customer) return
    setSaving(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/customers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customer),
      })
      
      if (!response.ok) throw new Error('Failed to save customer')
      
      setSaving(false)
      router.push('/customers')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save')
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce client ?')) return
    
    try {
      const response = await fetch(`/api/customers/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete customer')
      router.push('/customers')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete')
    }
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (error && !customer) return <div className="p-8 text-red-500">Erreur: {error}</div>
  if (!customer) return <div className="p-8 text-red-500">Client introuvable.</div>

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/customers')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{customer.name}</h1>
            <p className="text-sm text-gray-500">Code: {customer.code}</p>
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
              value={customer.code} 
              disabled
              className="bg-gray-50"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Nom</label>
            <Input 
              value={customer.name} 
              onChange={e => setCustomer({ ...customer, name: e.target.value })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Raison sociale</label>
          <Input 
            value={customer.legal_name ?? ''} 
            onChange={e => setCustomer({ ...customer, legal_name: e.target.value || null })} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">ICE</label>
            <Input 
              value={customer.ice ?? ''} 
              onChange={e => setCustomer({ ...customer, ice: e.target.value || null })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Identifiant fiscal</label>
            <Input 
              value={customer.tax_id ?? ''} 
              onChange={e => setCustomer({ ...customer, tax_id: e.target.value || null })} 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input 
              type="email"
              value={customer.email ?? ''} 
              onChange={e => setCustomer({ ...customer, email: e.target.value || null })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Téléphone</label>
            <Input 
              type="tel"
              value={customer.phone ?? ''} 
              onChange={e => setCustomer({ ...customer, phone: e.target.value || null })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Adresse</label>
          <Input 
            value={customer.address ?? ''} 
            onChange={e => setCustomer({ ...customer, address: e.target.value || null })} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Ville</label>
            <Input 
              value={customer.city ?? ''} 
              onChange={e => setCustomer({ ...customer, city: e.target.value || null })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Pays</label>
            <Input 
              value={customer.country} 
              onChange={e => setCustomer({ ...customer, country: e.target.value })} 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Délai de paiement (jours)</label>
            <Input 
              type="number"
              value={customer.payment_terms} 
              onChange={e => setCustomer({ ...customer, payment_terms: parseInt(e.target.value) || 0 })} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Limite de crédit</label>
            <Input 
              type="number"
              value={customer.credit_limit ?? ''} 
              onChange={e => setCustomer({ ...customer, credit_limit: e.target.value ? parseFloat(e.target.value) : null })} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="flex items-center gap-2">
            <input 
              type="checkbox"
              checked={customer.active}
              onChange={e => setCustomer({ ...customer, active: e.target.checked })}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-600/30"
            />
            <span className="text-sm font-medium text-gray-700">Actif</span>
          </label>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea 
            value={customer.notes ?? ''} 
            onChange={e => setCustomer({ ...customer, notes: e.target.value || null })}
            rows={3} 
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/30 resize-none" 
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/customers')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
