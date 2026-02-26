import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  'FOUR001': {
    code: 'FOUR001',
    name: 'TechSupply SARL',
    legal_name: 'TechSupply Société à Responsabilité Limitée',
    ice: '001234567000089',
    tax_id: 'IF-12345678',
    email: 'contact@techsupply.ma',
    phone: '+212 522 123 456',
    address: '123 Bd Mohammed V',
    city: 'Casablanca',
    country: 'Morocco',
    payment_terms: 30,
    credit_limit: 100000,
    active: true,
    notes: 'Preferred supplier for IT equipment',
    created_at: '2023-01-15T10:00:00Z',
    updated_at: '2024-01-10T14:30:00Z',
  },
  'FOUR002': {
    code: 'FOUR002',
    name: 'Office Plus',
    legal_name: 'Office Plus SARL AU',
    ice: '002345678000012',
    tax_id: 'IF-23456789',
    email: 'info@officeplus.ma',
    phone: '+212 537 654 321',
    address: '45 Avenue Hassan II',
    city: 'Rabat',
    country: 'Morocco',
    payment_terms: 45,
    credit_limit: 50000,
    active: true,
    notes: null,
    created_at: '2023-02-20T09:00:00Z',
    updated_at: '2023-12-15T11:00:00Z',
  },
  'FOUR003': {
    code: 'FOUR003',
    name: 'Industrial Supplies Co',
    legal_name: 'Industrial Supplies Company SA',
    ice: '003456789000034',
    tax_id: 'IF-34567890',
    email: 'sales@industrial.ma',
    phone: '+212 524 987 654',
    address: '78 Zone Industrielle',
    city: 'Marrakech',
    country: 'Morocco',
    payment_terms: 60,
    credit_limit: 150000,
    active: true,
    notes: 'Large orders only',
    created_at: '2023-03-10T11:00:00Z',
    updated_at: '2024-02-05T16:00:00Z',
  },
}

export async function GET(_req: Request, { params }: { params: { code: string } }) {
  if (!supabase) {
    const item = DEMO[params.code]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('suppliers').select('*').eq('code', params.code).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { code: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('suppliers').update(body).eq('code', params.code).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { code: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('suppliers').delete().eq('code', params.code)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
