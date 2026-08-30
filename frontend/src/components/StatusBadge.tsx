import type { ProjectStatus, TaskStatus } from '../types'

interface StatusBadgeProps {
  status: ProjectStatus | TaskStatus
}

const styles: Record<string, string> = {
  ACTIVE: 'bg-green-100 text-green-800',
  ARCHIVED: 'bg-gray-100 text-gray-800',
  TODO: 'bg-slate-100 text-slate-800',
  IN_PROGRESS: 'bg-blue-100 text-blue-800',
  DONE: 'bg-emerald-100 text-emerald-800',
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const label = status.replace('_', ' ')
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}
      data-testid="status-badge"
    >
      {label}
    </span>
  )
}
