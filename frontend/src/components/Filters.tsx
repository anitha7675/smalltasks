import type { ProjectStatus, TaskPriority, TaskStatus } from '../types'

interface TaskFiltersProps {
  projectId?: number
  onProjectIdChange: (value: string) => void
  status?: TaskStatus | ''
  onStatusChange: (value: TaskStatus | '') => void
  priority?: TaskPriority | ''
  onPriorityChange: (value: TaskPriority | '') => void
  q?: string
  onQChange: (value: string) => void
}

export default function Filters({
  projectId,
  onProjectIdChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  q,
  onQChange,
}: TaskFiltersProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 flex flex-wrap gap-3 items-end">
      <div>
        <label className="block text-xs font-medium text-gray-700">Project ID</label>
        <input
          type="number"
          value={projectId || ''}
          onChange={(e) => onProjectIdChange(e.target.value)}
          className="mt-1 rounded border border-gray-300 px-3 py-2 text-sm"
          placeholder="Filter by project"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-700">Status</label>
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value as TaskStatus | '')}
          className="mt-1 rounded border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">All</option>
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-700">Priority</label>
        <select
          value={priority}
          onChange={(e) => onPriorityChange(e.target.value as TaskPriority | '')}
          className="mt-1 rounded border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">All</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-700">Search</label>
        <input
          value={q}
          onChange={(e) => onQChange(e.target.value)}
          className="mt-1 rounded border border-gray-300 px-3 py-2 text-sm"
          placeholder="Search tasks"
        />
      </div>
    </div>
  )
}

interface ProjectStatusFilterProps {
  status?: ProjectStatus | ''
  onChange: (value: ProjectStatus | '') => void
}

export function ProjectStatusFilter({ status, onChange }: ProjectStatusFilterProps) {
  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value as ProjectStatus | '')}
      className="rounded border border-gray-300 px-3 py-2 text-sm"
    >
      <option value="">All statuses</option>
      <option value="ACTIVE">Active</option>
      <option value="ARCHIVED">Archived</option>
    </select>
  )
}
