import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_CUSTOMERS = [
  { id: '1', code: 'CLI001', name: 'Alpha Trading SARL', ice: '001234567000089', rc: 'RC-12345', city: 'Casablanca', phone: '+212 522 123 456', email: 'contact@alpha.ma', balance: 12500, active: true },
  { id: '2', code: 'CLI002', name: 'Beta Services', ice: '002345678000012', rc: 'RC-23456', city: 'Rabat', phone: '+212 537 654 321', email: 'info@beta.ma', balance: -8750, active: true },
  { id: '3', code: 'CLI003', name: 'Gamma Corp', ice: '003456789000034', rc: 'RC-34567', city: 'Marrakech', phone: '+212 524 987 654', email: 'gamma@example.ma', balance: 15200, active: true },
  { id: '6', code: 'CLI004', name: 'Delta Industries', ice: '006789012000090', rc: 'RC-45678', city: 'Fès', phone: '+212 535 234 567', email: 'delta@industries.ma', balance: 0, active: true },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search') || ''

  if (!supabase) {
    let data = DEMO_CUSTOMERS
    if (search) data = data.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.ice.includes(search))
    return NextResponse.json({ data, total: data.length, page: 1, limit: 50 })
  }

  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  let query = supabase.from('customers').select('id, code, name, ice, rc, city, phone, email, balance, active', { count: 'exact' }).order('name').range((page - 1) * limit, page * limit - 1)
  if (search) query = query.or(`name.ilike.%${search}%,ice.ilike.%${search}%,code.ilike.%${search}%`)
  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count, page, limit })
}

export async function POST(request: Request) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const body = await request.json()
  const { data, error } = await supabase.from('customers').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
