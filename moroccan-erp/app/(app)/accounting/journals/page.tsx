'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, BookOpen } from 'lucide-react'
import Link from 'next/link'

const TYPE_LABELS: Record<string, string> = {
  purchase: 'Achats',
  sales: 'Ventes',
  cash: 'Caisse',
  bank: 'Banque',
  general: 'Général',
  other: 'Divers',
}

const typeColors: Record<string, string> = {
  purchase: 'bg-red-100 text-red-800',
  sales: 'bg-green-100 text-green-800',
  cash: 'bg-blue-100 text-blue-800',
  bank: 'bg-cyan-100 text-cyan-800',
  general: 'bg-gray-100 text-gray-700',
  other: 'bg-gray-100 text-gray-700',
}

interface Journal {
  id: string
  code: string
  name: string
  type: string
}

export default function JournalsPage() {
  const [journals, setJournals] = useState<Journal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/accounting/journals')
      .then(r => r.json())
      .then(json => setJournals(json.data || []))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/accounting" className="hover:text-gray-700">Comptabilité</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Journaux</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Journaux comptables</h1>
          <p className="text-gray-600 mt-1">Gestion des journaux et saisie des écritures</p>
        </div>
        <Link
          href="/accounting/journals/new"
          className="inline-flex items-center gap-2 bg-accounting-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-accounting-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau journal
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-accounting-light rounded-xl">
            <BookOpen className="w-6 h-6 text-accounting-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Journaux actifs</p>
            <p className="text-2xl font-bold text-gray-900">{loading ? '—' : journals.length}</p>
          </div>
        </Card>
      </div>

      {/* Journals Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Code</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Nom</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">Chargement...</td>
                </tr>
              ) : journals.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">Aucun journal trouvé</td>
                </tr>
              ) : journals.map((journal) => (
                <tr key={journal.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-bold text-accounting-DEFAULT">{journal.code}</span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{journal.name}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${typeColors[journal.type] || 'bg-gray-100 text-gray-700'}`}>
                      {TYPE_LABELS[journal.type] || journal.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Link
                      href={`/accounting/entries?journal=${journal.code}`}
                      className="text-accounting-DEFAULT hover:underline text-sm font-medium"
                    >
                      Voir écritures
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
