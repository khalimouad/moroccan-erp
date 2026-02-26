import { Card } from '@/components/dashboard'
import { ShoppingCart, FileText, TrendingUp, TrendingDown, DollarSign, Package, Plus } from 'lucide-react'
import Link from 'next/link'

export default function SalesOverview() {
  const stats = [
    { label: 'Ventes du mois', value: '245,000 MAD', change: '+12.5%', trend: 'up', icon: DollarSign },
    { label: 'Commandes en cours', value: '48', change: '+8', trend: 'up', icon: ShoppingCart },
    { label: 'Devis en attente', value: '12', change: '-3', trend: 'down', icon: FileText },
    { label: 'Taux de conversion', value: '68%', change: '+5%', trend: 'up', icon: TrendingUp },
  ]

  const recentOrders = [
    { id: 'SO-2024-0048', customer: 'Alpha Trading SARL', date: '18/02/2024', amount: '12,500 MAD', status: 'processing' },
    { id: 'SO-2024-0047', customer: 'Beta Services', date: '17/02/2024', amount: '8,750 MAD', status: 'confirmed' },
    { id: 'SO-2024-0046', customer: 'Gamma Corp', date: '17/02/2024', amount: '15,200 MAD', status: 'shipped' },
    { id: 'SO-2024-0045', customer: 'Delta Industries', date: '16/02/2024', amount: '6,400 MAD', status: 'delivered' },
    { id: 'SO-2024-0044', customer: 'Epsilon Tech', date: '15/02/2024', amount: '22,100 MAD', status: 'delivered' },
  ]

  const topProducts = [
    { name: 'Produit A', sku: 'PRD-001', sold: 156, revenue: '78,000 MAD' },
    { name: 'Produit B', sku: 'PRD-002', sold: 124, revenue: '62,000 MAD' },
    { name: 'Produit C', sku: 'PRD-003', sold: 98, revenue: '49,000 MAD' },
    { name: 'Produit D', sku: 'PRD-004', sold: 87, revenue: '43,500 MAD' },
  ]

  const statusColors: Record<string, string> = {
    processing: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  }

  const statusLabels: Record<string, string> = {
    processing: 'En traitement',
    confirmed: 'Confirmée',
    shipped: 'Expédiée',
    delivered: 'Livrée',
    cancelled: 'Annulée',
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ventes</h1>
          <p className="text-gray-600 mt-1">Gestion des ventes et commandes clients</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/sales/quotations/new"
            className="inline-flex items-center gap-2 border border-sales-DEFAULT text-sales-DEFAULT px-4 py-2 rounded-lg font-medium hover:bg-sales-light transition-colors"
          >
            <FileText className="w-4 h-4" />
            Nouveau devis
          </Link>
          <Link
            href="/sales/orders/new"
            className="inline-flex items-center gap-2 bg-sales-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-sales-dark transition-colors"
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
                <div className="w-10 h-10 bg-sales-light rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-sales-DEFAULT" />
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

      {/* Orders & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-2 !p-0 overflow-hidden">
          <div className="flex justify-between items-center p-6 pb-4">
            <h3 className="text-lg font-semibold text-gray-900">Commandes récentes</h3>
            <Link href="/sales/orders" className="text-sm text-sales-DEFAULT hover:text-sales-dark font-medium">
              Voir tout →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">N° Commande</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Montant</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-sales-DEFAULT">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{order.date}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">{order.amount}</td>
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

        {/* Top Products */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Produits les plus vendus</h3>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={product.sku} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-sales-light rounded-lg flex items-center justify-center text-sales-DEFAULT font-bold text-sm">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.sku} • {product.sold} vendus</p>
                </div>
                <p className="text-sm font-medium text-gray-900">{product.revenue}</p>
              </div>
            ))}
          </div>
          <Link
            href="/inventory/products"
            className="block mt-4 text-center text-sm text-sales-DEFAULT hover:text-sales-dark font-medium"
          >
            Voir tous les produits →
          </Link>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link href="/sales/quotations" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-sales-light transition-colors group">
            <FileText className="w-5 h-5 text-gray-500 group-hover:text-sales-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Devis</span>
          </Link>
          <Link href="/sales/orders" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-sales-light transition-colors group">
            <ShoppingCart className="w-5 h-5 text-gray-500 group-hover:text-sales-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Commandes</span>
          </Link>
          <Link href="/sales/deliveries" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-sales-light transition-colors group">
            <Package className="w-5 h-5 text-gray-500 group-hover:text-sales-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Livraisons</span>
          </Link>
          <Link href="/sales/returns" className="flex items-center gap-2 p-4 rounded-lg bg-gray-50 hover:bg-sales-light transition-colors group">
            <TrendingDown className="w-5 h-5 text-gray-500 group-hover:text-sales-DEFAULT" />
            <span className="font-medium text-gray-700 group-hover:text-gray-900">Retours</span>
          </Link>
        </div>
      </Card>
    </div>
  )
}
