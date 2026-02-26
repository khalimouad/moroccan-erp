'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, DatePicker, Textarea } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Search, DollarSign, Building2, CheckCircle, Wallet } from 'lucide-react'

const PAYMENT_METHODS = [
  { value: 'cash', label: 'Espèces', icon: '💵' },
  { value: 'check', label: 'Chèque', icon: '📝' },
  { value: 'transfer', label: 'Virement bancaire', icon: '🏦' },
  { value: 'lcn', label: 'LCN (Lettre de change)', icon: '📄' },
  { value: 'card', label: 'Carte bancaire', icon: '💳' },
]

const BANK_ACCOUNTS = [
  { value: 'attijari', label: 'Attijariwafa Bank - 0117800000123456789012', balance: 250000 },
  { value: 'bmce', label: 'BMCE Bank - 0227800000123456789012', balance: 180000 },
  { value: 'cash', label: 'Caisse - Espèces', balance: 15000 },
]

interface InvoiceAllocation {
  id: string
  invoiceNumber: string
  date: string
  total: number
  paid: number
  remaining: number
  toAllocate: number
}

export default function NewPaymentPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [payment, setPayment] = useState({
    number: 'PAY-2024-0001',
    date: new Date().toISOString().split('T')[0],
    customer: null as any,
    amount: 50000,
    paymentMethod: 'transfer',
    bankAccount: 'attijari',
    checkNumber: '',
    checkDate: '',
    transferRef: '',
    valueDate: new Date().toISOString().split('T')[0],
    notes: '',
  })
  
  // Mock invoices to allocate
  const [allocations, setAllocations] = useState<InvoiceAllocation[]>([
    { id: '1', invoiceNumber: 'FAC-2024-0156', date: '15/02/2024', total: 57000, paid: 0, remaining: 57000, toAllocate: 0 },
    { id: '2', invoiceNumber: 'FAC-2024-0155', date: '10/02/2024', total: 23500, paid: 0, remaining: 23500, toAllocate: 0 },
    { id: '3', invoiceNumber: 'FAC-2024-0154', date: '05/02/2024', total: 18800, paid: 15000, remaining: 3800, toAllocate: 0 },
  ])
  
  const updateAllocation = (id: string, toAllocate: number) => {
    setAllocations(allocations.map(a => 
      a.id === id ? { ...a, toAllocate: Math.min(toAllocate, a.remaining) } : a
    ))
  }
  
  const autoAllocate = () => {
    let remaining = payment.amount
    const newAllocations = allocations.map(a => {
      const allocate = Math.min(remaining, a.remaining)
      remaining -= allocate
      return { ...a, toAllocate: allocate }
    })
    setAllocations(newAllocations)
  }
  
  const totalAllocated = allocations.reduce((sum, a) => sum + a.toAllocate, 0)
  const unallocated = payment.amount - totalAllocated
  
  const handleSubmit = async () => {
    setLoading(true)
    try {
      console.log({ payment, allocations })
      // Automation:
      // 1. Create journal entry (TRE)
      // 2. Update invoice paid amounts
      // 3. Update customer balance
      router.push('/invoicing/payments')
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouvel Encaissement</h1>
          <p className="text-gray-600 mt-1">Paiement client</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Payment Info */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations paiement</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="N° Paiement" value={payment.number} onChange={(e) => setPayment({...payment, number: e.target.value})} required />
              <DatePicker label="Date" value={payment.date} onChange={(e) => setPayment({...payment, date: e.target.value})} required />
              <Input label="Montant" type="number" value={payment.amount} onChange={(e) => setPayment({...payment, amount: parseFloat(e.target.value) || 0})} required />
              <DatePicker label="Date de valeur" value={payment.valueDate} onChange={(e) => setPayment({...payment, valueDate: e.target.value})} />
            </div>
          </Card>
          
          {/* Customer */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Client</h2>
            {payment.customer ? (
              <div className="border border-gray-200 rounded-lg p-4 flex justify-between items-start">
                <div>
                  <p className="font-semibold">{payment.customer.name}</p>
                  <p className="text-sm text-gray-500">Solde: {payment.customer.balance}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setPayment({...payment, customer: null})}>Changer</Button>
              </div>
            ) : (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Rechercher un client..." className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg" />
              </div>
            )}
          </Card>
          
          {/* Payment Method */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Mode de paiement</h2>
            <div className="grid grid-cols-5 gap-2 mb-4">
              {PAYMENT_METHODS.map(method => (
                <button
                  key={method.value}
                  type="button"
                  onClick={() => setPayment({...payment, paymentMethod: method.value})}
                  className={`p-3 rounded-lg border-2 text-center transition-all ${
                    payment.paymentMethod === method.value
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-xl">{method.icon}</span>
                  <p className="text-xs mt-1">{method.label}</p>
                </button>
              ))}
            </div>
            
            {payment.paymentMethod === 'transfer' && (
              <div className="space-y-4">
                <Select
                  label="Compte bancaire"
                  value={payment.bankAccount}
                  onChange={(e) => setPayment({...payment, bankAccount: e.target.value})}
                  options={BANK_ACCOUNTS.map(b => ({ value: b.value, label: `${b.label} (Solde: ${b.balance.toLocaleString('fr-MA')} MAD)` }))}
                />
                <Input label="Référence virement" value={payment.transferRef} onChange={(e) => setPayment({...payment, transferRef: e.target.value})} placeholder="Réf. bancaire" />
              </div>
            )}
            
            {payment.paymentMethod === 'check' && (
              <div className="grid grid-cols-2 gap-4">
                <Input label="N° Chèque" value={payment.checkNumber} onChange={(e) => setPayment({...payment, checkNumber: e.target.value})} />
                <DatePicker label="Date chèque" value={payment.checkDate} onChange={(e) => setPayment({...payment, checkDate: e.target.value})} />
              </div>
            )}
          </Card>
          
          {/* Invoice Allocation */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Affectation aux factures</h2>
              <Button variant="outline" size="sm" onClick={autoAllocate}>
                Répartition auto
              </Button>
            </div>
            
            <div className="space-y-2">
              {allocations.map((alloc) => (
                <div key={alloc.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm text-primary-600">{alloc.invoiceNumber}</span>
                      <span className="text-xs text-gray-500">{alloc.date}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                      <span>Total: {alloc.total.toLocaleString('fr-MA')} MAD</span>
                      <span>Reste: <span className="text-red-600 font-medium">{alloc.remaining.toLocaleString('fr-MA')}</span></span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Affecter:</span>
                    <input
                      type="number"
                      min="0"
                      max={alloc.remaining}
                      className="w-28 px-3 py-1.5 border border-gray-300 rounded text-right"
                      value={alloc.toAllocate || ''}
                      onChange={(e) => updateAllocation(alloc.id, parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            {/* Allocation Summary */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">Montant du paiement</span>
                <span className="font-medium">{payment.amount.toLocaleString('fr-MA')} MAD</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">Total affecté</span>
                <span className="font-medium text-green-600">{totalAllocated.toLocaleString('fr-MA')} MAD</span>
              </div>
              {unallocated !== 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Non affecté</span>
                  <span className={unallocated > 0 ? 'text-orange-600 font-medium' : 'text-red-600 font-medium'}>
                    {unallocated > 0 ? '+' : ''}{unallocated.toLocaleString('fr-MA')} MAD
                  </span>
                </div>
              )}
            </div>
          </Card>
          
          {/* Notes */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
            <Textarea value={payment.notes} onChange={(e) => setPayment({...payment, notes: e.target.value})} placeholder="Commentaires..." rows={2} />
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Résumé</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Montant</span>
                <span className="font-bold text-lg text-green-600">{payment.amount.toLocaleString('fr-MA')} MAD</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Mode</span>
                <span className="font-medium">{PAYMENT_METHODS.find(m => m.value === payment.paymentMethod)?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date</span>
                <span className="font-medium">{payment.date}</span>
              </div>
              <div className="border-t pt-2 flex justify-between">
                <span>Affecté</span>
                <span className="font-medium">{((totalAllocated / payment.amount) * 100).toFixed(0)}%</span>
              </div>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Automatisation</h2>
            <ul className="text-sm space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Écriture de trésorerie
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                MAJ factures payées
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                MAJ solde client
              </li>
            </ul>
          </Card>
          
          <Card>
            <Button className="w-full bg-green-600 hover:bg-green-700" onClick={handleSubmit} loading={loading}>
              <DollarSign className="w-4 h-4 mr-2" />
              Enregistrer le paiement
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
