import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_PAYROLL = [
  { id: '1', period_month: 12, period_year: 2023, run_date: '2023-12-28', total_gross: 450000, total_net: 337500, total_employees: 25, status: 'paid', notes: 'End of year bonuses included', created_at: '2023-12-28T10:00:00Z', updated_at: '2024-01-05T14:30:00Z' },
  { id: '2', period_month: 1, period_year: 2024, run_date: '2024-01-28', total_gross: 468000, total_net: 351000, total_employees: 26, status: 'paid', notes: null, created_at: '2024-01-28T09:00:00Z', updated_at: '2024-02-02T11:00:00Z' },
  { id: '3', period_month: 2, period_year: 2024, run_date: '2024-02-28', total_gross: 470000, total_net: 352500, total_employees: 26, status: 'validated', notes: null, created_at: '2024-02-28T10:00:00Z', updated_at: '2024-02-28T10:00:00Z' },
  { id: '4', period_month: 3, period_year: 2024, run_date: '2024-03-25', total_gross: 472000, total_net: 354000, total_employees: 27, status: 'draft', notes: 'New hire added', created_at: '2024-03-25T11:00:00Z', updated_at: '2024-03-25T11:00:00Z' },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_PAYROLL, total: DEMO_PAYROLL.length })
  const { data, error, count } = await supabase.from('payroll').select('*', { count: 'exact' }).order('period_year', { ascending: false }).order('period_month', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('payroll').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
