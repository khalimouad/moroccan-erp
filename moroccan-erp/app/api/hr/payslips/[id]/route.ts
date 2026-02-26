import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO: Record<string, object> = {
  '1': { id: '1', employee_id: '1', employee_name: 'Ahmed Benali', period_month: 1, period_year: 2024, gross_salary: 12000, cnss_employee: 528, amo: 180, ir: 1200, total_deductions: 1908, net_salary: 10092, payment_date: '2024-01-31', payment_status: 'paid' },
  '2': { id: '2', employee_id: '2', employee_name: 'Fatima Zahra Alaoui', period_month: 1, period_year: 2024, gross_salary: 18000, cnss_employee: 792, amo: 270, ir: 2800, total_deductions: 3862, net_salary: 14138, payment_date: '2024-01-31', payment_status: 'paid' },
  '3': { id: '3', employee_id: '3', employee_name: 'Youssef Mansouri', period_month: 1, period_year: 2024, gross_salary: 9500, cnss_employee: 418, amo: 142.5, ir: 800, total_deductions: 1360.5, net_salary: 8139.5, payment_date: null, payment_status: 'pending' },
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabase) {
    const item = DEMO[params.id]
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  }
  const { data, error } = await supabase.from('payslips').select('*, employees(first_name, last_name)').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}
