import { ClipboardList } from 'lucide-react'
import type { Task } from '../types'
import TaskCard from './TaskCard'

interface TaskBoardProps {
  tasks: Task[]
  onEdit: (t: Task) => void
  onDelete: (t: Task) => void
  onStatusChange: (t: Task, status: Task['status']) => void
}

const columns: { status: Task['status']; label: string }[] = [
  { status: 'TODO', label: 'To Do' },
  { status: 'IN_PROGRESS', label: 'In Progress' },
  { status: 'DONE', label: 'Done' },
]

export default function TaskBoard({ tasks, onEdit, onDelete, onStatusChange }: TaskBoardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {columns.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.status)
        return (
          <div key={col.status} className="bg-gray-100 rounded-lg p-3 min-h-[150px]">
            <h3 className="font-semibold text-sm text-gray-700 mb-3 flex items-center gap-2">
              <ClipboardList className="w-4 h-4" />
              {col.label}
              <span className="ml-auto text-xs font-normal text-gray-500">{colTasks.length}</span>
            </h3>
            <div className="space-y-3">
              {colTasks.length ? (
                colTasks.map((t) => (
                  <TaskCard
                    key={t.id}
                    task={t}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                  />
                ))
              ) : (
                <p className="text-sm text-gray-400 text-center py-6">No tasks</p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
