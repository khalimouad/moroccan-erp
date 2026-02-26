'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, Package, BarChart3, Settings } from 'lucide-react'

type Product = {
  id: string; sku: string; name: string; name_ar: string; description: string
  category_id: string; unit: string; price_ht: number; tva_rate: number
  min_stock: number; active: boolean
  stock?: { warehouse: string; quantity: number }[] | number
  total_stock?: number
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [activeTab, setActiveTab] = useState('info')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.json())
      .then(data => { setProduct(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!product) return
    setSaving(true)
    await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    })
    setSaving(false)
    router.push('/inventory/products')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cet article ? Cette action est irréversible.')) return
    await fetch(`/api/products/${id}`, { method: 'DELETE' })
    router.push('/inventory/products')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!product) return <div className="p-8 text-red-500">Article introuvable.</div>

  const priceTTC = product.price_ht * (1 + product.tva_rate / 100)
  const totalStock = product.total_stock ?? (
    typeof product.stock === 'number' 
      ? product.stock 
      : product.stock?.reduce((s, w) => s + w.quantity, 0) ?? 0
  )
  const stockPct = Math.min(100, (totalStock / Math.max(product.min_stock * 3, 1)) * 100)

  const tabs = [
    { id: 'info', label: 'Informations', icon: Package },
    { id: 'stock', label: 'Stock', icon: BarChart3 },
    { id: 'settings', label: 'Paramètres', icon: Settings },
  ]

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/inventory/products')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{product.name}</h1>
            <p className="text-sm text-gray-500 font-mono">{product.sku}</p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      {/* Stock summary card */}
      <div className="bg-inventory-light border border-inventory-DEFAULT/20 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-sm text-gray-600">Stock total</p>
            <p className="text-2xl font-bold text-inventory-DEFAULT">{totalStock} {product.unit}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Seuil min.</p>
            <p className="text-lg font-semibold text-gray-700">{product.min_stock} {product.unit}</p>
          </div>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${totalStock < product.min_stock ? 'bg-red-500' : totalStock < product.min_stock * 1.5 ? 'bg-amber-400' : 'bg-inventory-DEFAULT'}`}
            style={{ width: `${stockPct}%` }}
          />
        </div>
      </div>

      <div className="border-b border-gray-200">
        <nav className="flex gap-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-inventory-DEFAULT text-inventory-DEFAULT'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'info' && (
        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Référence (SKU)</label>
            <Input value={product.sku} disabled className="font-mono bg-gray-50 text-gray-500" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Désignation (français)</label>
            <Input value={product.name} onChange={e => setProduct({ ...product, name: e.target.value })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Désignation (arabe)</label>
            <Input value={product.name_ar ?? ''} onChange={e => setProduct({ ...product, name_ar: e.target.value })}
              dir="rtl" className="text-right" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Description</label>
            <textarea value={product.description ?? ''} onChange={e => setProduct({ ...product, description: e.target.value })}
              rows={3} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-inventory-DEFAULT/30 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Unité</label>
              <Select value={product.unit} onValueChange={v => setProduct({ ...product, unit: v })}>
                <option value="pce">Pièce</option>
                <option value="kg">Kilogramme</option>
                <option value="l">Litre</option>
                <option value="m">Mètre</option>
                <option value="m2">m²</option>
                <option value="m3">m³</option>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Catégorie</label>
              <Input value={product.category_id ?? ''} onChange={e => setProduct({ ...product, category_id: e.target.value })} />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'stock' && (
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="font-medium text-gray-900 mb-4">Stock par magasin</h3>
            {Array.isArray(product.stock) && product.stock.length > 0 ? (
              <table className="w-full text-sm">
                <thead className="border-b border-gray-200">
                  <tr>
                    <th className="text-left py-2 font-medium text-gray-600">Magasin</th>
                    <th className="text-right py-2 font-medium text-gray-600">Quantité</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {product.stock.map((s, i) => (
                    <tr key={i}>
                      <td className="py-2.5 text-gray-900">{s.warehouse}</td>
                      <td className="py-2.5 text-right font-medium">{s.quantity} {product.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-sm text-gray-400 text-center py-4">
                {typeof product.stock === 'number' 
                  ? 'Stock total uniquement disponible' 
                  : 'Aucun stock enregistré'}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Seuil minimum</p>
              <Input type="number" value={product.min_stock}
                onChange={e => setProduct({ ...product, min_stock: parseInt(e.target.value) || 0 })} />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Prix HT (MAD)</label>
              <Input type="number" step="0.01" value={product.price_ht}
                onChange={e => setProduct({ ...product, price_ht: parseFloat(e.target.value) || 0 })} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Taux TVA (%)</label>
              <Select value={String(product.tva_rate)} onValueChange={v => setProduct({ ...product, tva_rate: parseFloat(v) })}>
                <option value="0">0%</option>
                <option value="7">7%</option>
                <option value="10">10%</option>
                <option value="14">14%</option>
                <option value="20">20%</option>
              </Select>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Prix TTC</span>
              <span className="font-semibold text-gray-900">{priceTTC.toFixed(2)} MAD</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" id="active" checked={product.active}
              onChange={e => setProduct({ ...product, active: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300" />
            <label htmlFor="active" className="text-sm text-gray-700">Article actif</label>
          </div>
        </div>
      )}

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/inventory/products')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving} className="bg-inventory-DEFAULT hover:bg-inventory-dark">
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
