import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_THIRD_PARTIES = [
  { id: '1', code: 'CLI001', name: 'Alpha Trading SARL', type: 'customer', ice: '001234567000089', city: 'Casablanca', phone: '+212 522 123 456', email: 'contact@alpha.ma', is_active: true },
  { id: '2', code: 'CLI002', name: 'Beta Services', type: 'customer', ice: '002345678000012', city: 'Rabat', phone: '+212 537 654 321', email: 'info@beta.ma', is_active: true },
  { id: '3', code: 'CLI003', name: 'Gamma Corp', type: 'customer', ice: '003456789000034', city: 'Marrakech', phone: '+212 524 987 654', email: 'gamma@example.ma', is_active: true },
  { id: '4', code: 'FRN001', name: 'SOPRIAM', type: 'supplier', ice: '004567890000056', city: 'Casablanca', phone: '+212 522 345 678', email: 'achats@sopriam.ma', is_active: true },
  { id: '5', code: 'FRN002', name: 'CMR Industries', type: 'supplier', ice: '005678901000078', city: 'Tanger', phone: '+212 539 876 543', email: 'cmr@industries.ma', is_active: true },
  { id: '6', code: 'CLI004', name: 'Delta Industries', type: 'customer', ice: '006789012000090', city: 'Fès', phone: '+212 535 234 567', email: 'delta@industries.ma', is_active: true },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search')
  const type = searchParams.get('type')

  if (!supabase) {
    let data = DEMO_THIRD_PARTIES
    if (search) data = data.filter(t => t.name.toLowerCase().includes(search.toLowerCase()))
    if (type && type !== 'both') data = data.filter(t => t.type === type)
    return NextResponse.json({ data, total: data.length })
  }

  let query = supabase.from('third_parties').select('id, code, name, type, ice, city, phone, email, is_active', { count: 'exact' }).eq('is_active', true).order('name')
  if (search) query = query.ilike('name', `%${search}%`)
  if (type && type !== 'both') query = query.eq('type', type)
  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(request: Request) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const body = await request.json()
  if (!body.name?.trim()) return NextResponse.json({ error: 'Le nom est obligatoire' }, { status: 400 })
  const type = body.type === 'both' ? 'customer' : (body.type || 'other')
  const paymentTerms = parseInt(String(body.paymentTerms || '30')) || 30
  const { data, error } = await supabase.from('third_parties').insert([{ type, code: body.code || null, name: body.name.trim(), ice: body.ice || null, address: body.address || null, city: body.city || null, phone: body.phone || null, email: body.email || null, payment_terms: paymentTerms, is_active: body.active !== false }]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
