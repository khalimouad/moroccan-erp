import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_CONTRACTS = [
  { id: '1', employee_id: '1', employee_name: 'Ahmed Benali', type: 'CDI', start_date: '2022-03-01', end_date: null, gross_salary: 12000, trial_period_months: 3, status: 'active' },
  { id: '2', employee_id: '2', employee_name: 'Fatima Zahra Alaoui', type: 'CDI', start_date: '2021-01-15', end_date: null, gross_salary: 18000, trial_period_months: 3, status: 'active' },
  { id: '3', employee_id: '3', employee_name: 'Youssef Mansouri', type: 'CDD', start_date: '2024-01-01', end_date: '2024-12-31', gross_salary: 9500, trial_period_months: 1, status: 'active' },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_CONTRACTS, total: DEMO_CONTRACTS.length })
  const { data, error, count } = await supabase.from('contracts').select('*, employees(first_name, last_name)', { count: 'exact' }).order('start_date', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('contracts').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
