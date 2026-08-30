import { render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import ProjectsPage from './ProjectsPage'
import * as projectsApi from '../api/projects'

vi.mock('../api/projects')

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
})

describe('ProjectsPage', () => {
  it('renders a list of projects and an empty state', async () => {
    vi.mocked(projectsApi.listProjects).mockResolvedValueOnce({
      content: [
        { id: 1, name: 'Alpha', description: 'First project', status: 'ACTIVE', taskCount: 3, createdAt: '', updatedAt: '' },
      ],
      totalElements: 1,
      totalPages: 1,
      number: 0,
      size: 9,
      first: true,
      last: true,
    })

    render(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ProjectsPage />
        </BrowserRouter>
      </QueryClientProvider>,
    )

    await waitFor(() => expect(screen.getByText('Alpha')).toBeInTheDocument())
    expect(screen.getByText('First project')).toBeInTheDocument()
    expect(screen.getByText('3 tasks')).toBeInTheDocument()
  })

  it('shows empty state when no projects', async () => {
    vi.mocked(projectsApi.listProjects).mockResolvedValueOnce({
      content: [],
      totalElements: 0,
      totalPages: 0,
      number: 0,
      size: 9,
      first: true,
      last: true,
    })

    render(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ProjectsPage />
        </BrowserRouter>
      </QueryClientProvider>,
    )

    await waitFor(() =>
      expect(screen.getByText('No projects found. Create one to get started.')).toBeInTheDocument(),
    )
  })
})
