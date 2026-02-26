import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

export async function GET() {
  if (!supabase) {
    return NextResponse.json({
      revenue: 245000,
      pending: 64500,
      customers: 234,
      products: 1234,
      employees: 48,
      invoices: { total: 156, paid: 98, pending: 42, overdue: 16 }
    })
  }
  const [invoices, customers, products, employees] = await Promise.all([
    supabase.from('invoices').select('total_ttc, status'),
    supabase.from('customers').select('id'),
    supabase.from('products').select('id'),
    supabase.from('employees').select('id').eq('active', true),
  ])
  const totalRevenue = invoices.data?.reduce((sum, inv) => inv.status === 'paid' ? sum + (inv.total_ttc || 0) : sum, 0) || 0
  const pendingAmount = invoices.data?.reduce((sum, inv) => (inv.status === 'pending' || inv.status === 'overdue') ? sum + (inv.total_ttc || 0) : sum, 0) || 0
  return NextResponse.json({
    revenue: totalRevenue, pending: pendingAmount,
    customers: customers.data?.length || 0, products: products.data?.length || 0, employees: employees.data?.length || 0,
    invoices: { total: invoices.data?.length || 0, paid: invoices.data?.filter(i => i.status === 'paid').length || 0, pending: invoices.data?.filter(i => i.status === 'pending').length || 0, overdue: invoices.data?.filter(i => i.status === 'overdue').length || 0 }
  })
}
