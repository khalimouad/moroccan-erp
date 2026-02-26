import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '3111': { number: '3111', name_fr: 'Marchandises', name_ar: 'بضائع', class: 3, parent: null, allow_entry: true },
  '4111': { number: '4111', name_fr: 'Fournisseurs', name_ar: 'موردون', class: 4, parent: '411', allow_entry: true },
  '5141': { number: '5141', name_fr: 'Banques (soldes débiteurs)', name_ar: 'بنوك', class: 5, parent: '514', allow_entry: true },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('chart_of_accounts').select('*').eq('number', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('chart_of_accounts').update(body).eq('number', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('chart_of_accounts').delete().eq('number', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
