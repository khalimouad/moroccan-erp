import { useState, useEffect } from 'react'

interface Customer {
  id: string
  code: string
  name: string
  ice: string
  rc?: string
  if_number?: string
  city?: string
  phone?: string
  email?: string
  balance: number
  active: boolean
}

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  const fetchCustomers = async (search?: string) => {
    setLoading(true)
    try {
      const url = search 
        ? `/api/customers?search=${encodeURIComponent(search)}`
        : '/api/customers'
      
      const response = await fetch(url)
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch customers')
      }
      
      setCustomers(data.data)
      setError(null)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  
  useEffect(() => {
    fetchCustomers()
  }, [])
  
  const createCustomer = async (customer: Partial<Customer>) => {
    const response = await fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customer),
    })
    
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to create customer')
    }
    
    setCustomers(prev => [...prev, data])
    return data
  }
  
  const updateCustomer = async (id: string, customer: Partial<Customer>) => {
    const response = await fetch(`/api/customers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customer),
    })
    
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to update customer')
    }
    
    setCustomers(prev => prev.map(c => c.id === id ? data : c))
    return data
  }
  
  const deleteCustomer = async (id: string) => {
    const response = await fetch(`/api/customers/${id}`, {
      method: 'DELETE',
    })
    
    if (!response.ok) {
      const data = await response.json()
      throw new Error(data.error || 'Failed to delete customer')
    }
    
    setCustomers(prev => prev.filter(c => c.id !== id))
  }
  
  return {
    customers,
    loading,
    error,
    fetchCustomers,
    createCustomer,
    updateCustomer,
    deleteCustomer,
  }
}
