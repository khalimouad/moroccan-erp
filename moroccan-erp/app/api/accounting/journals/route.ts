import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_JOURNALS = [
  { id: '1', code: 'VTE', name: 'Journal des Ventes', type: 'sales' },
  { id: '2', code: 'ACH', name: 'Journal des Achats', type: 'purchases' },
  { id: '3', code: 'TRE', name: 'Journal de Trésorerie', type: 'bank' },
  { id: '4', code: 'OD', name: 'Journal des Opérations Diverses', type: 'miscellaneous' },
  { id: '5', code: 'AN', name: "Journal d'À-Nouveaux", type: 'opening' },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_JOURNALS, total: DEMO_JOURNALS.length })
  const { data, error, count } = await supabase.from('journals').select('*', { count: 'exact' }).order('code')
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('journals').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
