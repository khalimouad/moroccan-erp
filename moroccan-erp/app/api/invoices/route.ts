import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_INVOICES = [
  { id: '1', number: 'FAC-2024-0048', date: '2024-02-18', due_date: '2024-03-18', status: 'paid', total_ht: 10416.67, total_tva: 2083.33, total_ttc: 12500, paid_amount: 12500, customers: { id: '1', name: 'Alpha Trading SARL', ice: '001234567000089' } },
  { id: '2', number: 'FAC-2024-0047', date: '2024-02-17', due_date: '2024-03-17', status: 'pending', total_ht: 7291.67, total_tva: 1458.33, total_ttc: 8750, paid_amount: 0, customers: { id: '2', name: 'Beta Services', ice: '002345678000012' } },
  { id: '3', number: 'FAC-2024-0046', date: '2024-02-10', due_date: '2024-02-25', status: 'overdue', total_ht: 12666.67, total_tva: 2533.33, total_ttc: 15200, paid_amount: 0, customers: { id: '3', name: 'Gamma Corp', ice: '003456789000034' } },
  { id: '4', number: 'FAC-2024-0045', date: '2024-02-16', due_date: '2024-03-16', status: 'paid', total_ht: 5333.33, total_tva: 1066.67, total_ttc: 6400, paid_amount: 6400, customers: { id: '6', name: 'Delta Industries', ice: '006789012000090' } },
  { id: '5', number: 'FAC-2024-0044', date: '2024-02-15', due_date: '2024-03-15', status: 'pending', total_ht: 18416.67, total_tva: 3683.33, total_ttc: 22100, paid_amount: 0, customers: { id: '2', name: 'Beta Services', ice: '002345678000012' } },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  const status = searchParams.get('status')

  if (!supabase) {
    let data = DEMO_INVOICES
    if (status) data = data.filter(i => i.status === status)
    return NextResponse.json({ data, total: data.length })
  }

  let query = supabase.from('invoices').select('id, number, date, due_date, status, total_ht, total_tva, total_ttc, paid_amount, customers(id, name, ice)', { count: 'exact' }).order('date', { ascending: false }).range((page - 1) * limit, page * limit - 1)
  if (status) query = query.eq('status', status)
  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(request: Request) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const body = await request.json()
  const { lines, ...invoice } = body
  const { data: newInvoice, error: invoiceError } = await supabase.from('invoices').insert([invoice]).select().single()
  if (invoiceError) return NextResponse.json({ error: invoiceError.message }, { status: 400 })
  if (lines?.length > 0) {
    await supabase.from('invoice_lines').insert(lines.map((l: any) => ({ ...l, invoice_id: newInvoice.id })))
  }
  return NextResponse.json(newInvoice, { status: 201 })
}
