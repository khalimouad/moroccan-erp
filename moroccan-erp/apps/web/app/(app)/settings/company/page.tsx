'use client'

import { useState } from 'react'
import { Button, Input, Select, Textarea, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Building2, Upload, Save } from 'lucide-react'

const LEGAL_FORMS = [
  { value: 'SARL', label: 'SARL - Société à Responsabilité Limitée' },
  { value: 'SA', label: 'SA - Société Anonyme' },
  { value: 'SNC', label: 'SNC - Société en Nom Collectif' },
  { value: 'SP', label: 'Société en Participation' },
  { value: 'EI', label: 'EI - Entreprise Individuelle' },
  { value: 'AUTO', label: 'Auto-entrepreneur' },
]

const CITIES = [
  'Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Tanger', 'Agadir', 'Meknès',
  'Oujda', 'Kenitra', 'Tétouan', 'El Jadida', 'Safi',
].map(city => ({ value: city.toLowerCase(), label: city }))

const VAT_REGIMES = [
  { value: 'encaissement', label: 'TVA sur encaissement (Standard)' },
  { value: 'debit', label: 'TVA sur débit' },
]

const STOCK_METHODS = [
  { value: 'CMUP', label: 'CMUP - Coût Moyen Unitaire Pondéré (Recommandé)' },
  { value: 'FIFO', label: 'FIFO - Premier Entré Premier Sorti' },
]

export default function CompanySettingsPage() {
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)
  
  const [company, setCompany] = useState({
    // Legal
    name: 'Entreprise Demo SARL',
    legalName: 'Entreprise Demo Société à Responsabilité Limitée',
    legalForm: 'SARL',
    capital: 100000,
    ice: '001234567890123',
    rc: '12345',
    rcCity: 'casablanca',
    if: '12345678',
    patente: '12345678',
    cnss: '12345678',
    creationDate: '2020-01-15',
    
    // Address
    address: '123 Avenue Mohammed V',
    city: 'casablanca',
    postalCode: '20000',
    country: 'MA',
    
    // Contact
    phone: '+212 5 22 12 34 56',
    fax: '+212 5 22 12 34 57',
    email: 'contact@entreprise-demo.ma',
    website: 'https://www.entreprise-demo.ma',
    
    // Accounting
    currency: 'MAD',
    fiscalYearStart: '01-01',
    vatRegime: 'encaissement',
    stockMethod: 'CMUP',
    
    // Bank
    bankName: 'Attijariwafa Bank',
    bankAccount: '011 780 00001234567890 12',
    rib: '0117800000123456789012',
    
    // Document
    logo: null as File | null,
    invoiceFooter: 'MERCI DE VOTRE CONFIANCE\nRIB: 011 780 00001234567890 12\nTél: +212 5 22 12 34 56',
  })
  
  const updateField = (field: string, value: any) => {
    setCompany(prev => ({ ...prev, [field]: value }))
    setSaved(false)
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log(company)
      setSaved(true)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Paramètres entreprise</h1>
          <p className="text-gray-600 mt-1">Informations légales et configuration</p>
        </div>
        {saved && (
          <span className="flex items-center gap-2 text-green-600 text-sm">
            <Save className="w-4 h-4" />
            Modifications enregistrées
          </span>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Logo & Basic Info */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Logo & Identité</h2>
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border-2 border-dashed border-gray-300">
              {company.logo ? (
                <img src={URL.createObjectURL(company.logo)} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <Building2 className="w-10 h-10 text-gray-400" />
              )}
            </div>
            <div className="flex-1">
              <Button variant="outline" size="sm" type="button">
                <Upload className="w-4 h-4 mr-2" />
                Changer le logo
              </Button>
              <p className="text-xs text-gray-500 mt-2">
                Format: PNG, JPG. Taille max: 2MB. Recommandé: 200x80px
              </p>
            </div>
          </div>
        </Card>
        
        {/* Legal Information */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations légales</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Raison sociale"
              value={company.name}
              onChange={(e) => updateField('name', e.target.value)}
              required
            />
            <Input
              label="Dénomination légale"
              value={company.legalName}
              onChange={(e) => updateField('legalName', e.target.value)}
            />
            <Select
              label="Forme juridique"
              value={company.legalForm}
              onChange={(e) => updateField('legalForm', e.target.value)}
              options={LEGAL_FORMS}
            />
            <Input
              label="Capital social"
              type="number"
              value={company.capital}
              onChange={(e) => updateField('capital', parseFloat(e.target.value) || 0)}
              helperText="En MAD"
            />
            <Input
              label="ICE"
              value={company.ice}
              onChange={(e) => updateField('ice', e.target.value)}
              required
              maxLength={15}
              helperText="Identifiant Commun de l'Entreprise (15 chiffres)"
            />
            <div className="flex gap-2">
              <Input
                label="RC"
                value={company.rc}
                onChange={(e) => updateField('rc', e.target.value)}
                required
                className="flex-1"
              />
              <Select
                label="Ville RC"
                value={company.rcCity}
                onChange={(e) => updateField('rcCity', e.target.value)}
                options={CITIES}
                className="w-40"
              />
            </div>
            <Input
              label="IF (Identifiant Fiscal)"
              value={company.if}
              onChange={(e) => updateField('if', e.target.value)}
              required
            />
            <Input
              label="Patente"
              value={company.patente}
              onChange={(e) => updateField('patente', e.target.value)}
            />
            <Input
              label="CNSS"
              value={company.cnss}
              onChange={(e) => updateField('cnss', e.target.value)}
            />
            <DatePicker
              label="Date de création"
              value={company.creationDate}
              onChange={(e) => updateField('creationDate', e.target.value)}
            />
          </div>
        </Card>
        
        {/* Address */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Adresse</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Input
                label="Adresse"
                value={company.address}
                onChange={(e) => updateField('address', e.target.value)}
                required
              />
            </div>
            <Select
              label="Ville"
              value={company.city}
              onChange={(e) => updateField('city', e.target.value)}
              options={CITIES}
              required
            />
            <Input
              label="Code postal"
              value={company.postalCode}
              onChange={(e) => updateField('postalCode', e.target.value)}
              required
            />
          </div>
        </Card>
        
        {/* Contact */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Téléphone"
              value={company.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              required
            />
            <Input
              label="Fax"
              value={company.fax}
              onChange={(e) => updateField('fax', e.target.value)}
            />
            <Input
              label="Email"
              type="email"
              value={company.email}
              onChange={(e) => updateField('email', e.target.value)}
              required
            />
            <Input
              label="Site web"
              value={company.website}
              onChange={(e) => updateField('website', e.target.value)}
            />
          </div>
        </Card>
        
        {/* Accounting Settings */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Paramètres comptables</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Devise"
              value={company.currency}
              onChange={(e) => updateField('currency', e.target.value)}
              options={[{ value: 'MAD', label: 'MAD - Dirham marocain' }]}
            />
            <Input
              label="Début exercice fiscal"
              value={company.fiscalYearStart}
              onChange={(e) => updateField('fiscalYearStart', e.target.value)}
              helperText="Format: JJ-MM (ex: 01-01)"
            />
            <Select
              label="Régime TVA"
              value={company.vatRegime}
              onChange={(e) => updateField('vatRegime', e.target.value)}
              options={VAT_REGIMES}
            />
            <Select
              label="Méthode de valorisation du stock"
              value={company.stockMethod}
              onChange={(e) => updateField('stockMethod', e.target.value)}
              options={STOCK_METHODS}
            />
          </div>
        </Card>
        
        {/* Bank Details */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Coordonnées bancaires</h2>
          <p className="text-sm text-gray-500 mb-4">
            Ces informations apparaîtront sur vos factures.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Banque"
              value={company.bankName}
              onChange={(e) => updateField('bankName', e.target.value)}
            />
            <Input
              label="N° de compte"
              value={company.bankAccount}
              onChange={(e) => updateField('bankAccount', e.target.value)}
            />
            <Input
              label="RIB"
              value={company.rib}
              onChange={(e) => updateField('rib', e.target.value)}
              className="sm:col-span-2"
              helperText="24 chiffres"
            />
          </div>
        </Card>
        
        {/* Document Footer */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Pied de page documents</h2>
          <Textarea
            value={company.invoiceFooter}
            onChange={(e) => updateField('invoiceFooter', e.target.value)}
            placeholder="Texte à afficher en bas des factures..."
            rows={4}
            helperText="Apparaît en bas de toutes les factures et documents"
          />
        </Card>
        
        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button variant="outline" type="button">
            Annuler
          </Button>
          <Button type="submit" loading={loading}>
            Enregistrer les modifications
          </Button>
        </div>
      </form>
    </div>
  )
}
