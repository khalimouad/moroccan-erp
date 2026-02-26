import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_SUPPLIERS = [
  { id: '1', code: 'FRN001', name: 'SOPRIAM', ice: '004567890000056', rc: 'RC-56789', city: 'Casablanca', phone: '+212 522 345 678', email: 'achats@sopriam.ma', balance: 34500, active: true },
  { id: '2', code: 'FRN002', name: 'CMR Industries', ice: '005678901000078', rc: 'RC-67890', city: 'Tanger', phone: '+212 539 876 543', email: 'cmr@industries.ma', balance: 12800, active: true },
  { id: '3', code: 'FRN003', name: 'Atlas Commerce', ice: '007890123000012', rc: 'RC-78901', city: 'Casablanca', phone: '+212 522 456 789', email: 'atlas@commerce.ma', balance: 8900, active: true },
  { id: '4', code: 'FRN004', name: 'Ménara Trading', ice: '008901234000034', rc: 'RC-89012', city: 'Marrakech', phone: '+212 524 567 890', email: 'menara@trading.ma', balance: 5600, active: true },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search') || ''

  if (!supabase) {
    let data = DEMO_SUPPLIERS
    if (search) data = data.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.ice.includes(search))
    return NextResponse.json({ data })
  }

  let query = supabase.from('suppliers').select('id, code, name, ice, rc, city, phone, email, balance, active').order('name')
  if (search) query = query.or(`name.ilike.%${search}%,ice.ilike.%${search}%`)
  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data })
}

export async function POST(request: Request) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const body = await request.json()
  const { data, error } = await supabase.from('suppliers').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
