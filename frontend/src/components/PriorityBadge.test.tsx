import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PriorityBadge from './PriorityBadge'

describe('PriorityBadge', () => {
  it.each([
    ['LOW', 'LOW'],
    ['MEDIUM', 'MEDIUM'],
    ['HIGH', 'HIGH'],
  ] as const)('renders %s priority', (priority, label) => {
    render(<PriorityBadge priority={priority} />)
    expect(screen.getByTestId('priority-badge')).toHaveTextContent(label)
  })
})
