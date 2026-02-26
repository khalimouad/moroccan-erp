'use client'

import React, { useState, useEffect } from 'react'
import { Search, X } from 'lucide-react'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  debounceMs?: number
  className?: string
}

/**
 * SearchInput - Search input with debouncing for table filtering
 * 
 * Requirements:
 * - 3.4: Provide search input field that filters entities
 * - 3.6: Filter results in real-time with debouncing
 * - 8.2: Implement 300ms debounce
 * - 9.2: Add ARIA labels for accessibility
 */
export function SearchInput(props: SearchInputProps) {
  const {
    value,
    onChange,
    placeholder = 'Rechercher...',
    debounceMs = 300,
    className = '',
  } = props

  // Local state for immediate UI updates
  const [localValue, setLocalValue] = useState(value)

  // Sync local value with prop value when it changes externally
  useEffect(() => {
    setLocalValue(value)
  }, [value])

  // Debounce the onChange callback
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue)
      }
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [localValue, debounceMs, onChange, value])

  const handleClear = () => {
    setLocalValue('')
    onChange('')
  }

  return (
    <div className={`relative ${className}`}>
      {/* Search icon */}
      <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <Search className="w-4 h-4 text-gray-400" aria-hidden="true" />
      </div>

      {/* Search input */}
      <input
        type="search"
        role="searchbox"
        placeholder={placeholder}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        aria-label="Rechercher dans le tableau"
        aria-describedby="search-description"
      />

      {/* Hidden description for screen readers */}
      <span id="search-description" className="sr-only">
        Rechercher dans le tableau. Les résultats sont filtrés automatiquement après 300 millisecondes.
      </span>

      {/* Clear button */}
      {localValue && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Effacer la recherche"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
