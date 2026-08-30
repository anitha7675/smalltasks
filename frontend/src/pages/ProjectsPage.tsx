import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useCreateProject, useDeleteProject, useProjects, useUpdateProject } from '../hooks/useProjects'
import type { CreateProjectRequest, Project, ProjectStatus, UpdateProjectRequest } from '../types'
import ProjectForm from '../components/ProjectForm'
import ProjectList from '../components/ProjectList'
import ConfirmDialog from '../components/ConfirmDialog'
import { ProjectStatusFilter } from '../components/Filters'

export default function ProjectsPage() {
  const [page, setPage] = useState(0)
  const [status, setStatus] = useState<'' | ProjectStatus>('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const [deleting, setDeleting] = useState<Project | null>(null)

  const { data, isLoading, isError } = useProjects({ status: status || undefined, page, size: 9, sort: 'name,asc' })
  const create = useCreateProject()
  const update = useUpdateProject()
  const remove = useDeleteProject()

  const onSave = (formData: CreateProjectRequest | UpdateProjectRequest) => {
    const data = {
      name: formData.name,
      description: formData.description || '',
      status: formData.status || 'ACTIVE',
    } as UpdateProjectRequest
    const promise = editing
      ? update.mutateAsync({ id: editing.id, data })
      : create.mutateAsync(data as CreateProjectRequest)
    promise.then(() => {
      setIsFormOpen(false)
      setEditing(null)
    })
  }

  const onConfirmDelete = () => {
    if (deleting) {
      remove.mutateAsync(deleting.id).then(() => setDeleting(null))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
        <button
          onClick={() => {
            setEditing(null)
            setIsFormOpen(true)
          }}
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      <div className="flex items-center gap-3">
        <ProjectStatusFilter status={status} onChange={setStatus} />
      </div>

      {isLoading && <p className="text-gray-500">Loading projects...</p>}
      {isError && <p className="text-red-600">Failed to load projects.</p>}

      {data && (
        <>
          <ProjectList
            projects={data.content}
            page={data.number}
            totalPages={data.totalPages}
            first={data.first}
            last={data.last}
            totalElements={data.totalElements}
            onPageChange={setPage}
            onEdit={(p) => {
              setEditing(p)
              setIsFormOpen(true)
            }}
            onDelete={(p) => setDeleting(p)}
          />
        </>
      )}

      {isFormOpen && (
        <ProjectForm
          project={editing}
          onSubmit={onSave}
          onClose={() => {
            setIsFormOpen(false)
            setEditing(null)
          }}
        />
      )}

      <ConfirmDialog
        open={!!deleting}
        title="Delete Project"
        message={`Are you sure you want to delete "${deleting?.name}"? All tasks in it will also be removed.`}
        onCancel={() => setDeleting(null)}
        onConfirm={onConfirmDelete}
      />
    </div>
  )
}
