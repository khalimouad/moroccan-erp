import { useState, useEffect } from 'react'

interface Employee {
  id: string
  employee_number: string
  first_name: string
  last_name: string
  cin: string
  cnss: string
  department: string
  position: string
  hire_date: string
  base_salary: number
  phone?: string
  email?: string
  active: boolean
}

export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  const fetchEmployees = async (department?: string, activeOnly: boolean = true) => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (department) params.append('department', department)
      if (activeOnly) params.append('active', 'true')
      
      const response = await fetch(`/api/employees?${params}`)
      const data = await response.json()
      
      if (!response.ok) throw new Error(data.error)
      
      setEmployees(data.data)
      setError(null)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  
  useEffect(() => { fetchEmployees() }, [])
  
  const createEmployee = async (employee: Partial<Employee>) => {
    const response = await fetch('/api/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employee),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.error)
    setEmployees(prev => [...prev, data])
    return data
  }
  
  return { employees, loading, error, fetchEmployees, createEmployee }
}
