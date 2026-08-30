import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import TaskForm from './TaskForm'

describe('TaskForm', () => {
  it('shows validation error on empty submit', async () => {
    const onSubmit = vi.fn()
    const onClose = vi.fn()

    render(<TaskForm projectId={1} onSubmit={onSubmit} onClose={onClose} />)

    fireEvent.click(screen.getByText('Save'))

    await waitFor(() => {
      expect(screen.getByTestId('title-error')).toHaveTextContent('Title is required')
    })

    expect(onSubmit).not.toHaveBeenCalled()
  })
})
