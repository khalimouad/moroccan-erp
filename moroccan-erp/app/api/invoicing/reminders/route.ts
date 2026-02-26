import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_REMINDERS = [
  { id: '1', invoice_id: 'INV-2024-005', customer: 'Atlas Construction SA', amount_due: 87500, level: 1, sent_at: '2024-02-15', channel: 'email', status: 'sent' },
  { id: '2', invoice_id: 'INV-2024-007', customer: 'Maghreb Distribution', amount_due: 34200, level: 2, sent_at: '2024-03-01', channel: 'email', status: 'sent' },
  { id: '3', invoice_id: 'INV-2024-009', customer: 'Souss Industries', amount_due: 120000, level: 1, sent_at: null, channel: 'email', status: 'draft' },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_REMINDERS, total: DEMO_REMINDERS.length })
  const { data, error, count } = await supabase.from('reminders').select('*, invoices(number, customer_name)', { count: 'exact' }).order('sent_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('reminders').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
