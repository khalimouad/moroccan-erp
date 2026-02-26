'use client'

import React from 'react'

interface SkipLinkProps {
  targetId: string
  label?: string
}

/**
 * SkipLink - Accessible skip link for keyboard navigation
 * 
 * Requirements:
 * - 9.7: Provide skip links to bypass table navigation
 * 
 * Features:
 * - Visually hidden until focused
 * - Allows keyboard users to skip to main content
 * - Accessible and WCAG compliant
 */
export function SkipLink({ targetId, label = 'Skip to table content' }: SkipLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const target = document.getElementById(targetId)
    if (target) {
      target.focus()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      data-testid="skip-link"
    >
      {label}
    </a>
  )
}
