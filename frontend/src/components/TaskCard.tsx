import { Calendar, MoreVertical, Trash2 } from 'lucide-react'
import type { Task } from '../types'
import PriorityBadge from './PriorityBadge'
import StatusBadge from './StatusBadge'

interface TaskCardProps {
  task: Task
  onEdit: (t: Task) => void
  onDelete: (t: Task) => void
  onStatusChange: (t: Task, status: Task['status']) => void
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow transition">
      <div className="flex items-start justify-between">
        <h4 className="font-medium text-gray-900">{task.title}</h4>
        <div className="flex items-center gap-1">
          <button onClick={() => onEdit(task)} className="p-1 text-gray-400 hover:text-indigo-600">
            <MoreVertical className="w-4 h-4" />
          </button>
          <button onClick={() => onDelete(task)} className="p-1 text-gray-400 hover:text-red-600">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      {task.description && <p className="text-sm text-gray-600 mt-1 line-clamp-2">{task.description}</p>}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <StatusBadge status={task.status} />
        <PriorityBadge priority={task.priority} />
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task, e.target.value as Task['status'])}
          className="text-xs border rounded px-2 py-1"
        >
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
      </div>
      {task.dueDate && (
        <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
          <Calendar className="w-3 h-3" />
          {new Date(task.dueDate).toLocaleDateString()}
        </div>
      )}
    </div>
  )
}
