import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_BANK_ACCOUNTS = [
  { id: '1', bank: 'Attijariwafa Bank', account_number: '011 780 00001234567890 12', rib: '0117800000123456789012', currency: 'MAD', balance: 125000, active: true },
  { id: '2', bank: 'CIH Bank', account_number: '230 780 00002345678901 23', rib: '2307800000234567890123', currency: 'MAD', balance: 45000, active: true },
  { id: '3', bank: 'Banque Populaire', account_number: '101 780 00003456789012 34', rib: '1017800000345678901234', currency: 'EUR', balance: 8500, active: true },
]

export async function GET() {
  if (!supabase) return NextResponse.json({ data: DEMO_BANK_ACCOUNTS, total: DEMO_BANK_ACCOUNTS.length })
  const { data, error, count } = await supabase.from('bank_accounts').select('*', { count: 'exact' }).order('bank')
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ error: 'Demo mode — writes disabled' }, { status: 503 })
  const body = await req.json()
  const { data, error } = await supabase.from('bank_accounts').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
