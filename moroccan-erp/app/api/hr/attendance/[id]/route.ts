import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '1': { id: '1', employee_id: '1', employee_name: 'Ahmed Benali', date: '2024-01-15', check_in: '08:00', check_out: '17:00', status: 'present', notes: null, created_at: '2024-01-15T08:00:00Z', updated_at: '2024-01-15T17:00:00Z' },
  '2': { id: '2', employee_id: '2', employee_name: 'Fatima Zahra Alaoui', date: '2024-01-15', check_in: '08:15', check_out: '17:30', status: 'late', notes: 'Traffic delay', created_at: '2024-01-15T08:15:00Z', updated_at: '2024-01-15T17:30:00Z' },
  '3': { id: '3', employee_id: '3', employee_name: 'Youssef Mansouri', date: '2024-01-15', check_in: '08:00', check_out: '13:00', status: 'half_day', notes: 'Medical appointment', created_at: '2024-01-15T08:00:00Z', updated_at: '2024-01-15T13:00:00Z' },
  '4': { id: '4', employee_id: '1', employee_name: 'Ahmed Benali', date: '2024-01-16', check_in: '08:05', check_out: '17:10', status: 'present', notes: null, created_at: '2024-01-16T08:05:00Z', updated_at: '2024-01-16T17:10:00Z' },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('attendance').select('*, employees(first_name, last_name)').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('attendance').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('attendance').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
