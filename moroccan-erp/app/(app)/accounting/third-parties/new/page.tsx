'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Checkbox, Textarea } from '@/components/ui'
import { Card } from '@/components/dashboard'

const THIRD_PARTY_TYPES = [
  { value: 'customer', label: 'Client' },
  { value: 'supplier', label: 'Fournisseur' },
  { value: 'both', label: 'Client & Fournisseur' },
  { value: 'employee', label: 'Employé' },
  { value: 'other', label: 'Autre' },
]

const PAYMENT_TERMS = [
  { value: 'immediate', label: 'Comptant' },
  { value: '15', label: '15 jours' },
  { value: '30', label: '30 jours' },
  { value: '30end', label: '30 jours fin de mois' },
  { value: '45', label: '45 jours' },
  { value: '60', label: '60 jours' },
  { value: '60end', label: '60 jours fin de mois' },
  { value: '90', label: '90 jours' },
]

const VAT_REGIMES = [
  { value: 'encaissement', label: 'TVA sur encaissement (standard)' },
  { value: 'debit', label: 'TVA sur débit' },
  { value: 'exempt', label: 'Exonéré de TVA' },
]

const MOROCCAN_CITIES = [
  'Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Tanger', 'Agadir', 'Meknès', 'Oujda',
  'Kenitra', 'Tétouan', 'El Jadida', 'Safi', 'Mohammedia', 'Béni Mellal', 'Nador',
].map(city => ({ value: city.toLowerCase(), label: city }))

export default function NewThirdPartyPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [party, setParty] = useState({
    type: 'customer',
    code: '',
    name: '',
    legalName: '',
    ice: '',
    rc: '',
    if: '',
    patente: '',
    cnss: '',
    cin: '',
    
    address: '',
    city: '',
    postalCode: '',
    country: 'MA',
    phone: '',
    email: '',
    website: '',
    contactName: '',
    
    accountCode: '',
    paymentTerms: '30',
    creditLimit: 0,
    vatRegime: 'encaissement',
    vatExempt: false,
    discountRate: 0,
    
    bankName: '',
    rib: '',
    iban: '',
    
    notes: '',
    active: true,
  })
  
  const updateField = (field: string, value: any) => {
    setParty(prev => ({ ...prev, [field]: value }))
  }
  
  const handleSubmit = async () => {
    if (!party.name.trim()) {
      alert('Le nom est obligatoire')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/accounting/third-parties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(party),
      })
      if (!res.ok) {
        const { error } = await res.json()
        alert(error || 'Erreur lors de la création du tiers')
        return
      }
      router.push('/accounting/third-parties')
    } catch {
      alert('Erreur réseau, veuillez réessayer')
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouveau Tiers</h1>
          <p className="text-gray-600 mt-1">Client, Fournisseur ou autre</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      {/* Type Selection */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Type de tiers</h2>
        <Select
          value={party.type}
          onChange={(e) => updateField('type', e.target.value)}
          options={THIRD_PARTY_TYPES}
        />
      </Card>
      
      {/* Legal Information */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations légales</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Code"
            value={party.code}
            onChange={(e) => updateField('code', e.target.value)}
            placeholder="Auto ou manuel"
            helperText="Identifiant unique"
          />
          <Input
            label="Nom *"
            value={party.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Nom commercial"
            required
          />
          <Input
            label="Raison sociale"
            value={party.legalName}
            onChange={(e) => updateField('legalName', e.target.value)}
            placeholder="Dénomination légale"
          />
          <Input
            label="ICE"
            value={party.ice}
            onChange={(e) => updateField('ice', e.target.value)}
            placeholder="001234567890123"
            helperText="15 chiffres - Identifiant Commun de l'Entreprise"
          />
          <Input
            label="RC"
            value={party.rc}
            onChange={(e) => updateField('rc', e.target.value)}
            placeholder="Numéro Registre Commerce"
          />
          <Input
            label="IF"
            value={party.if}
            onChange={(e) => updateField('if', e.target.value)}
            placeholder="Identifiant Fiscal"
          />
          {(party.type === 'supplier' || party.type === 'both') && (
            <>
              <Input
                label="Patente"
                value={party.patente}
                onChange={(e) => updateField('patente', e.target.value)}
                placeholder="Patente"
              />
              <Input
                label="CNSS"
                value={party.cnss}
                onChange={(e) => updateField('cnss', e.target.value)}
                placeholder="Numéro CNSS employeur"
              />
            </>
          )}
          {(party.type === 'employee' || party.type === 'customer') && (
            <Input
              label="CIN"
              value={party.cin}
              onChange={(e) => updateField('cin', e.target.value)}
              placeholder="Carte d'Identité Nationale"
            />
          )}
        </div>
      </Card>
      
      {/* Contact Information */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Input
              label="Adresse"
              value={party.address}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="Rue, numéro, quartier..."
            />
          </div>
          <Select
            label="Ville"
            value={party.city}
            onChange={(e) => updateField('city', e.target.value)}
            options={[{ value: '', label: 'Sélectionner' }, ...MOROCCAN_CITIES]}
          />
          <Input
            label="Code postal"
            value={party.postalCode}
            onChange={(e) => updateField('postalCode', e.target.value)}
            placeholder="20000"
          />
          <Input
            label="Téléphone"
            value={party.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+212 5 XX XX XX XX"
          />
          <Input
            label="Email"
            type="email"
            value={party.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="contact@company.ma"
          />
          <Input
            label="Site web"
            value={party.website}
            onChange={(e) => updateField('website', e.target.value)}
            placeholder="https://www.company.ma"
          />
          <Input
            label="Contact"
            value={party.contactName}
            onChange={(e) => updateField('contactName', e.target.value)}
            placeholder="Nom de la personne de contact"
          />
        </div>
      </Card>
      
      {/* Accounting Settings */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Paramètres comptables</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Compte collectif"
            value={party.accountCode}
            onChange={(e) => updateField('accountCode', e.target.value)}
            placeholder="4111 - Clients"
            helperText="Compte auxiliaire"
          />
          <Select
            label="Conditions de paiement"
            value={party.paymentTerms}
            onChange={(e) => updateField('paymentTerms', e.target.value)}
            options={PAYMENT_TERMS}
          />
          <Input
            label="Limite de crédit"
            type="number"
            value={party.creditLimit}
            onChange={(e) => updateField('creditLimit', parseFloat(e.target.value) || 0)}
            placeholder="0"
            helperText="0 = illimité"
          />
          <Select
            label="Régime TVA"
            value={party.vatRegime}
            onChange={(e) => updateField('vatRegime', e.target.value)}
            options={VAT_REGIMES}
          />
          <div className="flex items-end pb-2">
            <Checkbox
              label="Exonéré de TVA"
              checked={party.vatExempt}
              onChange={(e) => updateField('vatExempt', e.target.checked)}
            />
          </div>
          <Input
            label="Taux de remise"
            type="number"
            min="0"
            max="100"
            value={party.discountRate}
            onChange={(e) => updateField('discountRate', parseFloat(e.target.value) || 0)}
            placeholder="0"
            helperText="% de remise par défaut"
          />
        </div>
      </Card>
      
      {/* Bank Information */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Banque (pour virements)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Nom banque"
            value={party.bankName}
            onChange={(e) => updateField('bankName', e.target.value)}
            placeholder="Attijariwafa Bank"
          />
          <Input
            label="RIB"
            value={party.rib}
            onChange={(e) => updateField('rib', e.target.value)}
            placeholder="011 780 00001234567890 12"
          />
        </div>
      </Card>
      
      {/* Notes */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
        <Textarea
          value={party.notes}
          onChange={(e) => updateField('notes', e.target.value)}
          placeholder="Remarques, conditions spéciales..."
          rows={3}
        />
      </Card>
      
      {/* Actions */}
      <Card>
        <div className="flex items-center justify-between">
          <Checkbox
            label="Tiers actif"
            checked={party.active}
            onChange={(e) => updateField('active', e.target.checked)}
          />
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
            <Button onClick={handleSubmit} loading={loading}>Enregistrer</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
