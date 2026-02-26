import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_PURCHASE_INVOICES = [
  { id: '1', number: 'FA-2024-0142', supplier: 'Atlas Fournitures SARL', supplier_id: 'FRN-001', date: '2024-01-10', due_date: '2024-02-10', amount_ht: 37500, tva: 7500, amount_ttc: 45000, paid_amount: 45000, status: 'paid' },
  { id: '2', number: 'FA-2024-0178', supplier: 'TechMaroc Distribution', supplier_id: 'FRN-002', date: '2024-01-18', due_date: '2024-02-18', amount_ht: 20833, tva: 4167, amount_ttc: 25000, paid_amount: 0, status: 'pending' },
  { id: '3', number: 'FA-2024-0201', supplier: 'Imprimerie Sebou', supplier_id: 'FRN-003', date: '2024-01-22', due_date: '2024-02-22', amount_ht: 8333, tva: 1667, amount_ttc: 10000, paid_amount: 0, status: 'overdue' },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_PURCHASE_INVOICES, total: DEMO_PURCHASE_INVOICES.length })
  const { data, error, count } = await supabase.from('purchase_invoices').select('*, suppliers(name)', { count: 'exact' }).order('date', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('purchase_invoices').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
