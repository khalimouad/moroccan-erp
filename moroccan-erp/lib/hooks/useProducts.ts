import { useState, useEffect } from 'react'

interface Product {
  id: string
  sku: string
  name: string
  category_id?: string
  unit: string
  sale_price: number
  purchase_price: number
  vat_rate: number
  track_stock: boolean
  min_stock?: number
  max_stock?: number
  stock_quantity?: number
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  const fetchProducts = async (search?: string, category?: string) => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (category) params.append('category', category)
      
      const response = await fetch(`/api/products?${params}`)
      const data = await response.json()
      
      if (!response.ok) throw new Error(data.error)
      
      setProducts(data.data)
      setError(null)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  
  useEffect(() => { fetchProducts() }, [])
  
  const createProduct = async (product: Partial<Product>) => {
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.error)
    setProducts(prev => [...prev, data])
    return data
  }
  
  return { products, loading, error, fetchProducts, createProduct }
}
