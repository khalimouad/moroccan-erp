'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Textarea } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Tag, Folder } from 'lucide-react'

export default function NewCategoryPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [category, setCategory] = useState({
    name: '',
    nameAr: '',
    code: '',
    parent: '',
    description: '',
    stockAccount: '3111',
    saleAccount: '7111',
    purchaseAccount: '6111',
    active: true,
  })
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      console.log(category)
      router.push('/inventory/categories')
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouvelle Catégorie</h1>
          <p className="text-gray-600 mt-1">Catégorie de produits</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations</h2>
          <div className="space-y-4">
            <Input
              label="Nom"
              value={category.name}
              onChange={(e) => setCategory({...category, name: e.target.value})}
              required
              placeholder="Ex: Électronique"
            />
            <Input
              label="الاسم (AR)"
              value={category.nameAr}
              onChange={(e) => setCategory({...category, nameAr: e.target.value})}
              className="text-right"
              dir="rtl"
            />
            <Input
              label="Code"
              value={category.code}
              onChange={(e) => setCategory({...category, code: e.target.value})}
              placeholder="Ex: ELEC"
              helperText="Code court pour identifier la catégorie"
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Catégorie parent</label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg">
                <option value="">Aucune (catégorie principale)</option>
                <option value="1">Produits finis</option>
                <option value="2">Matières premières</option>
              </select>
            </div>
            <Textarea
              label="Description"
              value={category.description}
              onChange={(e) => setCategory({...category, description: e.target.value})}
              rows={2}
            />
          </div>
        </Card>
        
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Comptes par défaut</h2>
          <p className="text-sm text-gray-500 mb-4">
            Ces comptes seront utilisés par défaut pour les produits de cette catégorie.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Compte stock"
              value={category.stockAccount}
              onChange={(e) => setCategory({...category, stockAccount: e.target.value})}
            />
            <Input
              label="Compte vente"
              value={category.saleAccount}
              onChange={(e) => setCategory({...category, saleAccount: e.target.value})}
            />
            <Input
              label="Compte achat"
              value={category.purchaseAccount}
              onChange={(e) => setCategory({...category, purchaseAccount: e.target.value})}
            />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={category.active}
                onChange={(e) => setCategory({...category, active: e.target.checked})}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm font-medium text-gray-700">Catégorie active</span>
            </label>
            <div className="flex gap-3">
              <Button variant="outline" type="button" onClick={() => router.back()}>
                Annuler
              </Button>
              <Button type="submit" loading={loading}>
                Enregistrer
              </Button>
            </div>
          </div>
        </Card>
      </form>
    </div>
  )
}
