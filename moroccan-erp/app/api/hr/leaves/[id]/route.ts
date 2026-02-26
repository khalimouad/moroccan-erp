import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '1': { id: '1', employee_id: '1', employee_name: 'Ahmed Benali', type: 'annual', start_date: '2024-07-15', end_date: '2024-07-26', days: 10, reason: 'Congé annuel', status: 'approved', approved_by: 'Direction', approved_at: '2024-07-01' },
  '2': { id: '2', employee_id: '3', employee_name: 'Youssef Mansouri', type: 'sick', start_date: '2024-02-05', end_date: '2024-02-07', days: 3, reason: 'Maladie', status: 'approved', approved_by: 'RH', approved_at: '2024-02-05' },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('leaves').select('*, employees(first_name, last_name)').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('leaves').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('leaves').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
