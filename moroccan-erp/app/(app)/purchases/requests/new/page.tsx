'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, Plus, Trash2, AlertTriangle } from 'lucide-react'

type RequestLine = { id: number; product_code: string; description: string; quantity: number; unit: string; estimated_price: number }

const URGENCY_CONFIG = {
  normal: { label: 'Normal', color: 'bg-gray-100 text-gray-600', icon: null },
  urgent: { label: 'Urgent', color: 'bg-amber-100 text-amber-700', icon: 'amber' },
  critique: { label: 'Critique', color: 'bg-red-100 text-red-700', icon: 'red' },
}

export default function NewPurchaseRequestPage() {
  const router = useRouter()
  const [request, setRequest] = useState({
    department: '', urgency: 'normal', needed_by: '', notes: '',
  })
  const [lines, setLines] = useState<RequestLine[]>([
    { id: 1, product_code: '', description: '', quantity: 1, unit: 'pce', estimated_price: 0 }
  ])
  const [saving, setSaving] = useState(false)

  const addLine = () => setLines(prev => [...prev, {
    id: Date.now(), product_code: '', description: '', quantity: 1, unit: 'pce', estimated_price: 0
  }])

  const removeLine = (id: number) => {
    if (lines.length === 1) return
    setLines(prev => prev.filter(l => l.id !== id))
  }

  const updateLine = (id: number, field: keyof RequestLine, value: string | number) => {
    setLines(prev => prev.map(l => l.id === id ? { ...l, [field]: value } : l))
  }

  const totalEstimated = lines.reduce((s, l) => s + l.quantity * l.estimated_price, 0)

  const handleSubmit = async () => {
    if (!request.department) return
    setSaving(true)
    await fetch('/api/purchases/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...request, lines, total_estimated: totalEstimated, status: 'pending' }),
    })
    setSaving(false)
    router.push('/purchases/requests')
  }

  const urgencyInfo = URGENCY_CONFIG[request.urgency as keyof typeof URGENCY_CONFIG]

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.push('/purchases/requests')} className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Nouvelle demande d'achat</h1>
      </div>

      {request.urgency === 'critique' && (
        <div className="flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>Urgence critique — cette demande sera traitée en priorité absolue.</span>
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <h2 className="font-medium text-gray-900">Informations</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Département <span className="text-red-500">*</span></label>
            <Input value={request.department} onChange={e => setRequest({ ...request, department: e.target.value })}
              placeholder="Ex : Production, RH..." />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Urgence</label>
            <Select value={request.urgency} onValueChange={v => setRequest({ ...request, urgency: v })}>
              <option value="normal">Normal</option>
              <option value="urgent">Urgent</option>
              <option value="critique">Critique</option>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Nécessaire avant le</label>
            <Input type="date" value={request.needed_by}
              onChange={e => setRequest({ ...request, needed_by: e.target.value })} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Notes / Justification</label>
          <textarea value={request.notes} onChange={e => setRequest({ ...request, notes: e.target.value })}
            rows={2} placeholder="Expliquer le besoin..."
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purchases-DEFAULT/30 resize-none" />
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <h2 className="font-medium text-gray-900">Articles demandés</h2>
          <div className="flex items-center gap-2">
            {request.urgency !== 'normal' && (
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${urgencyInfo.color}`}>{urgencyInfo.label}</span>
            )}
            <Button variant="outline" size="sm" onClick={addLine}>
              <Plus className="w-4 h-4 mr-1" /> Ajouter
            </Button>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600">Réf. article</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600">Description</th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600">Quantité</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600">Unité</th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600">Prix estim.</th>
              <th className="w-10 px-4 py-2.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {lines.map(line => (
              <tr key={line.id}>
                <td className="px-4 py-2">
                  <Input value={line.product_code} onChange={e => updateLine(line.id, 'product_code', e.target.value)}
                    placeholder="SKU ou laisser vide" className="font-mono text-xs w-28" />
                </td>
                <td className="px-4 py-2">
                  <Input value={line.description} onChange={e => updateLine(line.id, 'description', e.target.value)}
                    placeholder="Désignation complète" />
                </td>
                <td className="px-4 py-2 w-24">
                  <Input type="number" min="1" value={line.quantity}
                    onChange={e => updateLine(line.id, 'quantity', parseInt(e.target.value) || 0)}
                    className="text-right" />
                </td>
                <td className="px-4 py-2 w-28">
                  <Select value={line.unit} onValueChange={v => updateLine(line.id, 'unit', v)}>
                    <option value="pce">Pièce</option>
                    <option value="kg">Kg</option>
                    <option value="l">Litre</option>
                    <option value="m">Mètre</option>
                    <option value="boite">Boîte</option>
                    <option value="carton">Carton</option>
                  </Select>
                </td>
                <td className="px-4 py-2 w-32">
                  <Input type="number" step="0.01" value={line.estimated_price}
                    onChange={e => updateLine(line.id, 'estimated_price', parseFloat(e.target.value) || 0)}
                    className="text-right" placeholder="0.00" />
                </td>
                <td className="px-4 py-2">
                  <button onClick={() => removeLine(line.id)} disabled={lines.length === 1}
                    className="p-1 text-red-400 hover:text-red-600 rounded hover:bg-red-50 disabled:opacity-30">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-gray-200 bg-gray-50">
            <tr>
              <td colSpan={4} className="px-4 py-3 font-semibold text-gray-700">Total estimé</td>
              <td className="px-4 py-3 text-right font-bold text-gray-900">{totalEstimated.toLocaleString('fr-MA')} MAD</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/purchases/requests')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving || !request.department || lines.every(l => !l.description)}
          className="bg-purchases-DEFAULT hover:bg-purchases-dark">
          {saving ? 'Envoi...' : 'Soumettre la demande'}
        </Button>
      </div>
    </div>
  )
}
