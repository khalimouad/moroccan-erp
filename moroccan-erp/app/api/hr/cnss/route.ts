import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_CNSS = [
  { id: '1', period_month: 12, period_year: 2023, declaration_date: '2024-01-10', total_employees: 25, total_salary: 450000, cnss_amount: 67500, status: 'paid', payment_date: '2024-01-15', reference: 'CNSS-2023-12', created_at: '2024-01-10T10:00:00Z', updated_at: '2024-01-15T14:30:00Z' },
  { id: '2', period_month: 1, period_year: 2024, declaration_date: '2024-02-08', total_employees: 26, total_salary: 468000, cnss_amount: 70200, status: 'submitted', payment_date: null, reference: 'CNSS-2024-01', created_at: '2024-02-08T09:00:00Z', updated_at: '2024-02-08T09:00:00Z' },
  { id: '3', period_month: 2, period_year: 2024, declaration_date: '2024-03-05', total_employees: 26, total_salary: 470000, cnss_amount: 70500, status: 'draft', payment_date: null, reference: null, created_at: '2024-03-05T11:00:00Z', updated_at: '2024-03-05T11:00:00Z' },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_CNSS, total: DEMO_CNSS.length })
  const { data, error, count } = await supabase.from('cnss_declarations').select('*', { count: 'exact' }).order('period_year', { ascending: false }).order('period_month', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('cnss_declarations').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
