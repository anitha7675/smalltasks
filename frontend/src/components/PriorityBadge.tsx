import type { TaskPriority } from '../types'

interface PriorityBadgeProps {
  priority: TaskPriority
}

const styles: Record<TaskPriority, string> = {
  LOW: 'bg-blue-50 text-blue-700',
  MEDIUM: 'bg-yellow-50 text-yellow-700',
  HIGH: 'bg-red-50 text-red-700',
}

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${styles[priority]}`}
      data-testid="priority-badge"
    >
      {priority}
    </span>
  )
}
