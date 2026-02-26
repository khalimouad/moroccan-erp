'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { ArrowLeft } from 'lucide-react'

const PERMISSIONS = [
  { module: 'Comptabilité', key: 'accounting', items: ['accounting.read', 'accounting.write', 'accounting.delete', 'accounting.validate'] },
  { module: 'Inventaire', key: 'inventory', items: ['inventory.read', 'inventory.write', 'inventory.delete', 'inventory.adjust'] },
  { module: 'RH', key: 'hr', items: ['hr.read', 'hr.write', 'hr.delete', 'hr.payroll'] },
  { module: 'Ventes', key: 'sales', items: ['sales.read', 'sales.write', 'sales.delete', 'sales.validate'] },
  { module: 'Facturation', key: 'invoicing', items: ['invoicing.read', 'invoicing.write', 'invoicing.delete', 'invoicing.send'] },
  { module: 'Achats', key: 'purchases', items: ['purchases.read', 'purchases.write', 'purchases.delete', 'purchases.validate'] },
  { module: 'Paramètres', key: 'settings', items: ['settings.read', 'settings.write', 'settings.users'] },
]

type Role = { id: string; name: string; description: string; permissions: string[] }

export default function RoleDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [role, setRole] = useState<Role | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch(`/api/settings/roles/${id}`)
      .then(r => r.json())
      .then(data => { setRole(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const togglePermission = (perm: string) => {
    if (!role) return
    setRole(prev => {
      if (!prev) return prev
      const has = prev.permissions.includes(perm)
      return { ...prev, permissions: has ? prev.permissions.filter(p => p !== perm) : [...prev.permissions, perm] }
    })
  }

  const toggleModule = (items: string[]) => {
    if (!role) return
    const allSelected = items.every(p => role.permissions.includes(p))
    if (allSelected) {
      setRole({ ...role, permissions: role.permissions.filter(p => !items.includes(p)) })
    } else {
      setRole({ ...role, permissions: Array.from(new Set([...role.permissions, ...items])) })
    }
  }

  const handleSubmit = async () => {
    if (!role) return
    setSaving(true)
    await fetch(`/api/settings/roles/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(role),
    })
    setSaving(false)
    router.push('/settings/roles')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce rôle ? Les utilisateurs assignés perdront ce rôle.')) return
    await fetch(`/api/settings/roles/${id}`, { method: 'DELETE' })
    router.push('/settings/roles')
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!role) return <div className="p-8 text-red-500">Rôle introuvable.</div>

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/settings/roles')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">{role.name}</h1>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Nom du rôle</label>
          <Input value={role.name} onChange={e => setRole({ ...role, name: e.target.value })} />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Description</label>
          <Input value={role.description} onChange={e => setRole({ ...role, description: e.target.value })} />
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
        <h2 className="font-medium text-gray-900">Permissions</h2>
        <div className="space-y-5">
          {PERMISSIONS.map(({ module, items }) => {
            const allSelected = items.every(p => role.permissions.includes('*') || role.permissions.includes(p))
            return (
              <div key={module}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-700">{module}</p>
                  <button onClick={() => toggleModule(items)}
                    className="text-xs text-gray-400 hover:text-gray-600 underline">
                    {allSelected ? 'Tout décocher' : 'Tout cocher'}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map(perm => {
                    const label = perm.split('.')[1]
                    const selected = role.permissions.includes('*') || role.permissions.includes(perm)
                    return (
                      <button
                        key={perm}
                        onClick={() => togglePermission(perm)}
                        className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                          selected
                            ? 'bg-gray-900 text-white border-gray-900'
                            : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/settings/roles')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
