'use client'

import React from 'react'

/**
 * LoadingState - Skeleton loader component for table loading state
 * 
 * Requirements:
 * - 6.4: Display consistent loading states during data fetching
 * - 8.4: Display skeleton loaders instead of blank space
 * 
 * Features:
 * - Animated skeleton rows
 * - Accessible loading announcement
 * - Consistent with table structure
 */
export function LoadingState() {
  return (
    <div
      className="border border-gray-200 rounded-lg bg-white overflow-hidden"
      role="status"
      aria-label="Loading data"
      data-testid="loading-state"
    >
      <div className="p-6 space-y-4">
        {/* Screen reader announcement */}
        <span className="sr-only">Chargement des données...</span>

        {/* Skeleton rows */}
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className="animate-pulse flex items-center space-x-4"
            data-testid={`skeleton-row-${index}`}
          >
            {/* Checkbox skeleton */}
            <div className="w-4 h-4 bg-gray-200 rounded" />

            {/* Content skeletons */}
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>

            {/* Action buttons skeleton */}
            <div className="flex space-x-2">
              <div className="w-8 h-8 bg-gray-200 rounded" />
              <div className="w-8 h-8 bg-gray-200 rounded" />
              <div className="w-8 h-8 bg-gray-200 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
