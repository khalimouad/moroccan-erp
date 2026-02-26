import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

const DEMO_PRODUCTS = [
  { id: '1', sku: 'PRD-001', name: 'Produit A - Premium', category_id: '1', unit: 'pcs', sale_price: 500, purchase_price: 300, vat_rate: 20, track_stock: true, min_stock: 10, max_stock: 500, categories: { id: '1', name: 'Électronique' }, stock_quantity: 156 },
  { id: '2', sku: 'PRD-002', name: 'Produit B - Standard', category_id: '1', unit: 'pcs', sale_price: 250, purchase_price: 150, vat_rate: 20, track_stock: true, min_stock: 20, max_stock: 1000, categories: { id: '1', name: 'Électronique' }, stock_quantity: 324 },
  { id: '3', sku: 'PRD-003', name: 'Service Maintenance', category_id: '2', unit: 'h', sale_price: 450, purchase_price: 0, vat_rate: 20, track_stock: false, min_stock: 0, max_stock: 0, categories: { id: '2', name: 'Services' }, stock_quantity: 0 },
  { id: '4', sku: 'MAT-001', name: 'Matière Première Alpha', category_id: '3', unit: 'kg', sale_price: 45, purchase_price: 30, vat_rate: 7, track_stock: true, min_stock: 100, max_stock: 5000, categories: { id: '3', name: 'Matières premières' }, stock_quantity: 2340 },
  { id: '5', sku: 'PRD-004', name: 'Produit D - Économique', category_id: '1', unit: 'pcs', sale_price: 120, purchase_price: 70, vat_rate: 20, track_stock: true, min_stock: 50, max_stock: 2000, categories: { id: '1', name: 'Électronique' }, stock_quantity: 8 },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search') || ''
  const category = searchParams.get('category')

  if (!supabase) {
    let data = DEMO_PRODUCTS
    if (search) data = data.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
    if (category) data = data.filter(p => p.category_id === category)
    return NextResponse.json({ data, total: data.length })
  }

  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  let query = supabase.from('products').select('id, sku, name, category_id, unit, sale_price, purchase_price, vat_rate, track_stock, min_stock, max_stock, categories(id, name), product_stocks(quantity)').order('name').range((page - 1) * limit, page * limit - 1)
  if (search) query = query.or(`name.ilike.%${search}%,sku.ilike.%${search}%`)
  if (category) query = query.eq('category_id', category)
  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  const products = data?.map(p => ({ ...p, stock_quantity: (p.product_stocks as any)?.reduce((s: number, x: any) => s + x.quantity, 0) || 0 }))
  return NextResponse.json({ data: products, total: count })
}

export async function POST(request: Request) {
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const body = await request.json()
  const { data, error } = await supabase.from('products').insert([body]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
