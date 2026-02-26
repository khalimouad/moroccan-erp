'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Textarea, DatePicker, Checkbox } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Upload, User } from 'lucide-react'

const FAMILY_SITUATIONS = [
  { value: 'single', label: 'Célibataire' },
  { value: 'married', label: 'Marié(e)' },
  { value: 'divorced', label: 'Divorcé(e)' },
  { value: 'widowed', label: 'Veuf/Veuve' },
]

const CONTRACT_TYPES = [
  { value: 'CDI', label: 'CDI - Contrat à durée indéterminée' },
  { value: 'CDD', label: 'CDD - Contrat à durée déterminée' },
  { value: 'internship', label: 'Stage' },
  { value: 'temporary', label: 'Intérim' },
  { value: 'part_time', label: 'Temps partiel' },
]

const DEPARTMENTS = [
  { value: 'admin', label: 'Administration' },
  { value: 'accounting', label: 'Comptabilité' },
  { value: 'sales', label: 'Ventes' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'it', label: 'Informatique' },
  { value: 'hr', label: 'Ressources Humaines' },
  { value: 'logistics', label: 'Logistique' },
  { value: 'production', label: 'Production' },
]

const BANKS = [
  { value: 'attijari', label: 'Attijariwafa Bank' },
  { value: 'bmce', label: 'BMCE Bank' },
  { value: 'bmci', label: 'BMCI' },
  { value: 'bp', label: 'Banque Populaire' },
  { value: 'cih', label: 'CIH Bank' },
  { value: 'cfg', label: 'CFG Bank' },
  { value: 'credit_du_maroc', label: 'Crédit du Maroc' },
  { value: 'societe_generale', label: 'Société Générale Maroc' },
]

export default function NewEmployeePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('personal')
  
  const [employee, setEmployee] = useState({
    // Personal info
    employeeNumber: 'EMP-001',
    lastName: '',
    firstName: '',
    lastNameAr: '',
    firstNameAr: '',
    cin: '',
    birthDate: '',
    birthPlace: '',
    gender: 'male',
    photo: null as File | null,
    
    // Family
    familySituation: 'single',
    spouseWorking: false,
    dependentChildren: 0,
    
    // Contact
    address: '',
    city: '',
    phone: '',
    email: '',
    
    // Professional
    department: '',
    position: '',
    manager: '',
    hireDate: '',
    contractType: 'CDI',
    contractEndDate: '',
    probationDays: 90,
    
    // Social IDs
    cnss: '',
    amo: '',
    cimr: '',
    mutuelle: '',
    
    // Salary
    baseSalary: 0,
    hourlyRate: 0,
    transportAllowance: 0,
    mealAllowance: 0,
    otherAllowances: 0,
    
    // Bank
    bank: '',
    rib: '',
    accountHolder: '',
    
    // Other
    active: true,
    notes: '',
  })
  
  const updateField = (field: string, value: any) => {
    setEmployee(prev => ({ ...prev, [field]: value }))
  }
  
  // Calculate hourly rate from base salary
  const calculateHourlyRate = () => {
    // 191 hours per month (Moroccan standard)
    const hourlyRate = employee.baseSalary / 191
    return hourlyRate.toFixed(2)
  }
  
  // Calculate seniority bonus based on hire date
  const calculateSeniorityBonus = () => {
    if (!employee.hireDate) return { years: 0, rate: 0, amount: 0 }
    
    const hireDate = new Date(employee.hireDate)
    const now = new Date()
    const years = Math.floor((now.getTime() - hireDate.getTime()) / (365.25 * 24 * 60 * 60 * 1000))
    
    let rate = 0
    if (years >= 25) rate = 25
    else if (years >= 20) rate = 20
    else if (years >= 12) rate = 15
    else if (years >= 5) rate = 10
    else if (years >= 2) rate = 5
    
    const amount = (employee.baseSalary * rate) / 100
    
    return { years, rate, amount }
  }
  
  const seniority = calculateSeniorityBonus()
  
  const handleSubmit = async () => {
    if (!employee.firstName || !employee.lastName) {
      alert('Le nom et prénom sont obligatoires')
      return
    }
    if (!employee.hireDate) {
      alert("La date d'embauche est obligatoire")
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employee_number: employee.employeeNumber,
          first_name: employee.firstName,
          last_name: employee.lastName,
          first_name_ar: employee.firstNameAr || null,
          last_name_ar: employee.lastNameAr || null,
          cin: employee.cin || null,
          birth_date: employee.birthDate || null,
          birth_place: employee.birthPlace || null,
          gender: employee.gender,
          family_situation: employee.familySituation,
          spouse_working: employee.spouseWorking,
          dependent_children: employee.dependentChildren,
          address: employee.address || null,
          city: employee.city || null,
          phone: employee.phone || null,
          email: employee.email || null,
          department: employee.department || null,
          position: employee.position || null,
          manager: employee.manager || null,
          hire_date: employee.hireDate,
          contract_type: employee.contractType,
          contract_end_date: employee.contractEndDate || null,
          probation_days: employee.probationDays,
          cnss: employee.cnss || null,
          amo: employee.amo || null,
          cimr: employee.cimr || null,
          mutuelle: employee.mutuelle || null,
          base_salary: employee.baseSalary,
          hourly_rate: employee.hourlyRate || null,
          transport_allowance: employee.transportAllowance,
          meal_allowance: employee.mealAllowance,
          other_allowances: employee.otherAllowances,
          bank: employee.bank || null,
          rib: employee.rib || null,
          account_holder: employee.accountHolder || null,
          active: employee.active,
          notes: employee.notes || null,
        }),
      })
      if (!res.ok) {
        const { error } = await res.json()
        alert(error || "Erreur lors de la création de l'employé")
        return
      }
      router.push('/hr/employees')
    } catch {
      alert('Erreur réseau, veuillez réessayer')
    } finally {
      setLoading(false)
    }
  }
  
  const tabs = [
    { id: 'personal', label: 'Personnel' },
    { id: 'professional', label: 'Professionnel' },
    { id: 'social', label: 'Social' },
    { id: 'salary', label: 'Salaire' },
    { id: 'bank', label: 'Banque' },
  ]
  
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouvel Employé</h1>
          <p className="text-gray-600 mt-1">Créer une fiche employé</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>
          Annuler
        </Button>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 text-sm font-medium border-b-2 -mb-px transition-colors ${
                activeTab === tab.id
                  ? 'border-hr-DEFAULT text-hr-DEFAULT'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      
      {/* Tab Content */}
      <div className="space-y-6">
        {/* Personal Info Tab */}
        {activeTab === 'personal' && (
          <>
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations personnelles</h2>
              
              {/* Photo Upload */}
              <div className="flex items-start gap-6 mb-6">
                <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                  {employee.photo ? (
                    <img src={URL.createObjectURL(employee.photo)} alt="Photo" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-8 h-8 text-gray-400" />
                  )}
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Photo d'identité</label>
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    Télécharger
                  </Button>
                  <p className="text-xs text-gray-500 mt-1">JPG, PNG. Max 2MB. Recommandé: 200x200px</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Input
                  label="Matricule"
                  value={employee.employeeNumber}
                  onChange={(e) => updateField('employeeNumber', e.target.value)}
                  required
                />
                <Input
                  label="Nom"
                  value={employee.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  placeholder="Nom de famille"
                  required
                />
                <Input
                  label="Prénom"
                  value={employee.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  placeholder="Prénom"
                  required
                />
                <Input
                  label="الاسم (AR)"
                  value={employee.lastNameAr}
                  onChange={(e) => updateField('lastNameAr', e.target.value)}
                  placeholder="Nom en arabe"
                  className="text-right"
                  dir="rtl"
                />
                <Input
                  label="الاسم الشخصي (AR)"
                  value={employee.firstNameAr}
                  onChange={(e) => updateField('firstNameAr', e.target.value)}
                  placeholder="Prénom en arabe"
                  className="text-right"
                  dir="rtl"
                />
                <Input
                  label="CIN"
                  value={employee.cin}
                  onChange={(e) => updateField('cin', e.target.value)}
                  placeholder="AB123456"
                  helperText="Carte d'Identité Nationale"
                  required
                />
                <DatePicker
                  label="Date de naissance"
                  value={employee.birthDate}
                  onChange={(e) => updateField('birthDate', e.target.value)}
                  required
                />
                <Input
                  label="Lieu de naissance"
                  value={employee.birthPlace}
                  onChange={(e) => updateField('birthPlace', e.target.value)}
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sexe</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value="male"
                        checked={employee.gender === 'male'}
                        onChange={(e) => updateField('gender', e.target.value)}
                        className="mr-2"
                      />
                      Masculin
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value="female"
                        checked={employee.gender === 'female'}
                        onChange={(e) => updateField('gender', e.target.value)}
                        className="mr-2"
                      />
                      Féminin
                    </label>
                  </div>
                </div>
              </div>
            </Card>
            
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Situation familiale</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Select
                  label="Situation"
                  value={employee.familySituation}
                  onChange={(e) => updateField('familySituation', e.target.value)}
                  options={FAMILY_SITUATIONS}
                />
                <div className="flex items-end pb-2">
                  <Checkbox
                    label="Conjoint travaille"
                    checked={employee.spouseWorking}
                    onChange={(e) => updateField('spouseWorking', e.target.checked)}
                    id="spouse-working"
                  />
                </div>
                <Input
                  label="Enfants à charge"
                  type="number"
                  min="0"
                  max="6"
                  value={employee.dependentChildren}
                  onChange={(e) => updateField('dependentChildren', parseInt(e.target.value) || 0)}
                  helperText="Max 6 pour IR"
                />
              </div>
            </Card>
            
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Coordonnées</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    label="Adresse"
                    value={employee.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="Rue, numéro, quartier"
                  />
                </div>
                <Input
                  label="Ville"
                  value={employee.city}
                  onChange={(e) => updateField('city', e.target.value)}
                />
                <Input
                  label="Téléphone"
                  value={employee.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+212 6 XX XX XX XX"
                />
                <Input
                  label="Email"
                  type="email"
                  value={employee.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="email@example.com"
                />
              </div>
            </Card>
          </>
        )}
        
        {/* Professional Tab */}
        {activeTab === 'professional' && (
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations professionnelles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Département"
                value={employee.department}
                onChange={(e) => updateField('department', e.target.value)}
                options={DEPARTMENTS}
                placeholder="Sélectionner"
                required
              />
              <Input
                label="Poste"
                value={employee.position}
                onChange={(e) => updateField('position', e.target.value)}
                placeholder="Intitulé du poste"
                required
              />
              <Input
                label="Responsable"
                value={employee.manager}
                onChange={(e) => updateField('manager', e.target.value)}
                placeholder="Nom du manager"
              />
              <DatePicker
                label="Date d'embauche"
                value={employee.hireDate}
                onChange={(e) => updateField('hireDate', e.target.value)}
                required
              />
              <Select
                label="Type de contrat"
                value={employee.contractType}
                onChange={(e) => updateField('contractType', e.target.value)}
                options={CONTRACT_TYPES}
                required
              />
              {employee.contractType === 'CDD' && (
                <DatePicker
                  label="Fin de contrat"
                  value={employee.contractEndDate}
                  onChange={(e) => updateField('contractEndDate', e.target.value)}
                  required
                />
              )}
              <Input
                label="Période d'essai"
                type="number"
                value={employee.probationDays}
                onChange={(e) => updateField('probationDays', parseInt(e.target.value) || 0)}
                helperText="En jours"
              />
              
              {/* Seniority Info */}
              {employee.hireDate && (
                <div className="sm:col-span-2 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-medium text-blue-900 mb-2">Prime d'ancienneté</h3>
                  <div className="flex gap-8 text-sm">
                    <div>
                      <span className="text-blue-600">Ancienneté:</span>{' '}
                      <span className="font-medium">{seniority.years} ans</span>
                    </div>
                    <div>
                      <span className="text-blue-600">Taux:</span>{' '}
                      <span className="font-medium">{seniority.rate}%</span>
                    </div>
                    <div>
                      <span className="text-blue-600">Montant:</span>{' '}
                      <span className="font-medium">{seniority.amount.toLocaleString('fr-MA')} MAD/mois</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}
        
        {/* Social Tab */}
        {activeTab === 'social' && (
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Identifiants sociaux</h2>
            <p className="text-sm text-gray-500 mb-4">
              Ces informations sont obligatoires pour les déclarations CNSS et la paie.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="CNSS"
                value={employee.cnss}
                onChange={(e) => updateField('cnss', e.target.value)}
                placeholder="123456789"
                helperText="9 chiffres"
                required
              />
              <Input
                label="AMO"
                value={employee.amo}
                onChange={(e) => updateField('amo', e.target.value)}
                placeholder="Numéro AMO"
              />
              <Input
                label="CIMR"
                value={employee.cimr}
                onChange={(e) => updateField('cimr', e.target.value)}
                placeholder="Numéro d'affilié CIMR"
                helperText="Caisse de retraite (optionnel)"
              />
              <Input
                label="Mutuelle"
                value={employee.mutuelle}
                onChange={(e) => updateField('mutuelle', e.target.value)}
                placeholder="Numéro d'affilié"
                helperText="Optionnel"
              />
            </div>
            
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Calculs automatiques</h3>
              <p className="text-sm text-gray-600 mb-3">
                Sur la base du salaire et des identifiants sociaux, le système calculera automatiquement:
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• CNSS (parts employeur et salarié)</li>
                <li>• AMO (parts employeur et salarié)</li>
                <li>• IR (Impôt sur le Revenu) avec déductions familiales</li>
                <li>• Prime d'ancienneté</li>
              </ul>
            </div>
          </Card>
        )}
        
        {/* Salary Tab */}
        {activeTab === 'salary' && (
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Rémunération</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Salaire de base"
                type="number"
                value={employee.baseSalary}
                onChange={(e) => updateField('baseSalary', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                helperText="MAD/mois"
                required
              />
              <Input
                label="Taux horaire"
                type="number"
                step="0.01"
                value={employee.hourlyRate || calculateHourlyRate()}
                onChange={(e) => updateField('hourlyRate', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                helperText="MAD/heure (191h/mois standard)"
              />
              <Input
                label="Prime transport"
                type="number"
                value={employee.transportAllowance}
                onChange={(e) => updateField('transportAllowance', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                helperText="MAD/mois"
              />
              <Input
                label="Prime panier"
                type="number"
                value={employee.mealAllowance}
                onChange={(e) => updateField('mealAllowance', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                helperText="MAD/mois"
              />
              <Input
                label="Autres primes"
                type="number"
                value={employee.otherAllowances}
                onChange={(e) => updateField('otherAllowances', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                helperText="MAD/mois"
              />
            </div>
            
            {/* Salary Preview */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-3">Aperçu mensuel</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Salaire de base</span>
                  <span className="font-medium">{employee.baseSalary.toLocaleString('fr-MA')} MAD</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Prime d'ancienneté ({seniority.rate}%)</span>
                  <span className="font-medium">{seniority.amount.toLocaleString('fr-MA')} MAD</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Primes</span>
                  <span className="font-medium">{(employee.transportAllowance + employee.mealAllowance + employee.otherAllowances).toLocaleString('fr-MA')} MAD</span>
                </div>
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <div className="flex justify-between font-bold">
                    <span>Salaire brut estimé</span>
                    <span className="text-hr-DEFAULT">
                      {(employee.baseSalary + seniority.amount + employee.transportAllowance + employee.mealAllowance + employee.otherAllowances).toLocaleString('fr-MA')} MAD
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}
        
        {/* Bank Tab */}
        {activeTab === 'bank' && (
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations bancaires</h2>
            <p className="text-sm text-gray-500 mb-4">
              Coordonnées bancaires pour le virement du salaire.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Banque"
                value={employee.bank}
                onChange={(e) => updateField('bank', e.target.value)}
                options={BANKS}
                placeholder="Sélectionner"
              />
              <Input
                label="RIB"
                value={employee.rib}
                onChange={(e) => updateField('rib', e.target.value)}
                placeholder="011 780 00001234567890 12"
                helperText="24 chiffres"
              />
              <Input
                label="Titulaire du compte"
                value={employee.accountHolder}
                onChange={(e) => updateField('accountHolder', e.target.value)}
                placeholder="Nom sur le compte (si différent)"
              />
            </div>
          </Card>
        )}
      </div>
      
      {/* Footer Actions */}
      <Card>
        <div className="flex items-center justify-between">
          <Checkbox
            label="Employé actif"
            checked={employee.active}
            onChange={(e) => updateField('active', e.target.checked)}
            id="employee-active"
          />
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => router.back()}>
              Annuler
            </Button>
            <Button onClick={handleSubmit} loading={loading}>
              Enregistrer l'employé
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
