'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui'
import { ArrowLeft, CheckCircle } from 'lucide-react'

type CountLine = { id: string; product_code: string; product_name: string; theoretical: number; counted: number; difference: number; unit: string }
type PhysicalCount = {
  id: string; reference: string; date: string; warehouse: string
  status: string; lines: CountLine[]; validated_by?: string; validated_at?: string
}

export default function PhysicalCountDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [count, setCount] = useState<PhysicalCount | null>(null)
  const [loading, setLoading] = useState(true)
  const [validating, setValidating] = useState(false)

  useEffect(() => {
    fetch(`/api/inventory/physical/${id}`)
      .then(r => r.json())
      .then(data => { setCount(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleValidate = async () => {
    if (!confirm('Valider cet inventaire ? Les ajustements de stock seront générés automatiquement.')) return
    setValidating(true)
    await fetch(`/api/inventory/physical/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'validated' }),
    })
    setValidating(false)
    router.push('/inventory/physical')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!count) return <div className="p-8 text-red-500">Inventaire introuvable.</div>

  const isInProgress = count.status === 'in_progress'

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/inventory/physical')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Inventaire {count.reference}</h1>
            <p className="text-sm text-gray-500">{count.warehouse} · {new Date(count.date).toLocaleDateString('fr-MA')}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${isInProgress ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
            {isInProgress ? 'En cours' : 'Validé'}
          </span>
          {isInProgress && (
            <Button onClick={handleValidate} disabled={validating} className="bg-inventory-DEFAULT hover:bg-inventory-dark">
              <CheckCircle className="w-4 h-4 mr-1" />
              {validating ? 'Validation...' : 'Valider l\'inventaire'}
            </Button>
          )}
        </div>
      </div>

      {count.validated_by && (
        <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2 text-sm text-green-700">
          Validé par {count.validated_by} le {count.validated_at ? new Date(count.validated_at).toLocaleDateString('fr-MA') : '—'}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-4 py-2.5 font-medium text-gray-600">Article</th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600">Théorique</th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600">Compté</th>
              <th className="text-right px-4 py-2.5 font-medium text-gray-600">Écart</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {(count.lines ?? []).map(line => (
              <tr key={line.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5">
                  <div className="font-mono text-xs text-gray-500">{line.product_code}</div>
                  <div className="text-gray-900">{line.product_name}</div>
                </td>
                <td className="px-4 py-2.5 text-right">{line.theoretical} {line.unit}</td>
                <td className="px-4 py-2.5 text-right">{line.counted} {line.unit}</td>
                <td className="px-4 py-2.5 text-right">
                  <span className={`font-medium ${line.difference === 0 ? 'text-gray-400' : line.difference > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {line.difference > 0 ? '+' : ''}{line.difference}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
