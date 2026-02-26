import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '1': {
    id: '1',
    invoice_number: 'FAC-2024-001',
    customer_id: '1',
    customer_name: 'Alpha Trading SARL',
    invoice_date: '2024-01-15',
    due_date: '2024-02-14',
    total_ht: 50000,
    total_vat: 10000,
    total_ttc: 60000,
    status: 'sent',
    payment_status: 'unpaid',
    notes: null,
    lines: [
      { id: '1', product_id: '1', product_name: 'Product A', description: 'Premium quality', quantity: 10, unit_price: 4000, vat_rate: 20, total_ht: 40000, total_vat: 8000, total_ttc: 48000 },
      { id: '2', product_id: '2', product_name: 'Product B', description: null, quantity: 20, unit_price: 500, vat_rate: 20, total_ht: 10000, total_vat: 2000, total_ttc: 12000 },
    ],
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
  '2': {
    id: '2',
    invoice_number: 'FAC-2024-002',
    customer_id: '2',
    customer_name: 'Beta Services',
    invoice_date: '2024-01-20',
    due_date: '2024-02-19',
    total_ht: 25000,
    total_vat: 5000,
    total_ttc: 30000,
    status: 'paid',
    payment_status: 'paid',
    notes: 'Paid in full',
    lines: [
      { id: '3', product_id: '3', product_name: 'Service Package', description: 'Monthly subscription', quantity: 1, unit_price: 25000, vat_rate: 20, total_ht: 25000, total_vat: 5000, total_ttc: 30000 },
    ],
    created_at: '2024-01-20T09:00:00Z',
    updated_at: '2024-01-25T14:30:00Z',
  },
  '3': {
    id: '3',
    invoice_number: 'FAC-2024-003',
    customer_id: '3',
    customer_name: 'Gamma Corp',
    invoice_date: '2024-02-01',
    due_date: '2024-03-02',
    total_ht: 75000,
    total_vat: 15000,
    total_ttc: 90000,
    status: 'draft',
    payment_status: 'unpaid',
    notes: 'Pending approval',
    lines: [
      { id: '4', product_id: '4', product_name: 'Enterprise Solution', description: 'Custom implementation', quantity: 1, unit_price: 75000, vat_rate: 20, total_ht: 75000, total_vat: 15000, total_ttc: 90000 },
    ],
    created_at: '2024-02-01T11:00:00Z',
    updated_at: '2024-02-01T11:00:00Z',
  },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('invoices').select('*, invoice_lines(*), customers(name)').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('invoices').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('invoices').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
