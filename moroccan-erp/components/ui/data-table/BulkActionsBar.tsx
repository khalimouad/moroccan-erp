'use client'

import React, { useState } from 'react'
import { Trash2, Download, X } from 'lucide-react'
import { ModuleName } from '@/types/table'
import { getModuleThemeStyles } from '@/lib/utils/module-themes'

interface BulkActionsBarProps {
  selectedCount: number
  onBulkDelete?: () => void
  onBulkExport?: () => void
  onDeselect: () => void
  module?: ModuleName
}

/**
 * BulkActionsBar - Toolbar for bulk operations on selected entities
 * 
 * Requirements:
 * - 5.4: Display bulk actions toolbar when one or more entities are selected
 * - 5.5: Display the count of selected entities
 * - 5.6: Provide a Delete button for bulk deletion
 * - 5.7: Provide an Export button for bulk data export
 * - 5.8: Provide a Deselect button to clear all selections
 * - 5.9: Show confirmation dialog before executing bulk actions
 */
export function BulkActionsBar(props: BulkActionsBarProps) {
  const {
    selectedCount,
    onBulkDelete,
    onBulkExport,
    onDeselect,
    module = 'inventory',
  } = props

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  
  // Get module theme styles
  const themeStyles = getModuleThemeStyles(module)

  // Don't render if no items are selected
  if (selectedCount === 0) {
    return null
  }

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true)
  }

  const handleConfirmDelete = () => {
    if (onBulkDelete) {
      onBulkDelete()
    }
    setShowDeleteConfirm(false)
  }

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false)
  }

  return (
    <div
      className="rounded-lg px-4 py-3 flex items-center justify-between border"
      style={{
        backgroundColor: themeStyles.bg,
        borderColor: themeStyles.border,
      }}
      role="toolbar"
      aria-label="Bulk actions"
    >
      {/* Selection count */}
      <div className="flex items-center gap-2">
        <span
          className="text-sm font-medium"
          style={{ color: themeStyles.text }}
          data-testid="selection-count"
        >
          {selectedCount} {selectedCount === 1 ? 'élément sélectionné' : 'éléments sélectionnés'}
        </span>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2">
        {/* Bulk Delete Button */}
        {onBulkDelete && (
          <button
            onClick={handleDeleteClick}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
            data-testid="bulk-delete-button"
            aria-label={`Supprimer ${selectedCount} éléments`}
          >
            <Trash2 className="w-4 h-4" />
            Supprimer
          </button>
        )}

        {/* Bulk Export Button */}
        {onBulkExport && (
          <button
            onClick={onBulkExport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md border focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors"
            style={{
              color: themeStyles.text,
              backgroundColor: themeStyles.bg,
              borderColor: themeStyles.border,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = themeStyles.hover
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = themeStyles.bg
            }}
            data-testid="bulk-export-button"
            aria-label={`Exporter ${selectedCount} éléments`}
          >
            <Download className="w-4 h-4" />
            Exporter
          </button>
        )}

        {/* Deselect Button */}
        <button
          onClick={onDeselect}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          data-testid="deselect-button"
          aria-label="Désélectionner tout"
        >
          <X className="w-4 h-4" />
          Désélectionner
        </button>
      </div>

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={handleCancelDelete}
        >
          <div
            className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            data-testid="confirmation-dialog"
          >
            <h3
              id="delete-dialog-title"
              className="text-lg font-semibold text-gray-900 mb-2"
            >
              Confirmer la suppression
            </h3>
            <p
              id="delete-dialog-description"
              className="text-sm text-gray-600 mb-6"
              data-testid="confirm-message"
            >
              Êtes-vous sûr de vouloir supprimer {selectedCount}{' '}
              {selectedCount === 1 ? 'élément' : 'éléments'} ? Cette action est irréversible.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={handleCancelDelete}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                data-testid="cancel-button"
              >
                Annuler
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                data-testid="confirm-button"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
