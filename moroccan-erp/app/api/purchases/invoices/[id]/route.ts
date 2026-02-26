import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '1': {
    id: '1',
    invoice_number: 'FACH-2024-001',
    supplier_id: '1',
    supplier_name: 'TechSupply SARL',
    invoice_date: '2024-01-15',
    due_date: '2024-02-14',
    total_ht: 25000,
    total_vat: 5000,
    total_ttc: 30000,
    status: 'validated',
    payment_status: 'unpaid',
    notes: null,
    lines: [
      { id: '1', product_id: '1', product_name: 'Laptop Dell XPS 15', quantity: 5, unit_price: 4000, vat_rate: 20, total_ht: 20000, total_vat: 4000, total_ttc: 24000 },
      { id: '2', product_id: '2', product_name: 'Mouse Logitech MX', quantity: 10, unit_price: 500, vat_rate: 20, total_ht: 5000, total_vat: 1000, total_ttc: 6000 },
    ],
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
  '2': {
    id: '2',
    invoice_number: 'FACH-2024-002',
    supplier_id: '2',
    supplier_name: 'Office Plus',
    invoice_date: '2024-01-20',
    due_date: '2024-02-19',
    total_ht: 8500,
    total_vat: 1700,
    total_ttc: 10200,
    status: 'paid',
    payment_status: 'paid',
    notes: 'Paid by bank transfer',
    lines: [
      { id: '3', product_id: '3', product_name: 'Office Chair Ergonomic', quantity: 10, unit_price: 850, vat_rate: 20, total_ht: 8500, total_vat: 1700, total_ttc: 10200 },
    ],
    created_at: '2024-01-20T09:00:00Z',
    updated_at: '2024-01-25T14:30:00Z',
  },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('purchase_invoices').select('*, purchase_invoice_lines(*), suppliers(name)').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('purchase_invoices').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('purchase_invoices').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
