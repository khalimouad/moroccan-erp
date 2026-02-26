'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui'
import { ArrowLeft, Printer } from 'lucide-react'

type Movement = {
  id: string; date: string; type: string; product_code: string; product_name: string
  quantity: number; unit: string; warehouse_from: string; warehouse_to: string
  reference: string; notes: string; created_by: string
}

const TYPE_LABELS: Record<string, { label: string; color: string }> = {
  in: { label: 'Entrée', color: 'bg-green-100 text-green-700' },
  out: { label: 'Sortie', color: 'bg-red-100 text-red-700' },
  transfer: { label: 'Transfert', color: 'bg-blue-100 text-blue-700' },
  adjustment: { label: 'Ajustement', color: 'bg-amber-100 text-amber-700' },
}

export default function MovementDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [movement, setMovement] = useState<Movement | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/inventory/movements/${id}`)
      .then(r => r.json())
      .then(data => { setMovement(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!movement) return <div className="p-8 text-red-500">Mouvement introuvable.</div>

  const typeInfo = TYPE_LABELS[movement.type] ?? { label: movement.type, color: 'bg-gray-100 text-gray-700' }

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/inventory/movements')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-gray-900">Mouvement #{movement.id}</h1>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeInfo.color}`}>{typeInfo.label}</span>
            </div>
            <p className="text-sm text-gray-500">{movement.reference}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer className="w-4 h-4 mr-1" /> Imprimer
        </Button>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2 text-sm text-amber-700">
        Les mouvements de stock sont en lecture seule — ils ne peuvent pas être modifiés.
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-4">
          <h2 className="font-medium text-gray-900">Informations</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Date</dt>
              <dd>{new Date(movement.date).toLocaleDateString('fr-MA')}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Type</dt>
              <dd><span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${typeInfo.color}`}>{typeInfo.label}</span></dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Référence</dt>
              <dd className="font-mono text-xs">{movement.reference}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Créé par</dt>
              <dd>{movement.created_by}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-4">
          <h2 className="font-medium text-gray-900">Article</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Référence</dt>
              <dd className="font-mono text-xs">{movement.product_code}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Désignation</dt>
              <dd className="text-right max-w-40">{movement.product_name}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Quantité</dt>
              <dd className="font-semibold">{movement.quantity} {movement.unit}</dd>
            </div>
            {movement.warehouse_from && (
              <div className="flex justify-between">
                <dt className="text-gray-500">Depuis</dt>
                <dd>{movement.warehouse_from}</dd>
              </div>
            )}
            {movement.warehouse_to && (
              <div className="flex justify-between">
                <dt className="text-gray-500">Vers</dt>
                <dd>{movement.warehouse_to}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {movement.notes && (
        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <h2 className="font-medium text-gray-900 mb-2">Notes</h2>
          <p className="text-sm text-gray-600">{movement.notes}</p>
        </div>
      )}

      <div className="flex justify-start">
        <Button variant="outline" onClick={() => router.push('/inventory/movements')}>Retour à la liste</Button>
      </div>
    </div>
  )
}
