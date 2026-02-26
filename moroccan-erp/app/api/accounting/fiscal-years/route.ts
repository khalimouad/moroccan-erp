import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_FISCAL_YEARS = [
  { id: '1', year: 2024, start_date: '2024-01-01', end_date: '2024-12-31', status: 'open', opening_balance: 0 },
  { id: '2', year: 2023, start_date: '2023-01-01', end_date: '2023-12-31', status: 'closed', opening_balance: 0 },
  { id: '3', year: 2022, start_date: '2022-01-01', end_date: '2022-12-31', status: 'closed', opening_balance: 0 },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_FISCAL_YEARS, total: DEMO_FISCAL_YEARS.length })
  const { data, error, count } = await supabase.from('fiscal_years').select('*', { count: 'exact' }).order('year', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('fiscal_years').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
