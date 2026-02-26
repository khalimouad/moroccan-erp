import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_ENTRIES = [
  { id: '1', number: 'EC-2024-0892', date: '2024-02-18', journal: 'ACH', reference: 'F-2024-0145', label: 'Achat fournitures bureau', status: 'validated', total_debit: 2500, total_credit: 2500 },
  { id: '2', number: 'EC-2024-0891', date: '2024-02-18', journal: 'VTE', reference: 'FAC-2024-0048', label: 'Vente produits - Alpha Trading', status: 'validated', total_debit: 15000, total_credit: 15000 },
  { id: '3', number: 'EC-2024-0890', date: '2024-02-17', journal: 'TRE', reference: 'VIR-2024-0023', label: 'Paiement loyer février', status: 'posted', total_debit: 8000, total_credit: 8000 },
  { id: '4', number: 'EC-2024-0889', date: '2024-02-17', journal: 'OD', reference: 'OD-2024-0012', label: 'Amortissement matériel informatique', status: 'draft', total_debit: 1250, total_credit: 1250 },
  { id: '5', number: 'EC-2024-0888', date: '2024-02-16', journal: 'VTE', reference: 'FAC-2024-0047', label: 'Vente services - Beta Services', status: 'validated', total_debit: 8750, total_credit: 8750 },
  { id: '6', number: 'EC-2024-0887', date: '2024-02-15', journal: 'ACH', reference: 'F-2024-0144', label: 'Achat matières premières', status: 'validated', total_debit: 34500, total_credit: 34500 },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  const journal = searchParams.get('journal')

  if (!supabase) {
    let data = DEMO_ENTRIES
    if (journal) data = data.filter(e => e.journal === journal)
    return NextResponse.json({ data, total: data.length })
  }

  let query = supabase
    .from('journal_entries')
    .select('id, number, date, journal, reference, label, status, total_debit, total_credit', { count: 'exact' })
    .order('date', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)

  if (journal) query = query.eq('journal', journal)

  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, total: count })
}

export async function POST(request: Request) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const body = await request.json()
  const { lines, ...entry } = body
  const totalDebit = lines.reduce((sum: number, l: any) => sum + (l.debit || 0), 0)
  const totalCredit = lines.reduce((sum: number, l: any) => sum + (l.credit || 0), 0)
  if (Math.abs(totalDebit - totalCredit) > 0.01) return NextResponse.json({ error: 'Entry not balanced' }, { status: 400 })
  const { data: newEntry, error: entryError } = await supabase.from('journal_entries').insert([{ ...entry, total_debit: totalDebit, total_credit: totalCredit }]).select().single()
  if (entryError) return NextResponse.json({ error: entryError.message }, { status: 400 })
  if (lines?.length > 0) {
    await supabase.from('journal_entry_lines').insert(lines.map((l: any) => ({ ...l, entry_id: newEntry.id })))
  }
  return NextResponse.json(newEntry, { status: 201 })
}
