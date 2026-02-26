'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, DatePicker, Checkbox } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { User, Mail, Lock, Eye, EyeOff, Phone, Building2 } from 'lucide-react'

const ROLES = [
  { value: 'admin', label: 'Administrateur' },
  { value: 'accountant', label: 'Comptable' },
  { value: 'sales', label: 'Commercial' },
  { value: 'purchases', label: 'Achats' },
  { value: 'hr', label: 'Ressources Humaines' },
  { value: 'warehouse', label: 'Magasinier' },
  { value: 'viewer', label: 'Lecture seule' },
]

const DEPARTMENTS = [
  { value: 'admin', label: 'Administration' },
  { value: 'accounting', label: 'Comptabilité' },
  { value: 'sales', label: 'Ventes' },
  { value: 'purchases', label: 'Achats' },
  { value: 'logistics', label: 'Logistique' },
  { value: 'hr', label: 'RH' },
  { value: 'it', label: 'Informatique' },
]

export default function NewUserPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'viewer',
    department: '',
    sendInvite: true,
    active: true,
  })
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      console.log(user)
      router.push('/settings/users')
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
          <h1 className="text-2xl font-bold text-gray-900">Nouvel Utilisateur</h1>
          <p className="text-gray-600 mt-1">Créer un compte utilisateur</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Info */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations personnelles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Prénom"
              value={user.firstName}
              onChange={(e) => setUser({...user, firstName: e.target.value})}
              required
            />
            <Input
              label="Nom"
              value={user.lastName}
              onChange={(e) => setUser({...user, lastName: e.target.value})}
              required
            />
            <div className="relative">
              <Input
                label="Email"
                type="email"
                value={user.email}
                onChange={(e) => setUser({...user, email: e.target.value})}
                required
                placeholder="email@company.ma"
              />
              <Mail className="absolute right-3 top-9 w-4 h-4 text-gray-400" />
            </div>
            <Input
              label="Téléphone"
              value={user.phone}
              onChange={(e) => setUser({...user, phone: e.target.value})}
              placeholder="+212 6 XX XX XX XX"
            />
          </div>
        </Card>
        
        {/* Password */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Mot de passe</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <Input
                label="Mot de passe"
                type={showPassword ? 'text' : 'password'}
                value={user.password}
                onChange={(e) => setUser({...user, password: e.target.value})}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-9 text-gray-400"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <Input
              label="Confirmer"
              type="password"
              value={user.confirmPassword}
              onChange={(e) => setUser({...user, confirmPassword: e.target.value})}
              required
            />
          </div>
        </Card>
        
        {/* Access */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Droits d'accès</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Rôle"
              value={user.role}
              onChange={(e) => setUser({...user, role: e.target.value})}
              options={ROLES}
              required
            />
            <Select
              label="Département"
              value={user.department}
              onChange={(e) => setUser({...user, department: e.target.value})}
              options={[{ value: '', label: 'Sélectionner' }, ...DEPARTMENTS]}
            />
          </div>
          
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">Permissions du rôle: {ROLES.find(r => r.value === user.role)?.label}</h3>
            <div className="text-sm text-gray-600">
              {user.role === 'admin' && 'Accès complet à toutes les fonctionnalités.'}
              {user.role === 'accountant' && 'Comptabilité, rapports financiers, écritures.'}
              {user.role === 'sales' && 'Ventes, facturation, clients.'}
              {user.role === 'purchases' && 'Achats, fournisseurs, stock.'}
              {user.role === 'hr' && 'RH, paie, employés.'}
              {user.role === 'warehouse' && 'Stock, mouvements, inventaires.'}
              {user.role === 'viewer' && 'Lecture seule, pas de modification.'}
            </div>
          </div>
        </Card>
        
        {/* Options */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Options</h2>
          <div className="space-y-3">
            <Checkbox
              label="Envoyer une invitation par email"
              checked={user.sendInvite}
              onChange={(e) => setUser({...user, sendInvite: e.target.checked})}
            />
            <Checkbox
              label="Utilisateur actif"
              checked={user.active}
              onChange={(e) => setUser({...user, active: e.target.checked})}
            />
          </div>
        </Card>
        
        {/* Actions */}
        <Card>
          <div className="flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => router.back()}>
              Annuler
            </Button>
            <Button type="submit" loading={loading}>
              Créer l'utilisateur
            </Button>
          </div>
        </Card>
      </form>
    </div>
  )
}
