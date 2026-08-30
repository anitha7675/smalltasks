import { Folder, MoreVertical, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../types'
import StatusBadge from './StatusBadge'

interface ProjectCardProps {
  project: Project
  onEdit: (p: Project) => void
  onDelete: (p: Project) => void
}

export default function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-5 border border-gray-100 hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg">
            <Folder className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{project.name}</h3>
            <p className="text-sm text-gray-500">
              {project.taskCount} task{project.taskCount === 1 ? '' : 's'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={project.status} />
          <button
            onClick={() => onEdit(project)}
            className="p-1 text-gray-400 hover:text-indigo-600"
            title="Edit"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(project)}
            className="p-1 text-gray-400 hover:text-red-600"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      {project.description && (
        <p className="mt-3 text-sm text-gray-600 line-clamp-2">{project.description}</p>
      )}
      <div className="mt-4 flex gap-2">
        <Link
          to={`/projects/${project.id}/tasks`}
          className="text-sm text-indigo-600 hover:underline"
        >
          View tasks →
        </Link>
      </div>
    </div>
  )
}
