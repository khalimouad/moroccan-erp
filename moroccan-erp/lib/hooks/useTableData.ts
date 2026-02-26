import useSWR from 'swr'

/**
 * Configuration for API data fetching
 */
export interface UseTableDataConfig {
  apiEndpoint?: string
  page?: number
  itemsPerPage?: number
  sortField?: string | null
  sortDirection?: 'asc' | 'desc' | null
  filters?: Record<string, any>
  searchQuery?: string
  enabled?: boolean
}

/**
 * Default fetcher function for SWR
 */
const fetcher = async (url: string) => {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Failed to fetch data')
  }
  return response.json()
}

/**
 * Custom hook for fetching table data with caching
 * 
 * Requirements:
 * - 8.3: Result caching (cache API responses)
 * 
 * Uses SWR for automatic caching, revalidation, and error handling
 */
export function useTableData<T>(config: UseTableDataConfig) {
  const {
    apiEndpoint,
    page = 1,
    itemsPerPage = 25,
    sortField,
    sortDirection,
    filters = {},
    searchQuery = '',
    enabled = true,
  } = config

  // Build query string from parameters
  const buildQueryString = () => {
    if (!apiEndpoint) return null

    const params = new URLSearchParams()
    params.set('page', page.toString())
    params.set('perPage', itemsPerPage.toString())

    if (sortField) {
      params.set('sortField', sortField)
    }
    if (sortDirection) {
      params.set('sortDirection', sortDirection)
    }
    if (searchQuery) {
      params.set('search', searchQuery)
    }

    // Add filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.set(`filter_${key}`, String(value))
      }
    })

    return `${apiEndpoint}?${params.toString()}`
  }

  const url = buildQueryString()

  // Use SWR for data fetching with caching
  const { data, error, isLoading, mutate } = useSWR<{
    data: T[]
    total: number
    page: number
    perPage: number
  }>(
    enabled && url ? url : null,
    fetcher,
    {
      // Cache configuration
      revalidateOnFocus: false, // Don't revalidate on window focus
      revalidateOnReconnect: true, // Revalidate on network reconnect
      dedupingInterval: 2000, // Dedupe requests within 2 seconds
      // Keep data fresh for 5 minutes
      refreshInterval: 0, // Disable automatic refresh (manual refresh only)
    }
  )

  return {
    data: data?.data || [],
    totalItems: data?.total || 0,
    isLoading,
    isError: !!error,
    error,
    refresh: mutate,
  }
}
