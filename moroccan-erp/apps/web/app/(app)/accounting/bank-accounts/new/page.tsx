'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Checkbox } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Building2, CreditCard, Wallet } from 'lucide-react'

const BANKS = [
  { value: 'attijari', label: 'Attijariwafa Bank' },
  { value: 'bmce', label: 'BMCE Bank' },
  { value: 'bmci', label: 'BMCI' },
  { value: 'bp', label: 'Banque Populaire' },
  { value: 'cih', label: 'CIH Bank' },
  { value: 'cfg', label: 'CFG Bank' },
  { value: 'cdm', label: 'Crédit du Maroc' },
  { value: 'sgm', label: 'Société Générale Maroc' },
]

const CURRENCIES = [
  { value: 'MAD', label: 'MAD - Dirham marocain' },
  { value: 'EUR', label: 'EUR - Euro' },
  { value: 'USD', label: 'USD - Dollar US' },
]

export default function NewBankAccountPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [account, setAccount] = useState({
    name: '',
    bank: '',
    accountNumber: '',
    rib: '',
    iban: '',
    bic: '',
    currency: 'MAD',
    type: 'checking',
    accountCode: '5111',
    initialBalance: 0,
    asOf: new Date().toISOString().split('T')[0],
    active: true,
    default: false,
  })
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      console.log(account)
      router.push('/accounting/bank-accounts')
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
          <h1 className="text-2xl font-bold text-gray-900">Nouveau Compte Bancaire</h1>
          <p className="text-gray-600 mt-1">Configuration du compte</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Bank Info */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            Informations bancaires
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Banque"
              value={account.bank}
              onChange={(e) => setAccount({...account, bank: e.target.value})}
              options={BANKS}
              required
            />
            <Input
              label="Nom du compte"
              value={account.name}
              onChange={(e) => setAccount({...account, name: e.target.value})}
              placeholder="Ex: Compte courant principal"
              required
            />
            <Input
              label="N° de compte"
              value={account.accountNumber}
              onChange={(e) => setAccount({...account, accountNumber: e.target.value})}
              placeholder="0117800000123456789012"
              required
            />
            <Input
              label="RIB"
              value={account.rib}
              onChange={(e) => setAccount({...account, rib: e.target.value})}
              placeholder="24 chiffres"
              maxLength={24}
            />
            <Input
              label="IBAN"
              value={account.iban}
              onChange={(e) => setAccount({...account, iban: e.target.value})}
              placeholder="MA..."
            />
            <Input
              label="BIC/SWIFT"
              value={account.bic}
              onChange={(e) => setAccount({...account, bic: e.target.value})}
              placeholder="Ex: BCMAMAMCXXX"
            />
          </div>
        </Card>
        
        {/* Account Settings */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-green-600" />
            Paramètres
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Devise"
              value={account.currency}
              onChange={(e) => setAccount({...account, currency: e.target.value})}
              options={CURRENCIES}
            />
            <Select
              label="Type de compte"
              value={account.type}
              onChange={(e) => setAccount({...account, type: e.target.value})}
              options={[
                { value: 'checking', label: 'Compte courant' },
                { value: 'savings', label: 'Compte épargne' },
                { value: 'deposit', label: 'Compte à terme' },
              ]}
            />
            <Input
              label="Compte comptable"
              value={account.accountCode}
              onChange={(e) => setAccount({...account, accountCode: e.target.value})}
              placeholder="5111"
            />
          </div>
        </Card>
        
        {/* Initial Balance */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Wallet className="w-5 h-5 text-purple-600" />
            Solde initial
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Solde initial"
              type="number"
              step="0.01"
              value={account.initialBalance}
              onChange={(e) => setAccount({...account, initialBalance: parseFloat(e.target.value) || 0})}
              helperText="Laissez à 0 si pas de solde initial"
            />
            <Input
              label="Au"
              type="date"
              value={account.asOf}
              onChange={(e) => setAccount({...account, asOf: e.target.value})}
            />
          </div>
        </Card>
        
        {/* Options */}
        <Card>
          <div className="space-y-3">
            <Checkbox
              label="Compte par défaut"
              checked={account.default}
              onChange={(e) => setAccount({...account, default: e.target.checked})}
              description="Utilisé par défaut pour les encaissements/paiements"
            />
            <Checkbox
              label="Compte actif"
              checked={account.active}
              onChange={(e) => setAccount({...account, active: e.target.checked})}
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
              Enregistrer le compte
            </Button>
          </div>
        </Card>
      </form>
    </div>
  )
}
