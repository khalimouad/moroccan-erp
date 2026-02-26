'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Textarea, Checkbox } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Upload, Package, DollarSign, Tag } from 'lucide-react'

const UNITS = [
  { value: 'PCS', label: 'Pièces (PCS)' },
  { value: 'KG', label: 'Kilogrammes (KG)' },
  { value: 'M', label: 'Mètres (M)' },
  { value: 'M2', label: 'Mètres carrés (M²)' },
  { value: 'M3', label: 'Mètres cubes (M³)' },
  { value: 'L', label: 'Litres (L)' },
  { value: 'H', label: 'Heures (H)' },
  { value: 'SET', label: 'Lots (SET)' },
]

const VAT_RATES = [
  { value: '20', label: '20% - Taux normal' },
  { value: '14', label: '14% - Taux réduit' },
  { value: '10', label: '10% - Taux réduit' },
  { value: '7', label: '7% - Super réduit' },
  { value: '0', label: '0% - Exonéré' },
]

const VALUATION_METHODS = [
  { value: 'CMUP', label: 'CMUP - Coût Moyen Unitaire Pondéré (Recommandé)' },
  { value: 'FIFO', label: 'FIFO - Premier Entré Premier Sorti' },
]

// Mock categories
const CATEGORIES = [
  { value: 'elec', label: 'Électronique' },
  { value: 'fourniture', label: 'Fournitures de bureau' },
  { value: 'matiere', label: 'Matières premières' },
  { value: 'produit', label: 'Produits finis' },
  { value: 'emballage', label: 'Emballages' },
  { value: 'autre', label: 'Autres' },
]

export default function NewProductPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('general')
  
  const [product, setProduct] = useState({
    // General
    sku: '',
    barcode: '',
    name: '',
    nameAr: '',
    description: '',
    category: '',
    brand: '',
    
    // Unit & Packaging
    unit: 'PCS',
    weight: 0,
    volume: 0,
    packageSize: 1,
    
    // Pricing
    purchasePrice: 0,
    salePrice: 0,
    vatRate: '20',
    margin: 0,
    
    // Stock
    trackStock: true,
    minStock: 0,
    maxStock: 0,
    reorderPoint: 0,
    valuationMethod: 'CMUP',
    
    // Location
    defaultWarehouse: 'casa',
    defaultZone: '',
    defaultShelf: '',
    
    // Accounting
    stockAccount: '3111',
    saleAccount: '7111',
    purchaseAccount: '6111',
    
    // Status
    active: true,
  })
  
  const updateField = (field: string, value: any) => {
    setProduct(prev => ({ ...prev, [field]: value }))
  }
  
  // Calculate margin
  const calculateMargin = () => {
    if (product.purchasePrice > 0 && product.salePrice > 0) {
      const margin = ((product.salePrice - product.purchasePrice) / product.purchasePrice) * 100
      return margin.toFixed(1)
    }
    return '0'
  }
  
  const handleSubmit = async () => {
    setLoading(true)
    try {
      console.log(product)
      router.push('/inventory/products')
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  
  const tabs = [
    { id: 'general', label: 'Général', icon: Package },
    { id: 'pricing', label: 'Prix', icon: DollarSign },
    { id: 'stock', label: 'Stock', icon: Tag },
  ]
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouveau Produit</h1>
          <p className="text-gray-600 mt-1">Fiche produit</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-8">
          {tabs.map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-4 text-sm font-medium border-b-2 -mb-px transition-colors ${
                  activeTab === tab.id
                    ? 'border-inventory-DEFAULT text-inventory-DEFAULT'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </div>
      
      {/* General Tab */}
      {activeTab === 'general' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations générales</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="SKU / Référence"
                value={product.sku}
                onChange={(e) => updateField('sku', e.target.value)}
                placeholder="PRD-001"
                required
                helperText="Code unique du produit"
              />
              <Input
                label="Code-barres"
                value={product.barcode}
                onChange={(e) => updateField('barcode', e.target.value)}
                placeholder="6123456789012"
              />
              <Input
                label="Nom du produit"
                value={product.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Nom commercial"
                required
                className="sm:col-span-2"
              />
              <Input
                label="الاسم (AR)"
                value={product.nameAr}
                onChange={(e) => updateField('nameAr', e.target.value)}
                placeholder="Nom en arabe"
                className="text-right"
                dir="rtl"
              />
              <Select
                label="Catégorie"
                value={product.category}
                onChange={(e) => updateField('category', e.target.value)}
                options={[{ value: '', label: 'Sélectionner' }, ...CATEGORIES]}
              />
              <Input
                label="Marque"
                value={product.brand}
                onChange={(e) => updateField('brand', e.target.value)}
                placeholder="Optionnel"
              />
              <div className="sm:col-span-2">
                <Textarea
                  label="Description"
                  value={product.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Description du produit..."
                  rows={3}
                />
              </div>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Unité & Conditionnement</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Select
                label="Unité de vente"
                value={product.unit}
                onChange={(e) => updateField('unit', e.target.value)}
                options={UNITS}
              />
              <Input
                label="Poids unitaire"
                type="number"
                step="0.001"
                value={product.weight}
                onChange={(e) => updateField('weight', parseFloat(e.target.value) || 0)}
                placeholder="0"
                helperText="Kg"
              />
              <Input
                label="Volume unitaire"
                type="number"
                step="0.001"
                value={product.volume}
                onChange={(e) => updateField('volume', parseFloat(e.target.value) || 0)}
                placeholder="0"
                helperText="M³"
              />
              <Input
                label="Colisage"
                type="number"
                value={product.packageSize}
                onChange={(e) => updateField('packageSize', parseInt(e.target.value) || 1)}
                placeholder="1"
                helperText="Unités/colis"
              />
            </div>
          </Card>
        </div>
      )}
      
      {/* Pricing Tab */}
      {activeTab === 'pricing' && (
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Tarification</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Prix d'achat HT"
              type="number"
              step="0.01"
              value={product.purchasePrice}
              onChange={(e) => updateField('purchasePrice', parseFloat(e.target.value) || 0)}
              placeholder="0.00"
              helperText="Prix fournisseur"
            />
            <Input
              label="Prix de vente HT"
              type="number"
              step="0.01"
              value={product.salePrice}
              onChange={(e) => updateField('salePrice', parseFloat(e.target.value) || 0)}
              placeholder="0.00"
              helperText="Prix client"
              required
            />
            <Select
              label="Taux TVA"
              value={product.vatRate}
              onChange={(e) => updateField('vatRate', e.target.value)}
              options={VAT_RATES}
            />
            <Input
              label="Marge"
              value={`${calculateMargin()}%`}
              disabled
              helperText="Calculé automatiquement"
            />
          </div>
          
          {/* Price Preview */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-3">Aperçu des prix</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Prix d'achat TTC</p>
                <p className="font-bold text-lg">
                  {(product.purchasePrice * (1 + parseFloat(product.vatRate) / 100)).toLocaleString('fr-MA')} MAD
                </p>
              </div>
              <div>
                <p className="text-gray-500">Prix de vente TTC</p>
                <p className="font-bold text-lg text-inventory-DEFAULT">
                  {(product.salePrice * (1 + parseFloat(product.vatRate) / 100)).toLocaleString('fr-MA')} MAD
                </p>
              </div>
              <div>
                <p className="text-gray-500">TVA collectée</p>
                <p className="font-bold text-lg">
                  {(product.salePrice * parseFloat(product.vatRate) / 100).toLocaleString('fr-MA')} MAD
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}
      
      {/* Stock Tab */}
      {activeTab === 'stock' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Gestion du stock</h2>
            <div className="flex items-center gap-4 mb-4">
              <Checkbox
                label="Suivre le stock"
                checked={product.trackStock}
                onChange={(e) => updateField('trackStock', e.target.checked)}
              />
            </div>
            
            {product.trackStock && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Input
                  label="Stock minimum"
                  type="number"
                  value={product.minStock}
                  onChange={(e) => updateField('minStock', parseInt(e.target.value) || 0)}
                  placeholder="0"
                  helperText="Alerte rupture"
                />
                <Input
                  label="Stock maximum"
                  type="number"
                  value={product.maxStock}
                  onChange={(e) => updateField('maxStock', parseInt(e.target.value) || 0)}
                  placeholder="0"
                  helperText="Capacité max"
                />
                <Input
                  label="Point de commande"
                  type="number"
                  value={product.reorderPoint}
                  onChange={(e) => updateField('reorderPoint', parseInt(e.target.value) || 0)}
                  placeholder="0"
                  helperText="Réapprovisionnement"
                />
                <Select
                  label="Méthode de valorisation"
                  value={product.valuationMethod}
                  onChange={(e) => updateField('valuationMethod', e.target.value)}
                  options={VALUATION_METHODS}
                />
              </div>
            )}
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Emplacement par défaut</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Select
                label="Entrepôt"
                value={product.defaultWarehouse}
                onChange={(e) => updateField('defaultWarehouse', e.target.value)}
                options={[
                  { value: 'casa', label: 'Casablanca' },
                  { value: 'rabat', label: 'Rabat' },
                  { value: 'tanger', label: 'Tanger' },
                ]}
              />
              <Input
                label="Zone"
                value={product.defaultZone}
                onChange={(e) => updateField('defaultZone', e.target.value)}
                placeholder="A, B, C..."
              />
              <Input
                label="Étagère"
                value={product.defaultShelf}
                onChange={(e) => updateField('defaultShelf', e.target.value)}
                placeholder="01, 02..."
              />
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Comptes analytiques</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Compte stock"
                value={product.stockAccount}
                onChange={(e) => updateField('stockAccount', e.target.value)}
                placeholder="3111"
              />
              <Input
                label="Compte vente"
                value={product.saleAccount}
                onChange={(e) => updateField('saleAccount', e.target.value)}
                placeholder="7111"
              />
              <Input
                label="Compte achat"
                value={product.purchaseAccount}
                onChange={(e) => updateField('purchaseAccount', e.target.value)}
                placeholder="6111"
              />
            </div>
          </Card>
        </div>
      )}
      
      {/* Actions */}
      <Card>
        <div className="flex items-center justify-between">
          <Checkbox
            label="Produit actif"
            checked={product.active}
            onChange={(e) => updateField('active', e.target.checked)}
          />
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
            <Button onClick={handleSubmit} loading={loading}>
              Enregistrer le produit
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
