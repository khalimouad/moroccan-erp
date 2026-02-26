import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  'PRD-001': { sku: 'PRD-001', name: 'Produit Alpha', category_id: 'CAT-001', unit: 'PCS', stock: 156, min_stock: 20, price_ht: 375, vat_rate: 20, active: true },
  'PRD-002': { sku: 'PRD-002', name: 'Produit Beta', category_id: 'CAT-002', unit: 'KG', stock: 12, min_stock: 25, price_ht: 100, vat_rate: 20, active: true },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('products').select('*').eq('sku', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('products').update(body).eq('sku', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('products').delete().eq('sku', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
