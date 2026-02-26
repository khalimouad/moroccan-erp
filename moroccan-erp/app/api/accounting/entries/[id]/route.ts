import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  'EC-2024-0001': { id: 'EC-2024-0001', date: '2024-01-15', journal: 'VTE', description: 'Facture FAC-2024-001', status: 'posted', total_debit: 51000, total_credit: 51000, lines: [
    { account: '3412', label: 'Client Atlas', debit: 51000, credit: 0 },
    { account: '7111', label: 'Ventes marchandises', debit: 0, credit: 42500 },
    { account: '4456', label: 'TVA collectée', debit: 0, credit: 8500 },
  ]},
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id] || { id: params.id, date: '2024-01-01', journal: 'OD', description: 'Écriture demo', status: 'draft', total_debit: 0, total_credit: 0, lines: [] }
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('accounting_entries').select('*, lines:entry_lines(*)').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('accounting_entries').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('accounting_entries').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
