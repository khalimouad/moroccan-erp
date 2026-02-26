'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Textarea } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Users, Shield, Check, X } from 'lucide-react'

const PERMISSIONS = [
  { id: 'accounting_view', module: 'Comptabilité', name: 'Voir', description: 'Accès en lecture' },
  { id: 'accounting_edit', module: 'Comptabilité', name: 'Modifier', description: 'Créer/modifier des écritures' },
  { id: 'accounting_delete', module: 'Comptabilité', name: 'Supprimer', description: 'Supprimer des écritures' },
  { id: 'accounting_export', module: 'Comptabilité', name: 'Exporter', description: 'Exporter les données' },
  { id: 'sales_view', module: 'Ventes', name: 'Voir', description: 'Accès en lecture' },
  { id: 'sales_edit', module: 'Ventes', name: 'Modifier', description: 'Créer/modifier des commandes' },
  { id: 'sales_delete', module: 'Ventes', name: 'Supprimer', description: 'Supprimer des commandes' },
  { id: 'sales_validate', module: 'Ventes', name: 'Valider', description: 'Valider des documents' },
  { id: 'purchases_view', module: 'Achats', name: 'Voir', description: 'Accès en lecture' },
  { id: 'purchases_edit', module: 'Achats', name: 'Modifier', description: 'Créer/modifier des commandes' },
  { id: 'purchases_validate', module: 'Achats', name: 'Valider', description: 'Valider des commandes' },
  { id: 'inventory_view', module: 'Stock', name: 'Voir', description: 'Accès en lecture' },
  { id: 'inventory_edit', module: 'Stock', name: 'Modifier', description: 'Modifier le stock' },
  { id: 'inventory_movements', module: 'Stock', name: 'Mouvements', description: 'Créer des mouvements' },
  { id: 'invoicing_view', module: 'Facturation', name: 'Voir', description: 'Accès en lecture' },
  { id: 'invoicing_edit', module: 'Facturation', name: 'Modifier', description: 'Créer/modifier des factures' },
  { id: 'invoicing_validate', module: 'Facturation', name: 'Valider', description: 'Valider des factures' },
  { id: 'hr_view', module: 'RH', name: 'Voir', description: 'Accès en lecture' },
  { id: 'hr_edit', module: 'RH', name: 'Modifier', description: 'Gérer les employés' },
  { id: 'hr_payroll', module: 'RH', name: 'Paie', description: 'Accès à la paie' },
  { id: 'reports_view', module: 'Rapports', name: 'Voir', description: 'Accès en lecture' },
  { id: 'reports_export', module: 'Rapports', name: 'Exporter', description: 'Exporter les rapports' },
  { id: 'settings_view', module: 'Paramètres', name: 'Voir', description: 'Accès en lecture' },
  { id: 'settings_edit', module: 'Paramètres', name: 'Modifier', description: 'Modifier les paramètres' },
]

const PRESET_ROLES = [
  { 
    name: 'Administrateur', 
    permissions: PERMISSIONS.map(p => p.id),
    description: 'Accès complet à toutes les fonctionnalités'
  },
  { 
    name: 'Comptable', 
    permissions: PERMISSIONS.filter(p => p.module === 'Comptabilité' || p.module === 'Rapports').map(p => p.id),
    description: 'Gestion comptable et rapports financiers'
  },
  { 
    name: 'Commercial', 
    permissions: PERMISSIONS.filter(p => ['Ventes', 'Facturation', 'Stock'].includes(p.module)).map(p => p.id),
    description: 'Gestion des ventes et facturation'
  },
  { 
    name: 'Achats', 
    permissions: PERMISSIONS.filter(p => ['Achats', 'Stock'].includes(p.module)).map(p => p.id),
    description: 'Gestion des achats et fournisseurs'
  },
  { 
    name: 'RH', 
    permissions: PERMISSIONS.filter(p => p.module === 'RH').map(p => p.id),
    description: 'Gestion des ressources humaines'
  },
  { 
    name: 'Magasinier', 
    permissions: PERMISSIONS.filter(p => p.module === 'Stock' && ['Voir', 'Mouvements'].includes(p.name)).map(p => p.id),
    description: 'Gestion des mouvements de stock uniquement'
  },
]

export default function NewRolePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [role, setRole] = useState({ name: '', description: '', permissions: [] as string[] })
  
  const togglePermission = (permissionId: string) => {
    setRole(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permissionId)
        ? prev.permissions.filter(p => p !== permissionId)
        : [...prev.permissions, permissionId]
    }))
  }
  
  const toggleModule = (module: string) => {
    const modulePermissions = PERMISSIONS.filter(p => p.module === module).map(p => p.id)
    const hasAll = modulePermissions.every(p => role.permissions.includes(p))
    
    if (hasAll) {
      // Remove all from this module
      setRole(prev => ({
        ...prev,
        permissions: prev.permissions.filter(p => !modulePermissions.includes(p))
      }))
    } else {
      // Add all from this module
      setRole(prev => ({
        ...prev,
        permissions: Array.from(new Set([...prev.permissions, ...modulePermissions]))
      }))
    }
  }
  
  const applyPreset = (preset: typeof PRESET_ROLES[0]) => {
    setRole({
      name: preset.name,
      description: preset.description,
      permissions: preset.permissions,
    })
  }
  
  const handleSubmit = async () => {
    setLoading(true)
    try {
      console.log(role)
      router.push('/settings/roles')
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  
  // Group permissions by module
  const modules = Array.from(new Set(PERMISSIONS.map(p => p.module)))
  
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouveau Rôle</h1>
          <p className="text-gray-600 mt-1">Définir un rôle et ses permissions</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      {/* Role Info */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations du rôle</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Nom du rôle"
            value={role.name}
            onChange={(e) => setRole({...role, name: e.target.value})}
            placeholder="Ex: Comptable"
            required
          />
          <Input
            label="Description"
            value={role.description}
            onChange={(e) => setRole({...role, description: e.target.value})}
            placeholder="Description courte"
          />
        </div>
      </Card>
      
      {/* Presets */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Rôles prédéfinis</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {PRESET_ROLES.map(preset => (
            <button
              key={preset.name}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`p-3 rounded-lg border-2 text-left transition-all ${
                role.name === preset.name
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <p className="font-medium text-sm">{preset.name}</p>
            </button>
          ))}
        </div>
      </Card>
      
      {/* Permissions Matrix */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Permissions</h2>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-gray-500">
              {role.permissions.length} permission{role.permissions.length > 1 ? 's' : ''} sélectionnée{role.permissions.length > 1 ? 's' : ''}
            </span>
          </div>
        </div>
        
        <div className="space-y-4">
          {modules.map(module => {
            const modulePermissions = PERMISSIONS.filter(p => p.module === module)
            const allSelected = modulePermissions.every(p => role.permissions.includes(p.id))
            const someSelected = modulePermissions.some(p => role.permissions.includes(p.id))
            
            return (
              <div key={module} className="border border-gray-200 rounded-lg">
                {/* Module Header */}
                <div 
                  className="flex items-center justify-between p-4 bg-gray-50 cursor-pointer"
                  onClick={() => toggleModule(module)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                      allSelected ? 'bg-primary-500 border-primary-500' : someSelected ? 'border-primary-500' : 'border-gray-300'
                    }`}>
                      {allSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="font-medium text-gray-900">{module}</span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {modulePermissions.filter(p => role.permissions.includes(p.id)).length} / {modulePermissions.length}
                  </span>
                </div>
                
                {/* Permissions List */}
                <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {modulePermissions.map(permission => (
                    <label
                      key={permission.id}
                      className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
                        role.permissions.includes(permission.id) ? 'bg-primary-50' : 'hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={role.permissions.includes(permission.id)}
                        onChange={() => togglePermission(permission.id)}
                        className="w-4 h-4 text-primary-600 rounded"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{permission.name}</p>
                        <p className="text-xs text-gray-500">{permission.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Card>
      
      {/* Actions */}
      <Card>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
          <Button onClick={handleSubmit} loading={loading}>
            Créer le rôle
          </Button>
        </div>
      </Card>
    </div>
  )
}
