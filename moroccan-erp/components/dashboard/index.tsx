import { LucideIcon } from 'lucide-react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import Link from 'next/link'

interface CardProps {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-card p-6 transition-shadow hover:shadow-card-hover ${className}`}>
      {children}
    </div>
  )
}

interface MetricCardProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: LucideIcon
  color: string
}

export function MetricCard({ title, value, change, trend, icon: Icon, color }: MetricCardProps) {
  const colorClasses: Record<string, string> = {
    sales: 'bg-sales-light text-sales-DEFAULT',
    inventory: 'bg-inventory-light text-inventory-DEFAULT',
    tax: 'bg-tax-light text-tax-DEFAULT',
    accounting: 'bg-accounting-light text-accounting-DEFAULT',
  }

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color] || 'bg-gray-100 text-gray-600'}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {change}
        </div>
      </div>
      <div className="mt-4">
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-500 mt-1">{title}</p>
      </div>
    </Card>
  )
}

interface QuickActionProps {
  label: string
  icon: LucideIcon
  href: string
  color?: string
}

export function QuickAction({ label, icon: Icon, href, color = 'primary' }: QuickActionProps) {
  const colorClasses: Record<string, string> = {
    primary: 'bg-primary-50 text-primary-600 hover:bg-primary-100',
    sales: 'bg-sales-light text-sales-DEFAULT hover:bg-sales-DEFAULT hover:text-white',
    inventory: 'bg-inventory-light text-inventory-DEFAULT hover:bg-inventory-DEFAULT hover:text-white',
    accounting: 'bg-accounting-light text-accounting-DEFAULT hover:bg-accounting-DEFAULT hover:text-white',
    secondary: 'bg-secondary-50 text-secondary-600 hover:bg-secondary-100',
    tax: 'bg-tax-light text-tax-DEFAULT hover:bg-tax-DEFAULT hover:text-white',
  }

  return (
    <Link
      href={href}
      className={`flex flex-col items-center justify-center p-4 rounded-lg transition-colors ${colorClasses[color] || colorClasses.primary}`}
    >
      <Icon className="w-5 h-5 mb-2" />
      <span className="text-xs font-medium text-center">{label}</span>
    </Link>
  )
}
