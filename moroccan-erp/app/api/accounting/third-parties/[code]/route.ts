import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  'CL-001': { code: 'CL-001', name: 'Société Atlas SARL', ice: '001234567890123', type: 'client', city: 'Casablanca', balance: 51000, phone: '+212 5 22 12 34 56' },
  'FRN-001': { code: 'FRN-001', name: 'Atlas Fournitures SARL', ice: '003456789012345', type: 'supplier', city: 'Casablanca', balance: -45000, phone: '+212 5 22 34 56 78' },
}

export async function GET(_req: Request, { params }: { params: { code: string } }) {
  if (!supabase) {
    const item = DEMO[params.code] || { code: params.code, name: 'Tiers demo', type: 'client', balance: 0 }
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('third_parties').select('*').eq('code', params.code).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { code: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('third_parties').update(body).eq('code', params.code).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { code: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('third_parties').delete().eq('code', params.code)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
