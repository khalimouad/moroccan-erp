import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_ACCOUNTS = [
  { id: '1', account_number: '5141', account_name: 'Banques - CIH', account_name_ar: 'البنوك', class: 5, allow_entry: true },
  { id: '2', account_number: '5161', account_name: 'Caisse', account_name_ar: 'الصندوق', class: 5, allow_entry: true },
  { id: '3', account_number: '3421', account_name: 'Clients', account_name_ar: 'الزبناء', class: 3, allow_entry: true },
  { id: '4', account_number: '4411', account_name: 'Fournisseurs', account_name_ar: 'الموردون', class: 4, allow_entry: true },
  { id: '5', account_number: '6111', account_name: 'Achats de marchandises', account_name_ar: 'مشتريات البضائع', class: 6, allow_entry: true },
  { id: '6', account_number: '7111', account_name: 'Ventes de marchandises', account_name_ar: 'مبيعات البضائع', class: 7, allow_entry: true },
  { id: '7', account_number: '4456', account_name: 'État - TVA facturée', account_name_ar: 'الدولة - TVA', class: 4, allow_entry: true },
  { id: '8', account_number: '3455', account_name: 'État - TVA récupérable', account_name_ar: 'الدولة - TVA قابلة للاسترداد', class: 3, allow_entry: true },
  { id: '9', account_number: '6131', account_name: 'Locations et charges locatives', account_name_ar: 'الإيجارات', class: 6, allow_entry: true },
  { id: '10', account_number: '6141', account_name: 'Entretien et réparations', account_name_ar: 'الصيانة والإصلاح', class: 6, allow_entry: true },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const number = searchParams.get('number')
  const search = searchParams.get('search')
  const accountClass = searchParams.get('class')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')

  if (!supabase) {
    let data = DEMO_ACCOUNTS
    if (number) data = data.filter(a => a.account_number === number)
    if (search) data = data.filter(a => a.account_number.startsWith(search) || a.account_name.toLowerCase().includes(search.toLowerCase()))
    if (accountClass) data = data.filter(a => a.class === parseInt(accountClass))
    return NextResponse.json({ data, total: data.length })
  }

  let query = supabase.from('chart_of_accounts').select('id, account_number, account_name, account_name_ar, class, allow_entry', { count: 'exact' }).eq('is_active', true).order('account_number').range((page - 1) * limit, page * limit - 1)
  if (number) query = query.eq('account_number', number).eq('allow_entry', true).limit(1)
  if (search) query = query.or(`account_number.ilike.${search}%,account_name.ilike.%${search}%`)
  if (accountClass) query = query.eq('class', parseInt(accountClass))
  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}
