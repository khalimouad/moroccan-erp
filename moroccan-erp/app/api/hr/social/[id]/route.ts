import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '1': { id: '1', type: 'amo', period_month: 12, period_year: 2023, declaration_date: '2024-01-10', total_amount: 22500, status: 'paid', payment_date: '2024-01-15', reference: 'AMO-2023-12', created_at: '2024-01-10T10:00:00Z', updated_at: '2024-01-15T14:30:00Z' },
  '2': { id: '2', type: 'cimr', period_month: 12, period_year: 2023, declaration_date: '2024-01-10', total_amount: 18000, status: 'paid', payment_date: '2024-01-15', reference: 'CIMR-2023-12', created_at: '2024-01-10T10:00:00Z', updated_at: '2024-01-15T14:30:00Z' },
  '3': { id: '3', type: 'mutuelle', period_month: 1, period_year: 2024, declaration_date: '2024-02-08', total_amount: 15600, status: 'submitted', payment_date: null, reference: 'MUT-2024-01', created_at: '2024-02-08T09:00:00Z', updated_at: '2024-02-08T09:00:00Z' },
  '4': { id: '4', type: 'amo', period_month: 1, period_year: 2024, declaration_date: '2024-02-08', total_amount: 23400, status: 'submitted', payment_date: null, reference: 'AMO-2024-01', created_at: '2024-02-08T09:00:00Z', updated_at: '2024-02-08T09:00:00Z' },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('social_declarations').select('*').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('social_declarations').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('social_declarations').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
