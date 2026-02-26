import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_SOCIAL = [
  { id: '1', type: 'amo', period_month: 12, period_year: 2023, declaration_date: '2024-01-10', total_amount: 22500, status: 'paid', payment_date: '2024-01-15', reference: 'AMO-2023-12', created_at: '2024-01-10T10:00:00Z', updated_at: '2024-01-15T14:30:00Z' },
  { id: '2', type: 'cimr', period_month: 12, period_year: 2023, declaration_date: '2024-01-10', total_amount: 18000, status: 'paid', payment_date: '2024-01-15', reference: 'CIMR-2023-12', created_at: '2024-01-10T10:00:00Z', updated_at: '2024-01-15T14:30:00Z' },
  { id: '3', type: 'mutuelle', period_month: 1, period_year: 2024, declaration_date: '2024-02-08', total_amount: 15600, status: 'submitted', payment_date: null, reference: 'MUT-2024-01', created_at: '2024-02-08T09:00:00Z', updated_at: '2024-02-08T09:00:00Z' },
  { id: '4', type: 'amo', period_month: 1, period_year: 2024, declaration_date: '2024-02-08', total_amount: 23400, status: 'submitted', payment_date: null, reference: 'AMO-2024-01', created_at: '2024-02-08T09:00:00Z', updated_at: '2024-02-08T09:00:00Z' },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_SOCIAL, total: DEMO_SOCIAL.length })
  const { data, error, count } = await supabase.from('social_declarations').select('*', { count: 'exact' }).order('period_year', { ascending: false }).order('period_month', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('social_declarations').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
