import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_ATTENDANCE = [
  { id: '1', employee_id: '1', employee_name: 'Ahmed Benali', date: '2024-01-15', check_in: '08:00', check_out: '17:00', status: 'present', notes: null, created_at: '2024-01-15T08:00:00Z', updated_at: '2024-01-15T17:00:00Z' },
  { id: '2', employee_id: '2', employee_name: 'Fatima Zahra Alaoui', date: '2024-01-15', check_in: '08:15', check_out: '17:30', status: 'late', notes: 'Traffic delay', created_at: '2024-01-15T08:15:00Z', updated_at: '2024-01-15T17:30:00Z' },
  { id: '3', employee_id: '3', employee_name: 'Youssef Mansouri', date: '2024-01-15', check_in: '08:00', check_out: '13:00', status: 'half_day', notes: 'Medical appointment', created_at: '2024-01-15T08:00:00Z', updated_at: '2024-01-15T13:00:00Z' },
  { id: '4', employee_id: '1', employee_name: 'Ahmed Benali', date: '2024-01-16', check_in: '08:05', check_out: '17:10', status: 'present', notes: null, created_at: '2024-01-16T08:05:00Z', updated_at: '2024-01-16T17:10:00Z' },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_ATTENDANCE, total: DEMO_ATTENDANCE.length })
  const { data, error, count } = await supabase.from('attendance').select('*, employees(first_name, last_name)', { count: 'exact' }).order('date', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('attendance').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
