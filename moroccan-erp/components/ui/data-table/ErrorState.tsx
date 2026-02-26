'use client'

import React from 'react'
import { AlertCircle } from 'lucide-react'

interface ErrorStateProps {
  error: Error
  onRetry?: () => void
}

/**
 * ErrorState - Error display component with retry functionality
 * 
 * Requirements:
 * - 6.5: Display consistent error states when data loading fails
 * 
 * Features:
 * - User-friendly error message
 * - Retry button for retryable errors
 * - Accessible error announcement
 * - Icon for visual feedback
 */
export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div
      className="border border-gray-200 rounded-lg bg-white"
      role="alert"
      aria-label="Error loading data"
      data-testid="error-state"
    >
      <div className="p-12 text-center">
        {/* Error icon */}
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" aria-hidden="true" />

        {/* Error heading */}
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Erreur de chargement
        </h3>

        {/* Error message */}
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          {error.message || 'Une erreur est survenue lors du chargement des données.'}
        </p>

        {/* Retry button */}
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            data-testid="retry-button"
            aria-label="Retry loading data"
          >
            Réessayer
          </button>
        )}
      </div>
    </div>
  )
}
