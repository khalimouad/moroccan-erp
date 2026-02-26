import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '1': { id: '1', email: 'admin@example.ma', full_name: 'Administrateur Système', role_id: '1', role_name: 'Administrateur', active: true, last_login: '2024-01-28T09:15:00Z' },
  '2': { id: '2', email: 'comptable@example.ma', full_name: 'Hassan Berrada', role_id: '2', role_name: 'Comptable', active: true, last_login: '2024-01-27T14:30:00Z' },
  '3': { id: '3', email: 'rh@example.ma', full_name: 'Nadia Cherkaoui', role_id: '3', role_name: 'Responsable RH', active: true, last_login: '2024-01-26T11:00:00Z' },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('users').select('*, roles(name)').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('users').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('users').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
