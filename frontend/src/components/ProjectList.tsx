import { useState } from 'react'
import type { Project } from '../types'
import ProjectCard from './ProjectCard'
import Pagination from './Pagination'

interface ProjectListProps {
  projects: Project[]
  page: number
  totalPages: number
  first: boolean
  last: boolean
  totalElements: number
  onPageChange: (page: number) => void
  onEdit: (p: Project) => void
  onDelete: (p: Project) => void
}

export default function ProjectList({
  projects,
  page,
  totalPages,
  first,
  last,
  totalElements,
  onPageChange,
  onEdit,
  onDelete,
}: ProjectListProps) {
  const [view, setView] = useState<'grid' | 'list'>('grid')

  if (!projects.length) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
        <p className="text-gray-500">No projects found. Create one to get started.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-600">{totalElements} project{totalElements === 1 ? '' : 's'}</p>
        <div className="flex gap-1">
          <button
            onClick={() => setView('grid')}
            className={`px-3 py-1 text-sm rounded border ${view === 'grid' ? 'bg-indigo-50 text-indigo-700' : 'bg-white'}`}
          >
            Grid
          </button>
          <button
            onClick={() => setView('list')}
            className={`px-3 py-1 text-sm rounded border ${view === 'list' ? 'bg-indigo-50 text-indigo-700' : 'bg-white'}`}
          >
            List
          </button>
        </div>
      </div>

      <div className={view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-3'}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} first={first} last={last} onPageChange={onPageChange} />
    </div>
  )
}
