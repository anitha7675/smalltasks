import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus } from 'lucide-react'
import { useProject } from '../hooks/useProjects'
import { useCreateTask, useDeleteTask, useTasks, useUpdateTask, useUpdateTaskStatus } from '../hooks/useTasks'
import type { CreateTaskRequest, Task, TaskPriority, TaskStatus, UpdateTaskRequest } from '../types'
import TaskBoard from '../components/TaskBoard'
import TaskForm from '../components/TaskForm'
import ConfirmDialog from '../components/ConfirmDialog'
import Filters from '../components/Filters'

export default function ProjectTasksPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const navigate = useNavigate()
  const id = Number(projectId)

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editing, setEditing] = useState<Task | null>(null)
  const [deleting, setDeleting] = useState<Task | null>(null)

  const [status, setStatus] = useState<'' | TaskStatus>('')
  const [priority, setPriority] = useState<'' | TaskPriority>('')
  const [q, setQ] = useState<string>('')

  const { data: project, isLoading: projectLoading } = useProject(id)
  const { data: tasksPage, isLoading: tasksLoading } = useTasks({
    projectId: id,
    status: status || undefined,
    priority: priority || undefined,
    q: q || undefined,
    page: 0,
    size: 100,
    sort: 'createdAt,desc',
  })

  const create = useCreateTask()
  const update = useUpdateTask()
  const updateStatus = useUpdateTaskStatus()
  const remove = useDeleteTask()

  const onSave = (formData: CreateTaskRequest | UpdateTaskRequest) => {
    const data = {
      title: formData.title,
      description: formData.description || '',
      status: formData.status,
      priority: formData.priority,
      dueDate: formData.dueDate || null,
      projectId: formData.projectId,
    } as UpdateTaskRequest
    const promise = editing ? update.mutateAsync({ id: editing.id, data }) : create.mutateAsync(data as CreateTaskRequest)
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

  const onStatusChange = (task: Task, newStatus: Task['status']) => {
    if (newStatus !== task.status) {
      updateStatus.mutate({ id: task.id, data: { status: newStatus } })
    }
  }

  return (
    <div className="space-y-6">
      <button onClick={() => navigate('/')} className="inline-flex items-center text-sm text-indigo-600 hover:underline">
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Projects
      </button>

      {projectLoading && <p className="text-gray-500">Loading project...</p>}
      {project && (
        <>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
              <p className="text-sm text-gray-600 mt-1">{project.description || 'No description'}</p>
            </div>
            <button
              onClick={() => {
                setEditing(null)
                setIsFormOpen(true)
              }}
              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              <Plus className="w-4 h-4" />
              New Task
            </button>
          </div>

          <Filters
            projectId={id}
            onProjectIdChange={() => {}}
            status={status}
            onStatusChange={setStatus}
            priority={priority}
            onPriorityChange={setPriority}
            q={q}
            onQChange={setQ}
          />

          {tasksLoading && <p className="text-gray-500">Loading tasks...</p>}
          {tasksPage && (
            <TaskBoard
              tasks={tasksPage.content}
              onEdit={(t) => {
                setEditing(t)
                setIsFormOpen(true)
              }}
              onDelete={(t) => setDeleting(t)}
              onStatusChange={onStatusChange}
            />
          )}
        </>
      )}

      {isFormOpen && (
        <TaskForm
          task={editing}
          projectId={id}
          onSubmit={onSave}
          onClose={() => {
            setIsFormOpen(false)
            setEditing(null)
          }}
        />
      )}

      <ConfirmDialog
        open={!!deleting}
        title="Delete Task"
        message={`Delete "${deleting?.title}"?`}
        onCancel={() => setDeleting(null)}
        onConfirm={onConfirmDelete}
      />
    </div>
  )
}
