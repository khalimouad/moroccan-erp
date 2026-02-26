import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_EMPLOYEES = [
  { id: '1', employee_number: 'EMP-001', first_name: 'Mohammed', last_name: 'Alami', cin: 'AB123456', cnss: '1234567', department: 'Direction', position: 'Directeur Général', hire_date: '2018-01-15', base_salary: 25000, transport_allowance: 1000, meal_allowance: 500, other_allowances: 0, family_situation: 'married', spouse_working: true, dependent_children: 2, phone: '+212 661 123 456', email: 'm.alami@company.ma', active: true },
  { id: '2', employee_number: 'EMP-002', first_name: 'Fatima', last_name: 'Benali', cin: 'CD234567', cnss: '2345678', department: 'Comptabilité', position: 'Chef Comptable', hire_date: '2019-03-01', base_salary: 15000, transport_allowance: 800, meal_allowance: 400, other_allowances: 0, family_situation: 'married', spouse_working: false, dependent_children: 1, phone: '+212 662 234 567', email: 'f.benali@company.ma', active: true },
  { id: '3', employee_number: 'EMP-003', first_name: 'Karim', last_name: 'Tazi', cin: 'EF345678', cnss: '3456789', department: 'Commercial', position: 'Responsable Commercial', hire_date: '2020-06-15', base_salary: 12000, transport_allowance: 1200, meal_allowance: 400, other_allowances: 500, family_situation: 'single', spouse_working: false, dependent_children: 0, phone: '+212 663 345 678', email: 'k.tazi@company.ma', active: true },
  { id: '4', employee_number: 'EMP-004', first_name: 'Aicha', last_name: 'Idrissi', cin: 'GH456789', cnss: '4567890', department: 'RH', position: 'Responsable RH', hire_date: '2021-09-01', base_salary: 11000, transport_allowance: 800, meal_allowance: 400, other_allowances: 0, family_situation: 'single', spouse_working: false, dependent_children: 0, phone: '+212 664 456 789', email: 'a.idrissi@company.ma', active: true },
  { id: '5', employee_number: 'EMP-005', first_name: 'Youssef', last_name: 'Mansouri', cin: 'IJ567890', cnss: '5678901', department: 'Logistique', position: 'Responsable Stock', hire_date: '2022-02-15', base_salary: 9000, transport_allowance: 800, meal_allowance: 400, other_allowances: 0, family_situation: 'married', spouse_working: true, dependent_children: 3, phone: '+212 665 567 890', email: 'y.mansouri@company.ma', active: true },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const department = searchParams.get('department')
  const active = searchParams.get('active')

  if (!supabase) {
    let data = DEMO_EMPLOYEES
    if (department) data = data.filter(e => e.department === department)
    if (active !== null) data = data.filter(e => e.active === (active === 'true'))
    return NextResponse.json({ data, total: data.length })
  }

  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  let query = supabase.from('employees').select('id, employee_number, first_name, last_name, cin, cnss, department, position, hire_date, base_salary, hourly_rate, transport_allowance, meal_allowance, other_allowances, family_situation, spouse_working, dependent_children, phone, email, active', { count: 'exact' }).order('last_name').range((page - 1) * limit, page * limit - 1)
  if (department) query = query.eq('department', department)
  if (active !== null) query = query.eq('active', active === 'true')
  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(request: Request) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const body = await request.json()
  if (!body.first_name || !body.last_name) return NextResponse.json({ error: 'Le nom et prénom sont obligatoires' }, { status: 400 })
  const { data, error } = await supabase.from('employees').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
