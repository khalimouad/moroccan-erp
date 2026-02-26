import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    app: 'Moroccan ERP',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    features: {
      tva: ['7%', '10%', '14%', '20%'],
      ir: 'Full calculation with family deductions',
      cnss: '6.74% employee, 15.38% employer',
      amo: '0.50% employee, 1.60% employer',
      senorityBonus: ['5%', '10%', '15%', '20%', '25%'],
      modules: ['accounting', 'sales', 'purchases', 'inventory', 'invoicing', 'hr', 'reports', 'settings']
    }
  })
}
