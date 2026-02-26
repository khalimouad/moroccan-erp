'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Textarea, DatePicker } from '@/components/ui'
import { Card } from '@/components/dashboard'
import { Calendar, Check, X, Clock, AlertCircle } from 'lucide-react'

const LEAVE_TYPES = [
  { value: 'annual', label: 'Congé annuel', color: 'blue', requiresApproval: true, paid: true },
  { value: 'sick', label: 'Maladie', color: 'red', requiresApproval: false, paid: true },
  { value: 'maternity', label: 'Congé maternité', color: 'pink', requiresApproval: false, paid: true },
  { value: 'paternity', label: 'Congé paternité', color: 'purple', requiresApproval: false, paid: true },
  { value: 'marriage', label: 'Congé mariage', color: 'green', requiresApproval: true, paid: true },
  { value: 'death', label: 'Décès (famille)', color: 'gray', requiresApproval: false, paid: true },
  { value: 'exceptional', label: 'Congé exceptionnel', color: 'yellow', requiresApproval: true, paid: false },
  { value: 'unpaid', label: 'Congé sans solde', color: 'orange', requiresApproval: true, paid: false },
]

const MANAGERS = [
  { value: '1', label: 'Ahmed Mohammed - RH' },
  { value: '2', label: 'Fatima Zahra - Manager' },
  { value: '3', label: 'Karim Tazi - Directeur' },
]

export default function NewLeaveRequestPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [request, setRequest] = useState({
    employee: null as any,
    leaveType: 'annual',
    startDate: '',
    startPeriod: 'morning',
    endDate: '',
    endPeriod: 'afternoon',
    reason: '',
    attachment: null as File | null,
    manager: '1',
  })
  
  // Calculate days
  const calculateDays = () => {
    if (!request.startDate || !request.endDate) return 0
    
    const start = new Date(request.startDate)
    const end = new Date(request.endDate)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
    
    // Adjust for half days
    let days = diffDays
    if (request.startPeriod === 'afternoon') days -= 0.5
    if (request.endPeriod === 'morning') days -= 0.5
    
    return days
  }
  
  const days = calculateDays()
  
  // Mock employee balance
  const leaveBalance = {
    accrued: 22.5,
    taken: 8,
    pending: 3,
    available: 11.5,
  }
  
  const selectedLeaveType = LEAVE_TYPES.find(lt => lt.value === request.leaveType)
  
  const handleSubmit = async (action: 'submit' | 'draft') => {
    setLoading(true)
    try {
      console.log({ request, days, action })
      router.push('/hr/leaves')
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Demande de congé</h1>
          <p className="text-gray-600 mt-1">Nouvelle demande</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Employee & Leave Type */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Employé</label>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="font-medium">{request.employee?.name || 'Admin - Utilisateur actuel'}</p>
                  <p className="text-sm text-gray-500">Département: Comptabilité</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Type de congé</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LEAVE_TYPES.slice(0, 8).map(type => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setRequest({...request, leaveType: type.value})}
                      className={`p-3 rounded-lg border-2 text-left text-sm transition-all ${
                        request.leaveType === type.value
                          ? 'border-hr-DEFAULT bg-hr-light'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
          
          {/* Dates */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Période</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <DatePicker
                  label="Date de début"
                  value={request.startDate}
                  onChange={(e) => setRequest({...request, startDate: e.target.value})}
                  required
                />
                <div className="flex gap-2 mt-2">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="startPeriod"
                      value="morning"
                      checked={request.startPeriod === 'morning'}
                      onChange={(e) => setRequest({...request, startPeriod: e.target.value})}
                    />
                    Matin
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="startPeriod"
                      value="afternoon"
                      checked={request.startPeriod === 'afternoon'}
                      onChange={(e) => setRequest({...request, startPeriod: e.target.value})}
                    />
                    Après-midi
                  </label>
                </div>
              </div>
              
              <div>
                <DatePicker
                  label="Date de fin"
                  value={request.endDate}
                  onChange={(e) => setRequest({...request, endDate: e.target.value})}
                  required
                />
                <div className="flex gap-2 mt-2">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="endPeriod"
                      value="morning"
                      checked={request.endPeriod === 'morning'}
                      onChange={(e) => setRequest({...request, endPeriod: e.target.value})}
                    />
                    Matin
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="endPeriod"
                      value="afternoon"
                      checked={request.endPeriod === 'afternoon'}
                      onChange={(e) => setRequest({...request, endPeriod: e.target.value})}
                    />
                    Après-midi
                  </label>
                </div>
              </div>
            </div>
            
            {/* Duration Summary */}
            {days > 0 && (
              <div className="mt-4 p-4 bg-hr-light rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-hr-DEFAULT" />
                    <span className="font-medium text-gray-900">Durée: {days} jour{days > 1 ? 's' : ''}</span>
                  </div>
                  {selectedLeaveType?.paid ? (
                    <span className="text-sm text-green-600 font-medium">Congé payé</span>
                  ) : (
                    <span className="text-sm text-orange-600 font-medium">Sans solde</span>
                  )}
                </div>
              </div>
            )}
          </Card>
          
          {/* Reason & Attachment */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Motif</h2>
            <div className="space-y-4">
              <Textarea
                value={request.reason}
                onChange={(e) => setRequest({...request, reason: e.target.value})}
                placeholder="Raison de la demande (optionnelle pour congé annuel)..."
                rows={3}
              />
              
              {(request.leaveType === 'sick' || request.leaveType === 'death') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Pièce justificative
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    onChange={(e) => setRequest({...request, attachment: e.target.files?.[0] || null})}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {request.leaveType === 'sick' ? 'Certificat médical requis' : 'Acte de décès requis'}
                  </p>
                </div>
              )}
            </div>
          </Card>
          
          {/* Approval */}
          {selectedLeaveType?.requiresApproval && (
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Approbation</h2>
              <Select
                label="Manager à notifier"
                value={request.manager}
                onChange={(e) => setRequest({...request, manager: e.target.value})}
                options={MANAGERS}
                required
              />
            </Card>
          )}
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Leave Balance */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Solde de congés</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Droit acquis</span>
                <span className="font-medium">{leaveBalance.accrued} jours</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Pris</span>
                <span className="font-medium text-red-600">-{leaveBalance.taken} jours</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">En attente</span>
                <span className="font-medium text-orange-600">{leaveBalance.pending} jours</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-medium">Disponible</span>
                <span className="font-bold text-hr-DEFAULT">{leaveBalance.available} jours</span>
              </div>
            </div>
            
            {days > leaveBalance.available && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
                <p className="text-sm text-red-700">
                  Attention: Cette demande dépasse votre solde disponible.
                </p>
              </div>
            )}
          </Card>
          
          {/* Summary */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Résumé</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Type</span>
                <span className="font-medium">{selectedLeaveType?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Du</span>
                <span className="font-medium">{request.startDate || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Au</span>
                <span className="font-medium">{request.endDate || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Durée</span>
                <span className="font-bold text-lg">{days || 0} jours</span>
              </div>
            </div>
          </Card>
          
          {/* Actions */}
          <Card>
            <div className="space-y-2">
              <Button className="w-full bg-hr-DEFAULT hover:bg-hr-dark" onClick={() => handleSubmit('submit')} loading={loading}>
                Soumettre la demande
              </Button>
              <Button variant="outline" className="w-full" onClick={() => handleSubmit('draft')}>
                Enregistrer brouillon
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
