'use client'

import React, { useEffect, useState } from 'react'

interface AriaLiveRegionProps {
  message: string
  politeness?: 'polite' | 'assertive'
  clearDelay?: number
}

/**
 * AriaLiveRegion - ARIA live region for screen reader announcements
 * 
 * Requirements:
 * - 9.3: Announce sort changes to screen readers
 * - 9.4: Announce filter changes and result counts to screen readers
 * 
 * Features:
 * - Announces changes to screen readers
 * - Configurable politeness level
 * - Auto-clears after delay to prevent announcement spam
 * - Visually hidden but accessible
 */
export function AriaLiveRegion({
  message,
  politeness = 'polite',
  clearDelay = 1000,
}: AriaLiveRegionProps) {
  const [displayMessage, setDisplayMessage] = useState(message)

  useEffect(() => {
    if (message) {
      setDisplayMessage(message)

      // Clear message after delay to allow new announcements
      const timer = setTimeout(() => {
        setDisplayMessage('')
      }, clearDelay)

      return () => clearTimeout(timer)
    }
  }, [message, clearDelay])

  return (
    <div
      role="status"
      aria-live={politeness}
      aria-atomic="true"
      className="sr-only"
      data-testid="aria-live-region"
    >
      {displayMessage}
    </div>
  )
}
