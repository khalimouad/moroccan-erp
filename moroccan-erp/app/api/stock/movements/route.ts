import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_MOVEMENTS = [
  { id: '1', number: 'MOV-2024-0056', date: '2024-02-18', type: 'IN', reason: 'Réception commande fournisseur', total_value: 34500, warehouses: { id: '1', name: 'Entrepôt Casablanca' } },
  { id: '2', number: 'MOV-2024-0055', date: '2024-02-17', type: 'OUT', reason: 'Livraison commande client SO-0048', total_value: 12500, warehouses: { id: '1', name: 'Entrepôt Casablanca' } },
  { id: '3', number: 'MOV-2024-0054', date: '2024-02-16', type: 'TRANSFER', reason: 'Transfert inter-entrepôts', total_value: 8750, warehouses: { id: '1', name: 'Entrepôt Casablanca' } },
  { id: '4', number: 'MOV-2024-0053', date: '2024-02-15', type: 'IN', reason: 'Retour client', total_value: 2400, warehouses: { id: '2', name: 'Entrepôt Rabat' } },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type')

  if (!supabase) {
    let data = DEMO_MOVEMENTS
    if (type) data = data.filter(m => m.type === type)
    return NextResponse.json({ data, total: data.length })
  }

  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  let query = supabase.from('stock_movements').select('id, number, date, type, reason, total_value, warehouses(id, name)').order('date', { ascending: false }).range((page - 1) * limit, page * limit - 1)
  if (type) query = query.eq('type', type)
  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(request: Request) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const body = await request.json()
  const { lines, ...movement } = body
  const { data: newMovement, error: movementError } = await supabase.from('stock_movements').insert([movement]).select().single()
  if (movementError) return NextResponse.json({ error: movementError.message }, { status: 400 })
  return NextResponse.json(newMovement, { status: 201 })
}
