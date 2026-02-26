'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Input, Select } from '@/components/ui'
import { ArrowLeft, KeyRound, Shield } from 'lucide-react'

type User = {
  id: string; email: string; full_name: string; role_id: string; role_name: string
  active: boolean; last_login: string | null
}

const MODULES = ['accounting', 'inventory', 'hr', 'sales', 'invoicing', 'purchases', 'settings']
const PERMISSIONS = ['read', 'write', 'delete']

export default function UserDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [selectedPerms, setSelectedPerms] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [roles, setRoles] = useState<{ id: string; name: string }[]>([])

  useEffect(() => {
    Promise.all([
      fetch(`/api/settings/users/${id}`).then(r => r.json()),
      fetch('/api/settings/roles').then(r => r.json()),
    ]).then(([userData, rolesData]) => {
      setUser(userData)
      setRoles(rolesData.data ?? [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [id])

  const togglePerm = (perm: string) => {
    setSelectedPerms(prev =>
      prev.includes(perm) ? prev.filter(p => p !== perm) : [...prev, perm]
    )
  }

  const handleSubmit = async () => {
    if (!user) return
    setSaving(true)
    await fetch(`/api/settings/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...user, permissions: selectedPerms }),
    })
    setSaving(false)
    router.push('/settings/users')
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer cet utilisateur ? Cette action est irréversible.')) return
    await fetch(`/api/settings/users/${id}`, { method: 'DELETE' })
    router.push('/settings/users')
  }

  const handleResetPassword = async () => {
    alert('Un email de réinitialisation du mot de passe sera envoyé à ' + user?.email)
  }

  if (loading) return <div className="p-8 text-gray-500">Chargement...</div>
  if (!user) return <div className="p-8 text-red-500">Utilisateur introuvable.</div>

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/settings/users')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{user.full_name}</h1>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={handleDelete}>Supprimer</Button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
          <h2 className="font-medium text-gray-900">Informations</h2>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Nom complet</label>
            <Input value={user.full_name} onChange={e => setUser({ ...user, full_name: e.target.value })} />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input type="email" value={user.email} onChange={e => setUser({ ...user, email: e.target.value })} />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Rôle</label>
            <Select value={user.role_id} onValueChange={v => setUser({ ...user, role_id: v })}>
              {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </Select>
          </div>

          <div className="flex items-center gap-3">
            <input type="checkbox" id="active" checked={user.active}
              onChange={e => setUser({ ...user, active: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300" />
            <label htmlFor="active" className="text-sm text-gray-700">Compte actif</label>
          </div>

          {user.last_login && (
            <p className="text-xs text-gray-400">
              Dernière connexion : {new Date(user.last_login).toLocaleString('fr-MA')}
            </p>
          )}

          <Button variant="outline" size="sm" className="w-full" onClick={handleResetPassword}>
            <KeyRound className="w-4 h-4 mr-2" />
            Réinitialiser le mot de passe
          </Button>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-gray-500" />
            <h2 className="font-medium text-gray-900">Permissions spécifiques</h2>
          </div>
          <p className="text-xs text-gray-400">Ces permissions s'ajoutent à celles du rôle assigné.</p>

          <div className="space-y-3">
            {MODULES.map(module => (
              <div key={module}>
                <p className="text-xs font-medium text-gray-500 uppercase mb-1">{module}</p>
                <div className="flex gap-2">
                  {PERMISSIONS.map(perm => {
                    const key = `${module}.${perm}`
                    return (
                      <button
                        key={perm}
                        onClick={() => togglePerm(key)}
                        className={`text-xs px-2 py-1 rounded border transition-colors ${
                          selectedPerms.includes(key)
                            ? 'bg-gray-800 text-white border-gray-800'
                            : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        {perm}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/settings/users')}>Annuler</Button>
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
