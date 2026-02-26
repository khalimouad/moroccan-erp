import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_EMPLOYEES: Record<string, object> = {
  '1': { id: '1', employee_number: 'EMP-001', first_name: 'Mohammed', last_name: 'Alami', cin: 'AB123456', cnss: '1234567', department: 'Direction', position: 'Directeur Général', hire_date: '2018-01-15', base_salary: 25000, transport_allowance: 1000, meal_allowance: 500, other_allowances: 0, family_situation: 'married', spouse_working: true, dependent_children: 2, phone: '+212 661 123 456', email: 'm.alami@company.ma', active: true },
  '2': { id: '2', employee_number: 'EMP-002', first_name: 'Fatima', last_name: 'Benali', cin: 'CD234567', cnss: '2345678', department: 'Comptabilité', position: 'Chef Comptable', hire_date: '2019-03-01', base_salary: 15000, transport_allowance: 800, meal_allowance: 400, other_allowances: 0, family_situation: 'married', spouse_working: false, dependent_children: 1, phone: '+212 662 234 567', email: 'f.benali@company.ma', active: true },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const emp = DEMO_EMPLOYEES[params.id]
    if (!emp) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(emp)
  }
  const { data, error } = await supabase.from('employees').select('*').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('employees').update(body).eq('id', params.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const { error } = await supabase.from('employees').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
