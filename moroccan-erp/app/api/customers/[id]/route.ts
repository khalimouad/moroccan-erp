import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_CUSTOMERS: Record<string, any> = {
  '1': { id: '1', code: 'CLI001', name: 'Alpha Trading SARL', ice: '001234567000089', rc: 'RC-12345', city: 'Casablanca', phone: '+212 522 123 456', email: 'contact@alpha.ma', balance: 12500, active: true },
  '2': { id: '2', code: 'CLI002', name: 'Beta Services', ice: '002345678000012', rc: 'RC-23456', city: 'Rabat', phone: '+212 537 654 321', email: 'info@beta.ma', balance: -8750, active: true },
}

export async function GET(request: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json(DEMO_CUSTOMERS[params.id] || { error: 'Not found' }, { status: DEMO_CUSTOMERS[params.id] ? 200 : 404 })
  const { data, error } = await supabase.from('customers').select('*').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const body = await request.json()
  const { data, error } = await supabase.from('customers').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const { error } = await supabase.from('customers').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
