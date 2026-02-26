import { Card } from '@/components/dashboard'
import { ShoppingCart, FileText, Truck, DollarSign, TrendingUp, TrendingDown, Plus, Clock } from 'lucide-react'
import Link from 'next/link'

export default function PurchasesOverview() {
  const stats = [
    { label: 'Commandes du mois', value: '32', change: '+5', trend: 'up', icon: ShoppingCart },
    { label: 'Montant achats', value: '156,000 MAD', change: '+3%', trend: 'up', icon: DollarSign },
    { label: 'En attente', value: '8', change: '-2', trend: 'down', icon: Clock },
    { label: 'Fournisseurs actifs', value: '24', change: '+2', trend: 'up', icon: Truck },
  ]

  const recentOrders = [
    { id: 'PO-2024-0032', supplier: 'Fournisseur Alpha', date: '18/02/2024', expected: '22/02/2024', amount: 25000, status: 'ordered' },
    { id: 'PO-2024-0031', supplier: 'Fournisseur Beta', date: '17/02/2024', expected: '20/02/2024', amount: 18500, status: 'partial' },
    { id: 'PO-2024-0030', supplier: 'Fournisseur Gamma', date: '16/02/2024', expected: '19/02/2024', amount: 32400, status: 'received' },
    { id: 'PO-2024-0029', supplier: 'Fournisseur Delta', date: '15/02/2024', expected: '18/02/2024', amount: 8900, status: 'received' },
  ]

  const pendingReceipts = [
    { id: 'PO-2024-0032', supplier: 'Fournisseur Alpha', expected: '22/02/2024', items: 5 },
    { id: 'PO-2024-0031', supplier: 'Fournisseur Beta', expected: '20/02/2024', items: 3 },
  ]

  const topSuppliers = [
    { name: 'Fournisseur Alpha', orders: 45, total: '458,000 MAD' },
    { name: 'Fournisseur Beta', orders: 32, total: '312,000 MAD' },
    { name: 'Fournisseur Gamma', orders: 28, total: '245,000 MAD' },
    { name: 'Fournisseur Delta', orders: 18, total: '156,000 MAD' },
  ]

  const statusColors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-700',
    ordered: 'bg-blue-100 text-blue-800',
    partial: 'bg-yellow-100 text-yellow-800',
    received: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  }

  const statusLabels: Record<string, string> = {
    draft: 'Brouillon',
    ordered: 'Commandée',
    partial: 'Partielle',
    received: 'Reçue',
    cancelled: 'Annulée',
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Achats</h1>
          <p className="text-gray-600 mt-1">Gestion des achats et fournisseurs</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/purchases/suppliers"
            className="inline-flex items-center gap-2 border border-purchases-DEFAULT text-purchases-DEFAULT px-4 py-2 rounded-lg font-medium hover:bg-purchases-light transition-colors"
          >
            <Truck className="w-4 h-4" />
            Fournisseurs
          </Link>
          <Link
            href="/purchases/orders/new"
            className="inline-flex items-center gap-2 bg-purchases-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-purchases-dark transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nouvelle commande
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-purchases-light rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-purchases-DEFAULT" />
                </div>
                <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-4 h-4 inline" /> : <TrendingDown className="w-4 h-4 inline" />}
                  {' '}{stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-3">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </Card>
          )
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-2 !p-0 overflow-hidden">
          <div className="flex justify-between items-center p-6 pb-4">
            <h3 className="text-lg font-semibold text-gray-900">Commandes récentes</h3>
            <Link href="/purchases/orders" className="text-sm text-purchases-DEFAULT hover:text-purchases-dark font-medium">
              Voir tout →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">N° Commande</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Fournisseur</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Montant</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <Link href={`/purchases/orders/${order.id}`} className="font-mono font-medium text-purchases-DEFAULT hover:text-purchases-dark">
                        {order.id}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.supplier}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{order.date}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                      {order.amount.toLocaleString('fr-MA')} MAD
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                        {statusLabels[order.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Side Panels */}
        <div className="space-y-6">
          {/* Pending Receipts */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Réceptions attendues</h3>
            {pendingReceipts.length > 0 ? (
              <div className="space-y-3">
                {pendingReceipts.map((receipt) => (
                  <div key={receipt.id} className="p-3 border border-gray-200 rounded-lg hover:border-purchases-DEFAULT transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-sm font-medium text-purchases-DEFAULT">{receipt.id}</span>
                      <span className="text-xs text-gray-500">{receipt.items} articles</span>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.supplier}</p>
                    <p className="text-xs text-gray-400 mt-1">Attendu: {receipt.expected}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">Aucune réception en attente</p>
            )}
            <Link
              href="/purchases/receipts"
              className="block mt-4 text-center text-sm text-purchases-DEFAULT hover:text-purchases-dark font-medium"
            >
              Voir les réceptions →
            </Link>
          </Card>

          {/* Top Suppliers */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top fournisseurs</h3>
            <div className="space-y-3">
              {topSuppliers.map((supplier, index) => (
                <div key={supplier.name} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purchases-light rounded-lg flex items-center justify-center text-purchases-DEFAULT font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{supplier.name}</p>
                    <p className="text-xs text-gray-500">{supplier.orders} commandes</p>
                  </div>
                  <p className="text-sm font-medium text-gray-900">{supplier.total}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link href="/purchases/orders" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-purchases-light transition-colors group">
            <ShoppingCart className="w-5 h-5 text-gray-500 group-hover:text-purchases-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Commandes</span>
          </Link>
          <Link href="/purchases/receipts" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-purchases-light transition-colors group">
            <FileText className="w-5 h-5 text-gray-500 group-hover:text-purchases-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Réceptions</span>
          </Link>
          <Link href="/purchases/suppliers" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-purchases-light transition-colors group">
            <Truck className="w-5 h-5 text-gray-500 group-hover:text-purchases-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Fournisseurs</span>
          </Link>
          <Link href="/purchases/requests" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-purchases-light transition-colors group">
            <FileText className="w-5 h-5 text-gray-500 group-hover:text-purchases-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Demandes</span>
          </Link>
        </div>
      </Card>
    </div>
  )
}
