import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import { SortableColumnHeader } from '@/components/ui/data-table/SortableColumnHeader'

describe('SortableColumnHeader', () => {
  it('should render column header with correct text', () => {
    const mockOnSort = vi.fn()
    
    render(
      <SortableColumnHeader
        columnId="name"
        header="Name"
        sortField={null}
        sortDirection={null}
        onSort={mockOnSort}
      />
    )
    
    expect(screen.getByText('Name')).toBeDefined()
  })

  it('should call onSort when clicked', () => {
    const mockOnSort = vi.fn()
    
    render(
      <SortableColumnHeader
        columnId="name"
        header="Name"
        sortField={null}
        sortDirection={null}
        onSort={mockOnSort}
      />
    )
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    expect(mockOnSort).toHaveBeenCalledWith('name')
  })

  it('should display ascending sort indicator when sorted ascending', () => {
    const mockOnSort = vi.fn()
    
    render(
      <SortableColumnHeader
        columnId="name"
        header="Name"
        sortField="name"
        sortDirection="asc"
        onSort={mockOnSort}
      />
    )
    
    const indicator = screen.getByTestId('sort-indicator')
    expect(indicator.getAttribute('data-direction')).toBe('asc')
  })

  it('should display descending sort indicator when sorted descending', () => {
    const mockOnSort = vi.fn()
    
    render(
      <SortableColumnHeader
        columnId="name"
        header="Name"
        sortField="name"
        sortDirection="desc"
        onSort={mockOnSort}
      />
    )
    
    const indicator = screen.getByTestId('sort-indicator')
    expect(indicator.getAttribute('data-direction')).toBe('desc')
  })

  it('should not display sort indicator when not sorted', () => {
    const mockOnSort = vi.fn()
    
    render(
      <SortableColumnHeader
        columnId="name"
        header="Name"
        sortField={null}
        sortDirection={null}
        onSort={mockOnSort}
      />
    )
    
    expect(screen.queryByTestId('sort-indicator')).toBeNull()
  })

  it('should not display sort indicator when different column is sorted', () => {
    const mockOnSort = vi.fn()
    
    render(
      <SortableColumnHeader
        columnId="name"
        header="Name"
        sortField="email"
        sortDirection="asc"
        onSort={mockOnSort}
      />
    )
    
    expect(screen.queryByTestId('sort-indicator')).toBeNull()
  })

  it('should have correct ARIA attributes', () => {
    const mockOnSort = vi.fn()
    
    render(
      <SortableColumnHeader
        columnId="name"
        header="Name"
        sortField={null}
        sortDirection={null}
        onSort={mockOnSort}
      />
    )
    
    const button = screen.getByRole('button')
    expect(button.getAttribute('aria-label')).toContain('Name')
    expect(button.getAttribute('aria-sort')).toBe('none')
  })

  it('should have correct ARIA sort attribute when sorted ascending', () => {
    const mockOnSort = vi.fn()
    
    render(
      <SortableColumnHeader
        columnId="name"
        header="Name"
        sortField="name"
        sortDirection="asc"
        onSort={mockOnSort}
      />
    )
    
    const button = screen.getByRole('button')
    expect(button.getAttribute('aria-sort')).toBe('ascending')
  })

  it('should have correct ARIA sort attribute when sorted descending', () => {
    const mockOnSort = vi.fn()
    
    render(
      <SortableColumnHeader
        columnId="name"
        header="Name"
        sortField="name"
        sortDirection="desc"
        onSort={mockOnSort}
      />
    )
    
    const button = screen.getByRole('button')
    expect(button.getAttribute('aria-sort')).toBe('descending')
  })
})
