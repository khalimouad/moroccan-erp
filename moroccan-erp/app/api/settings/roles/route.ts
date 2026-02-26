import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_ROLES = [
  { id: '1', name: 'Administrateur', description: 'Accès complet à toutes les fonctionnalités', permissions: ['*'], users_count: 2 },
  { id: '2', name: 'Comptable', description: 'Accès aux modules comptabilité et facturation', permissions: ['accounting.*', 'invoicing.*'], users_count: 3 },
  { id: '3', name: 'Responsable RH', description: 'Gestion des ressources humaines', permissions: ['hr.*'], users_count: 1 },
  { id: '4', name: 'Commercial', description: 'Accès aux ventes et clients', permissions: ['sales.*', 'invoicing.read'], users_count: 4 },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_ROLES, total: DEMO_ROLES.length })
  const { data, error, count } = await supabase.from('roles').select('*', { count: 'exact' }).order('name')
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('roles').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
