'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, Edit, Trash2 } from 'lucide-react'
import { ModuleName } from '@/types/table'
import { getModuleThemeStyles } from '@/lib/utils/module-themes'

interface ActionButtonsProps<T> {
  row: T & { id: string }
  onView?: (row: T) => void
  onEdit?: (row: T) => void
  onDelete?: (id: string) => Promise<void>
  module: ModuleName
}

/**
 * ActionButtons - View, Edit, and Delete buttons that appear on row hover
 * 
 * Requirements:
 * - 1.2: Display action buttons on row hover
 * - 2.1: Display action buttons in rightmost column
 * - 2.2: Hide action buttons when not hovered
 * - 2.3: Fade in with smooth transition on hover
 * - 2.4: View button navigates to entity detail page
 * - 2.5: Edit button navigates to entity edit page
 * - 2.6: Delete button triggers confirmation dialog
 * - 2.7: Delete and refresh table on confirmation
 * - 2.8: Consistent icon sizes (16x16 pixels)
 * - 2.9: Hover states with background color changes
 */
export function ActionButtons<T extends { id: string }>(props: ActionButtonsProps<T>) {
  const { row, onView, onEdit, onDelete, module } = props
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  
  // Get module theme styles
  const themeStyles = getModuleThemeStyles(module)

  const handleView = () => {
    if (onView) {
      onView(row)
    } else {
      // Default navigation - assumes standard route pattern
      router.push(`/${module}/${row.id}`)
    }
  }

  const handleEdit = () => {
    if (onEdit) {
      onEdit(row)
    } else {
      // Default navigation - assumes standard route pattern
      router.push(`/${module}/${row.id}/edit`)
    }
  }

  const handleDelete = async () => {
    // Requirement 2.6: Trigger confirmation dialog
    const confirmed = window.confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')
    
    if (!confirmed) {
      return
    }

    if (onDelete) {
      try {
        setIsDeleting(true)
        // Requirement 2.7: Delete and refresh table
        await onDelete(row.id)
      } catch (error) {
        console.error('Delete failed:', error)
        alert('La suppression a échoué. Veuillez réessayer.')
      } finally {
        setIsDeleting(false)
      }
    }
  }

  return (
    <div 
      className="inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
      role="group"
      aria-label="Actions"
    >
      {/* View Button - Requirement 2.4 */}
      <button
        onClick={handleView}
        className="p-1.5 rounded hover:bg-gray-100 transition-colors"
        aria-label="Voir les détails"
        title="Voir"
      >
        <Eye className="w-4 h-4 text-gray-600" />
      </button>

      {/* Edit Button - Requirement 2.5 */}
      <button
        onClick={handleEdit}
        className="p-1.5 rounded transition-colors"
        style={{
          backgroundColor: 'transparent',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = themeStyles.bg
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent'
        }}
        aria-label="Modifier"
        title="Modifier"
      >
        <Edit className="w-4 h-4" style={{ color: themeStyles.accent }} />
      </button>

      {/* Delete Button - Requirements 2.6, 2.7 */}
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className="p-1.5 rounded hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Supprimer"
        title="Supprimer"
      >
        <Trash2 className="w-4 h-4 text-red-600" />
      </button>
    </div>
  )
}
