import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '1': { id: '1', invoice_id: 'INV-2024-005', customer: 'Atlas Construction SA', amount_due: 87500, level: 1, sent_at: '2024-02-15', channel: 'email', status: 'sent', message: 'Madame, Monsieur,\n\nNous vous rappelons que votre facture INV-2024-005 d\'un montant de 87 500 MAD est arrivée à échéance.\n\nCordialement' },
  '2': { id: '2', invoice_id: 'INV-2024-007', customer: 'Maghreb Distribution', amount_due: 34200, level: 2, sent_at: '2024-03-01', channel: 'email', status: 'sent', message: 'Deuxième rappel...' },
  '3': { id: '3', invoice_id: 'INV-2024-009', customer: 'Souss Industries', amount_due: 120000, level: 1, sent_at: null, channel: 'email', status: 'draft', message: '' },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('reminders').select('*, invoices(number, customer_name)').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('reminders').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('reminders').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
