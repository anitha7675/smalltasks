import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import StatusBadge from './StatusBadge'

describe('StatusBadge', () => {
  it.each([
    ['TODO', 'TODO'],
    ['IN_PROGRESS', 'IN PROGRESS'],
    ['DONE', 'DONE'],
    ['ACTIVE', 'ACTIVE'],
    ['ARCHIVED', 'ARCHIVED'],
  ] as const)('renders %s with label %s', (status, label) => {
    render(<StatusBadge status={status} />)
    expect(screen.getByTestId('status-badge')).toHaveTextContent(label)
  })
})
