import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'
import { calculatePayroll, PayrollInput } from '@/lib/config/payroll'

const DEMO_PAYROLL_RUNS = [
  { id: '1', month: 2, year: 2024, status: 'validated', total_gross: 72000, total_net: 58450, total_deductions: 13550 },
  { id: '2', month: 1, year: 2024, status: 'validated', total_gross: 72000, total_net: 58450, total_deductions: 13550 },
  { id: '3', month: 12, year: 2023, status: 'validated', total_gross: 72000, total_net: 58450, total_deductions: 13550 },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const year = searchParams.get('year') || new Date().getFullYear()
  const month = searchParams.get('month')

  if (!supabase) {
    let data = DEMO_PAYROLL_RUNS.filter(r => r.year === parseInt(String(year)))
    if (month) data = data.filter(r => r.month === parseInt(month))
    return NextResponse.json(data)
  }

  let query = supabase.from('payroll_runs').select('*').eq('year', year).order('month', { ascending: false })
  if (month) query = query.eq('month', month)
  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function POST(request: Request) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const body = await request.json()
  const { month, year, employee_ids } = body
  const { data: employees, error: empError } = await supabase.from('employees').select('*').eq('active', true).in('id', employee_ids || [])
  if (empError) return NextResponse.json({ error: empError.message }, { status: 400 })
  const payrollLines = (employees || []).map(emp => {
    const input: PayrollInput = { employee: { baseSalary: emp.base_salary, hourlyRate: emp.hourly_rate ?? undefined, hireDate: new Date(emp.hire_date), familySituation: { spouseWorking: emp.spouse_working ?? false, dependentChildren: emp.dependent_children ?? 0 } }, period: { month, year }, additional: { bonuses: (emp.transport_allowance || 0) + (emp.meal_allowance || 0) + (emp.other_allowances || 0) } }
    const result = calculatePayroll(input)
    return { employee_id: emp.id, gross: result.earnings.grossTotal, base_salary: result.earnings.baseSalary, seniority_bonus: result.earnings.seniorityBonus, cnss: result.socialContributions.cnss, amo: result.socialContributions.amo, ir: result.tax.ir, deductions: result.totalDeductions, net: result.netSalary, employer_cnss: result.employerCosts.cnss, employer_amo: result.employerCosts.amo, total_cost_to_employer: result.totalCostToEmployer }
  })
  const { data: payrollRun, error: runError } = await supabase.from('payroll_runs').insert([{ month, year, status: 'draft', total_gross: payrollLines.reduce((s, l) => s + l.gross, 0), total_net: payrollLines.reduce((s, l) => s + l.net, 0), total_deductions: payrollLines.reduce((s, l) => s + l.deductions, 0) }]).select().single()
  if (runError) return NextResponse.json({ error: runError.message }, { status: 400 })
  await supabase.from('payroll_lines').insert(payrollLines.map(line => ({ ...line, payroll_run_id: payrollRun.id })))
  return NextResponse.json(payrollRun, { status: 201 })
}
