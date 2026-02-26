import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '1': { id: '1', employee_id: '1', employee_name: 'Ahmed Benali', type: 'CDI', start_date: '2022-03-01', end_date: null, gross_salary: 12000, trial_period_months: 3, status: 'active', conditions: '' },
  '2': { id: '2', employee_id: '2', employee_name: 'Fatima Zahra Alaoui', type: 'CDI', start_date: '2021-01-15', end_date: null, gross_salary: 18000, trial_period_months: 3, status: 'active', conditions: '' },
  '3': { id: '3', employee_id: '3', employee_name: 'Youssef Mansouri', type: 'CDD', start_date: '2024-01-01', end_date: '2024-12-31', gross_salary: 9500, trial_period_months: 1, status: 'active', conditions: 'Renouvellement possible' },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('contracts').select('*, employees(first_name, last_name)').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('contracts').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('contracts').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
