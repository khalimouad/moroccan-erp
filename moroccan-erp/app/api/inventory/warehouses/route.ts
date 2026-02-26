import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_WAREHOUSES = [
  { id: '1', code: 'MAG-PRIN', name: 'Magasin Principal', address: '123 Zone Industrielle', city: 'Casablanca', capacity: 5000, active: true },
  { id: '2', code: 'MAG-NORD', name: 'Dépôt Nord', address: '45 Rue des Entrepôts', city: 'Rabat', capacity: 2000, active: true },
  { id: '3', code: 'MAG-SUD', name: 'Dépôt Sud', address: '78 Avenue du Commerce', city: 'Marrakech', capacity: 1500, active: true },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_WAREHOUSES, total: DEMO_WAREHOUSES.length })
  const { data, error, count } = await supabase.from('warehouses').select('*', { count: 'exact' }).order('code')
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('warehouses').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
