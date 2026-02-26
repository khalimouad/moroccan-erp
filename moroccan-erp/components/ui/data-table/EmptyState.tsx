'use client'

import React, { ReactNode } from 'react'
import { Database } from 'lucide-react'
import Link from 'next/link'

interface EmptyStateProps {
  entityName?: string
  createRoute?: string
  icon?: ReactNode
  message?: string
  description?: string
}

/**
 * EmptyState - Empty state component for tables with no data
 * 
 * Requirements:
 * - 6.3: Display consistent empty states when no entities exist
 * 
 * Features:
 * - Customizable icon and message
 * - Optional create button
 * - Accessible status announcement
 * - Friendly, encouraging messaging
 */
export function EmptyState({
  entityName = 'élément',
  createRoute,
  icon,
  message,
  description,
}: EmptyStateProps) {
  const defaultMessage = `Aucun ${entityName.toLowerCase()}`
  const defaultDescription = `Commencez par créer votre premier ${entityName.toLowerCase()}`

  return (
    <div
      className="border border-gray-200 rounded-lg bg-white"
      role="status"
      aria-label="No data available"
      data-testid="empty-state"
    >
      <div className="p-12 text-center">
        {/* Icon */}
        <div className="flex justify-center mb-4" aria-hidden="true">
          {icon || <Database className="w-12 h-12 text-gray-400" />}
        </div>

        {/* Message */}
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          {message || defaultMessage}
        </h3>

        {/* Screen reader announcement */}
        <span className="sr-only">No data available</span>

        {/* Description */}
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          {description || defaultDescription}
        </p>

        {/* Create button */}
        {createRoute && (
          <Link
            href={createRoute}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            data-testid="create-first-button"
            aria-label={`Create first ${entityName}`}
          >
            Créer le premier {entityName.toLowerCase()}
          </Link>
        )}
      </div>
    </div>
  )
}
