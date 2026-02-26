import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '1': { id: '1', period_month: 12, period_year: 2023, declaration_date: '2024-01-10', total_employees: 25, total_salary: 450000, cnss_amount: 67500, status: 'paid', payment_date: '2024-01-15', reference: 'CNSS-2023-12', created_at: '2024-01-10T10:00:00Z', updated_at: '2024-01-15T14:30:00Z' },
  '2': { id: '2', period_month: 1, period_year: 2024, declaration_date: '2024-02-08', total_employees: 26, total_salary: 468000, cnss_amount: 70200, status: 'submitted', payment_date: null, reference: 'CNSS-2024-01', created_at: '2024-02-08T09:00:00Z', updated_at: '2024-02-08T09:00:00Z' },
  '3': { id: '3', period_month: 2, period_year: 2024, declaration_date: '2024-03-05', total_employees: 26, total_salary: 470000, cnss_amount: 70500, status: 'draft', payment_date: null, reference: null, created_at: '2024-03-05T11:00:00Z', updated_at: '2024-03-05T11:00:00Z' },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('cnss_declarations').select('*').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('cnss_declarations').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('cnss_declarations').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
