'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, Plus, Trash2 } from 'lucide-react'

type Customer = { id: string; name: string }
type ReturnLine = { id: number; product_code: string; product_name: string; quantity: number; unit_price: number; reason: string }

export default function NewReturnPage() {
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>([])
  const [returnData, setReturnData] = useState({
    customer_id: '', order_ref: '', return_date: new Date().toISOString().split('T')[0], reason: '', notes: '',
  })
  const [lines, setLines] = useState<ReturnLine[]>([
    { id: 1, product_code: '', product_name: '', quantity: 1, unit_price: 0, reason: 'defective' }
  ])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/customers')
      .then(r => r.json())
      .then(data => setCustomers(data.data ?? []))
      .catch(() => {})
  }, [])

  const addLine = () => setLines(prev => [...prev, {
    id: Date.now(), product_code: '', product_name: '', quantity: 1, unit_price: 0, reason: 'defective'
  }])

  const removeLine = (id: number) => setLines(prev => prev.filter(l => l.id !== id))

  const updateLine = (id: number, field: keyof ReturnLine, value: string | number) => {
    setLines(prev => prev.map(l => l.id === id ? { ...l, [field]: value } : l))
  }

  const total = lines.reduce((s, l) => s + l.quantity * l.unit_price, 0)

  const handleSubmit = async () => {
    if (!returnData.customer_id) return
    setSaving(true)
    await fetch('/api/sales/returns', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...returnData, lines, total }),
    })
    setSaving(false)
    router.push('/sales/returns')
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/sales/returns')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Nouveau retour client</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <h2 className="font-medium text-gray-900">Informations générales</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Client <span className="text-red-500">*</span></label>
            <Select value={returnData.customer_id} onValueChange={v => setReturnData({ ...returnData, customer_id: v })}>
              <option value="">Sélectionner un client...</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Référence commande originale</label>
            <Input value={returnData.order_ref} onChange={e => setReturnData({ ...returnData, order_ref: e.target.value })}
              placeholder="CMD-2024-XXX" className="font-mono" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Date du retour</label>
            <Input type="date" value={returnData.return_date}
              onChange={e => setReturnData({ ...returnData, return_date: e.target.value })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Motif général</label>
            <Select value={returnData.reason} onValueChange={v => setReturnData({ ...returnData, reason: v })}>
              <option value="defective">Produit défectueux</option>
              <option value="wrong_product">Erreur de livraison</option>
              <option value="not_conforming">Non conforme à la commande</option>
              <option value="customer_request">Demande client</option>
            </Select>
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea value={returnData.notes} onChange={e => setReturnData({ ...returnData, notes: e.target.value })}
            rows={2} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sales-DEFAULT/30 resize-none" />
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <h2 className="font-medium text-gray-900">Articles retournés</h2>
          <Button variant="outline" size="sm" onClick={addLine}>
            <Plus className="w-4 h-4 mr-1" /> Ajouter une ligne
          </Button>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600">Référence</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600">Désignation</th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600">Qté</th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600">Prix unit.</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600">Motif</th>
              <th className="w-10 px-4 py-2.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {lines.map(line => (
              <tr key={line.id}>
                <td className="px-4 py-2">
                  <Input value={line.product_code} onChange={e => updateLine(line.id, 'product_code', e.target.value)}
                    placeholder="SKU" className="font-mono text-xs w-28" />
                </td>
                <td className="px-4 py-2">
                  <Input value={line.product_name} onChange={e => updateLine(line.id, 'product_name', e.target.value)}
                    placeholder="Désignation" />
                </td>
                <td className="px-4 py-2 w-24">
                  <Input type="number" value={line.quantity} onChange={e => updateLine(line.id, 'quantity', parseInt(e.target.value) || 0)}
                    className="text-right" min="1" />
                </td>
                <td className="px-4 py-2 w-32">
                  <Input type="number" value={line.unit_price} onChange={e => updateLine(line.id, 'unit_price', parseFloat(e.target.value) || 0)}
                    className="text-right" step="0.01" />
                </td>
                <td className="px-4 py-2">
                  <Select value={line.reason} onValueChange={v => updateLine(line.id, 'reason', v)}>
                    <option value="defective">Défectueux</option>
                    <option value="wrong_product">Erreur</option>
                    <option value="not_conforming">Non conforme</option>
                  </Select>
                </td>
                <td className="px-4 py-2">
                  <button onClick={() => removeLine(line.id)}
                    className="p-1 text-red-400 hover:text-red-600 rounded hover:bg-red-50">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-gray-200 bg-gray-50">
            <tr>
              <td colSpan={3} className="px-4 py-3 font-semibold text-gray-700">Total à rembourser</td>
              <td className="px-4 py-3 text-right font-bold text-lg text-gray-900">{total.toLocaleString('fr-MA')} MAD</td>
              <td colSpan={2} />
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/sales/returns')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving || !returnData.customer_id || lines.length === 0}
          className="bg-sales-DEFAULT hover:bg-sales-dark">
          {saving ? 'Création...' : 'Créer le retour'}
        </Button>
      </div>
    </div>
  )
}
