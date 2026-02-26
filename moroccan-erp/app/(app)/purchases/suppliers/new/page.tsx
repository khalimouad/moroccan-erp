'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

export default function NewSupplierPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    legal_name: '',
    ice: '',
    tax_id: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: 'Morocco',
    payment_terms: 30,
    credit_limit: '',
    active: true,
    notes: '',
  })

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!formData.code.trim()) {
      errors.code = 'Le code est requis'
    }
    
    if (!formData.name.trim()) {
      errors.name = 'Le nom est requis'
    }
    
    if (!formData.country.trim()) {
      errors.country = 'Le pays est requis'
    }
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Format d\'email invalide'
    }
    
    if (formData.payment_terms < 0) {
      errors.payment_terms = 'Le délai de paiement doit être positif'
    }
    
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async () => {
    if (!validateForm()) {
      setError('Veuillez corriger les erreurs dans le formulaire')
      return
    }
    
    setLoading(true)
    setError(null)
    
    try {
      const payload = {
        code: formData.code,
        name: formData.name,
        legal_name: formData.legal_name || null,
        ice: formData.ice || null,
        tax_id: formData.tax_id || null,
        email: formData.email || null,
        phone: formData.phone || null,
        address: formData.address || null,
        city: formData.city || null,
        country: formData.country,
        payment_terms: formData.payment_terms,
        credit_limit: formData.credit_limit ? parseFloat(formData.credit_limit) : null,
        active: formData.active,
        notes: formData.notes || null,
      }
      
      const response = await fetch('/api/suppliers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to create supplier')
      }
      
      const data = await response.json()
      router.push(`/purchases/suppliers/${data.code}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create supplier')
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/purchases/suppliers')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Nouveau fournisseur</h1>
          <p className="text-sm text-gray-500">Créer un nouveau fournisseur</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Code *</label>
            <Input 
              type="text" 
              value={formData.code} 
              onChange={e => setFormData({ ...formData, code: e.target.value })}
              placeholder="Ex: FOUR001"
            />
            {validationErrors.code && (
              <p className="text-xs text-red-600">{validationErrors.code}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Nom *</label>
            <Input 
              type="text" 
              value={formData.name} 
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ex: TechSupply SARL"
            />
            {validationErrors.name && (
              <p className="text-xs text-red-600">{validationErrors.name}</p>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Raison sociale</label>
          <Input 
            type="text" 
            value={formData.legal_name} 
            onChange={e => setFormData({ ...formData, legal_name: e.target.value })}
            placeholder="Raison sociale complète"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">ICE</label>
            <Input 
              type="text" 
              value={formData.ice} 
              onChange={e => setFormData({ ...formData, ice: e.target.value })}
              placeholder="Ex: 001234567000089"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Identifiant fiscal</label>
            <Input 
              type="text" 
              value={formData.tax_id} 
              onChange={e => setFormData({ ...formData, tax_id: e.target.value })}
              placeholder="Ex: IF-12345678"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input 
              type="email" 
              value={formData.email} 
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              placeholder="contact@example.com"
            />
            {validationErrors.email && (
              <p className="text-xs text-red-600">{validationErrors.email}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Téléphone</label>
            <Input 
              type="tel" 
              value={formData.phone} 
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+212 522 123 456"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Adresse</label>
          <Input 
            type="text" 
            value={formData.address} 
            onChange={e => setFormData({ ...formData, address: e.target.value })}
            placeholder="Adresse complète"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Ville</label>
            <Input 
              type="text" 
              value={formData.city} 
              onChange={e => setFormData({ ...formData, city: e.target.value })}
              placeholder="Ex: Casablanca"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Pays *</label>
            <Input 
              type="text" 
              value={formData.country} 
              onChange={e => setFormData({ ...formData, country: e.target.value })}
              placeholder="Ex: Morocco"
            />
            {validationErrors.country && (
              <p className="text-xs text-red-600">{validationErrors.country}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Délai de paiement (jours) *</label>
            <Input 
              type="number" 
              value={formData.payment_terms} 
              onChange={e => setFormData({ ...formData, payment_terms: parseInt(e.target.value) || 0 })}
              placeholder="30"
            />
            {validationErrors.payment_terms && (
              <p className="text-xs text-red-600">{validationErrors.payment_terms}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Limite de crédit</label>
            <Input 
              type="number" 
              value={formData.credit_limit} 
              onChange={e => setFormData({ ...formData, credit_limit: e.target.value })}
              placeholder="100000"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="flex items-center gap-2">
            <input 
              type="checkbox"
              checked={formData.active}
              onChange={e => setFormData({ ...formData, active: e.target.checked })}
              className="w-4 h-4 text-purchases-DEFAULT border-gray-300 rounded focus:ring-purchases-DEFAULT/30"
            />
            <span className="text-sm font-medium text-gray-700">Actif</span>
          </label>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea 
            value={formData.notes} 
            onChange={e => setFormData({ ...formData, notes: e.target.value })}
            rows={3} 
            placeholder="Notes optionnelles..."
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT/30 resize-none" 
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/purchases/suppliers')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Création...' : 'Créer'}
        </Button>
      </div>
    </div>
  )
}
